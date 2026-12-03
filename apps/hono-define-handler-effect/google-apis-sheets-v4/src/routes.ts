import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ColorSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    }),
  ),
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
}).annotate({
  description:
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const ColorStyleSchema = Schema.Struct({
  rgbColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        "RGB color. The [`alpha`](/sheets/api/reference/rest/v4/spreadsheets/other#Color.FIELDS.alpha) value in the [`Color`](/sheets/api/reference/rest/v4/spreadsheets/other#color) object isn't generally supported.",
    }),
  ),
  themeColor: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Theme color.' }),
  ),
}).annotate({ description: 'A color value.' })

export type ColorStyle = Schema.Schema.Type<typeof ColorStyleSchema>

export const BandingPropertiesSchema = Schema.Struct({
  firstBandColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The first color that is alternating. (Required) Deprecated: Use first_band_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  firstBandColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The first color that is alternating. (Required) If first_band_color is also set, this field takes precedence.',
    }),
  ),
  footerColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. Deprecated: Use footer_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  footerColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. If footer_color is also set, this field takes precedence.',
    }),
  ),
  headerColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. Deprecated: Use header_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  headerColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. If header_color is also set, this field takes precedence.',
    }),
  ),
  secondBandColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The second color that is alternating. (Required) Deprecated: Use second_band_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  secondBandColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The second color that is alternating. (Required) If second_band_color is also set, this field takes precedence.',
    }),
  ),
}).annotate({
  description:
    'Properties referring a single dimension (either row or column). If both BandedRange.row_properties and BandedRange.column_properties are set, the fill colors are applied to cells according to the following rules: * header_color and footer_color take priority over band colors. * first_band_color takes priority over second_band_color. * row_properties takes priority over column_properties. For example, the first row color takes priority over the first column color, but the first column color takes priority over the second row color. Similarly, the row header takes priority over the column header in the top left cell, but the column header takes priority over the first row color if the row header is not set.',
})

export type BandingProperties = Schema.Schema.Type<typeof BandingPropertiesSchema>

export const GridRangeSchema = Schema.Struct({
  endColumnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The end column (exclusive) of the range, or not set if unbounded.',
    }),
  ),
  endRowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The end row (exclusive) of the range, or not set if unbounded.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The sheet this range is on.' }),
  ),
  startColumnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The start column (inclusive) of the range, or not set if unbounded.',
    }),
  ),
  startRowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The start row (inclusive) of the range, or not set if unbounded.',
    }),
  ),
}).annotate({
  description:
    'A range on a sheet. All indexes are zero-based. Indexes are half open, i.e. the start index is inclusive and the end index is exclusive -- [start_index, end_index). Missing indexes indicate the range is unbounded on that side. For example, if `"Sheet1"` is sheet ID 123456, then: `Sheet1!A1:A1 == sheet_id: 123456, start_row_index: 0, end_row_index: 1, start_column_index: 0, end_column_index: 1` `Sheet1!A3:B4 == sheet_id: 123456, start_row_index: 2, end_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1!A:B == sheet_id: 123456, start_column_index: 0, end_column_index: 2` `Sheet1!A5:B == sheet_id: 123456, start_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1 == sheet_id: 123456` The start index must always be less than or equal to the end index. If the start index equals the end index, then the range is empty. Empty ranges are typically not meaningful and are usually rendered in the UI as `#REF!`.',
})

export type GridRange = Schema.Schema.Type<typeof GridRangeSchema>

export const BandedRangeSchema = Schema.Struct({
  bandedRangeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the banded range.' }),
  ),
  columnProperties: Schema.optionalKey(
    BandingPropertiesSchema.annotate({
      description:
        'Properties for column bands. These properties are applied on a column- by-column basis throughout all the columns in the range. At least one of row_properties or column_properties must be specified.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range over which these properties are applied.' }),
  ),
  rowProperties: Schema.optionalKey(
    BandingPropertiesSchema.annotate({
      description:
        'Properties for row bands. These properties are applied on a row-by-row basis throughout all the rows in the range. At least one of row_properties or column_properties must be specified.',
    }),
  ),
}).annotate({ description: 'A banded (alternating colors) range in a sheet.' })

export type BandedRange = Schema.Schema.Type<typeof BandedRangeSchema>

export const AddBandingRequestSchema = Schema.Struct({
  bandedRange: Schema.optionalKey(
    BandedRangeSchema.annotate({
      description:
        'The banded range to add. The bandedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a new banded range to the spreadsheet.' })

export type AddBandingRequest = Schema.Schema.Type<typeof AddBandingRequestSchema>

export const AddBandingResponseSchema = Schema.Struct({
  bandedRange: Schema.optionalKey(
    BandedRangeSchema.annotate({ description: 'The banded range that was added.' }),
  ),
}).annotate({ description: 'The result of adding a banded range.' })

export type AddBandingResponse = Schema.Schema.Type<typeof AddBandingResponseSchema>

export const EmbeddedObjectBorderSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color of the border. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description: 'The color of the border. If color is also set, this field takes precedence.',
    }),
  ),
}).annotate({ description: 'A border along an embedded object.' })

export type EmbeddedObjectBorder = Schema.Schema.Type<typeof EmbeddedObjectBorderSchema>

export const GridCoordinateSchema = Schema.Struct({
  columnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The column index of the coordinate.',
    }),
  ),
  rowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The row index of the coordinate.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet this coordinate is on.',
    }),
  ),
}).annotate({ description: 'A coordinate in a sheet. All indexes are zero-based.' })

export type GridCoordinate = Schema.Schema.Type<typeof GridCoordinateSchema>

export const OverlayPositionSchema = Schema.Struct({
  anchorCell: Schema.optionalKey(
    GridCoordinateSchema.annotate({ description: 'The cell the object is anchored to.' }),
  ),
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the object, in pixels. Defaults to 371.',
    }),
  ),
  offsetXPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The horizontal offset, in pixels, that the object is offset from the anchor cell.',
    }),
  ),
  offsetYPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The vertical offset, in pixels, that the object is offset from the anchor cell.',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the object, in pixels. Defaults to 600.',
    }),
  ),
}).annotate({ description: 'The location an object is overlaid on top of a grid.' })

export type OverlayPosition = Schema.Schema.Type<typeof OverlayPositionSchema>

export const EmbeddedObjectPositionSchema = Schema.Struct({
  newSheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the embedded object is put on a new sheet whose ID is chosen for you. Used only when writing.',
    }),
  ),
  overlayPosition: Schema.optionalKey(
    OverlayPositionSchema.annotate({
      description: 'The position at which the object is overlaid on top of a grid.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The sheet this is on. Set only if the embedded object is on its own sheet. Must be non-negative.',
    }),
  ),
}).annotate({ description: 'The position of an embedded object such as a chart.' })

export type EmbeddedObjectPosition = Schema.Schema.Type<typeof EmbeddedObjectPositionSchema>

export const LinkSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The link identifier.' })),
}).annotate({ description: 'An external or local reference.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const TextFormatSchema = Schema.Struct({
  bold: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if the text is bold.' })),
  fontFamily: Schema.optionalKey(Schema.String.annotate({ description: 'The font family.' })),
  fontSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The size of the font.' }),
  ),
  foregroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The foreground color of the text. Deprecated: Use foreground_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  foregroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The foreground color of the text. If foreground_color is also set, this field takes precedence.',
    }),
  ),
  italic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the text is italicized.' }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        "The link destination of the text, if any. Setting the link field in a TextFormatRun will clear the cell's existing links or a cell-level link set in the same request. When a link is set, the text foreground color will be set to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults.",
    }),
  ),
  strikethrough: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the text has a strikethrough.' }),
  ),
  underline: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the text is underlined.' }),
  ),
}).annotate({
  description:
    "The format of a run of text in a cell. Absent values indicate that the field isn't specified.",
})

export type TextFormat = Schema.Schema.Type<typeof TextFormatSchema>

export const TextPositionSchema = Schema.Struct({
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']).annotate({
      description: 'Horizontal alignment setting for the piece of text.',
    }),
  ),
}).annotate({ description: 'Position settings for text.' })

export type TextPosition = Schema.Schema.Type<typeof TextPositionSchema>

export const ChartAxisViewWindowOptionsSchema = Schema.Struct({
  viewWindowMax: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum numeric value to be shown in this view window. If unset, will automatically determine a maximum value that looks good for the data.',
    }),
  ),
  viewWindowMin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum numeric value to be shown in this view window. If unset, will automatically determine a minimum value that looks good for the data.',
    }),
  ),
  viewWindowMode: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT_VIEW_WINDOW_MODE',
      'VIEW_WINDOW_MODE_UNSUPPORTED',
      'EXPLICIT',
      'PRETTY',
    ]).annotate({ description: "The view window's mode." }),
  ),
}).annotate({
  description:
    'The options that define a "view window" for a chart (such as the visible values in an axis).',
})

export type ChartAxisViewWindowOptions = Schema.Schema.Type<typeof ChartAxisViewWindowOptionsSchema>

export const BasicChartAxisSchema = Schema.Struct({
  format: Schema.optionalKey(
    TextFormatSchema.annotate({
      description:
        'The format of the title. Only valid if the axis is not associated with the domain. The link field is not supported.',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_AXIS_POSITION_UNSPECIFIED',
      'BOTTOM_AXIS',
      'LEFT_AXIS',
      'RIGHT_AXIS',
    ]).annotate({ description: 'The position of this axis.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of this axis. If set, this overrides any title inferred from headers of the data.',
    }),
  ),
  titleTextPosition: Schema.optionalKey(
    TextPositionSchema.annotate({ description: 'The axis title text position.' }),
  ),
  viewWindowOptions: Schema.optionalKey(
    ChartAxisViewWindowOptionsSchema.annotate({
      description: 'The view window options for this axis.',
    }),
  ),
}).annotate({
  description: 'An axis of the chart. A chart may not have more than one axis per axis position.',
})

export type BasicChartAxis = Schema.Schema.Type<typeof BasicChartAxisSchema>

export const DataSourceColumnReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the column. It should be unique within a data source.',
    }),
  ),
}).annotate({ description: 'An unique identifier that references a data source column.' })

export type DataSourceColumnReference = Schema.Schema.Type<typeof DataSourceColumnReferenceSchema>

export const ChartDateTimeRuleSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of date-time grouping to apply.' }),
  ),
}).annotate({
  description:
    'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values.',
})

export type ChartDateTimeRule = Schema.Schema.Type<typeof ChartDateTimeRuleSchema>

export const ChartHistogramRuleSchema = Schema.Struct({
  intervalSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the buckets that are created. Must be positive.',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum value at which items are placed into buckets. Values greater than the maximum are grouped into a single bucket. If omitted, it is determined by the maximum item value.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum value at which items are placed into buckets. Values that are less than the minimum are grouped into a single bucket. If omitted, it is determined by the minimum item value.',
    }),
  ),
}).annotate({
  description:
    'Allows you to organize numeric values in a source data column into buckets of constant size.',
})

export type ChartHistogramRule = Schema.Schema.Type<typeof ChartHistogramRuleSchema>

export const ChartGroupRuleSchema = Schema.Struct({
  dateTimeRule: Schema.optionalKey(
    ChartDateTimeRuleSchema.annotate({ description: 'A ChartDateTimeRule.' }),
  ),
  histogramRule: Schema.optionalKey(
    ChartHistogramRuleSchema.annotate({ description: 'A ChartHistogramRule' }),
  ),
}).annotate({
  description:
    'An optional setting on the ChartData of the domain of a data source chart that defines buckets for the values in the domain rather than breaking out each individual value. For example, when plotting a data source chart, you can specify a histogram rule on the domain (it should only contain numeric values), grouping its values into buckets. Any values of a chart series that fall into the same bucket are aggregated based on the aggregate_type.',
})

export type ChartGroupRule = Schema.Schema.Type<typeof ChartGroupRuleSchema>

export const ChartSourceRangeSchema = Schema.Struct({
  sources: Schema.optionalKey(
    Schema.Array(GridRangeSchema).annotate({
      description:
        'The ranges of data for a series or domain. Exactly one dimension must have a length of 1, and all sources in the list must have the same dimension with length 1. The domain (if it exists) & all series must have the same number of source ranges. If using more than one source range, then the source range at a given offset must be in order and contiguous across the domain and series. For example, these are valid configurations: domain sources: A1:A5 series1 sources: B1:B5 series2 sources: D6:D10 domain sources: A1:A5, C10:C12 series1 sources: B1:B5, D10:D12 series2 sources: C1:C5, E10:E12',
    }),
  ),
}).annotate({ description: 'Source ranges for a chart.' })

export type ChartSourceRange = Schema.Schema.Type<typeof ChartSourceRangeSchema>

export const ChartDataSchema = Schema.Struct({
  aggregateType: Schema.optionalKey(
    Schema.Literals([
      'CHART_AGGREGATE_TYPE_UNSPECIFIED',
      'AVERAGE',
      'COUNT',
      'MAX',
      'MEDIAN',
      'MIN',
      'SUM',
    ]).annotate({
      description:
        'The aggregation type for the series of a data source chart. Only supported for data source charts.',
    }),
  ),
  columnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({
      description: 'The reference to the data source column that the data reads from.',
    }),
  ),
  groupRule: Schema.optionalKey(
    ChartGroupRuleSchema.annotate({
      description:
        'The rule to group the data by if the ChartData backs the domain of a data source chart. Only supported for data source charts.',
    }),
  ),
  sourceRange: Schema.optionalKey(
    ChartSourceRangeSchema.annotate({ description: 'The source ranges of the data.' }),
  ),
}).annotate({ description: 'The data included in a domain or series.' })

export type ChartData = Schema.Schema.Type<typeof ChartDataSchema>

export const BasicChartDomainSchema = Schema.Struct({
  domain: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data of the domain. For example, if charting stock prices over time, this is the data representing the dates.',
    }),
  ),
  reversed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True to reverse the order of the domain values (horizontal axis).',
    }),
  ),
}).annotate({
  description:
    'The domain of a chart. For example, if charting stock prices over time, this would be the date.',
})

export type BasicChartDomain = Schema.Schema.Type<typeof BasicChartDomainSchema>

export const DataLabelSchema = Schema.Struct({
  customLabelData: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'Data to use for custom labels. Only used if type is set to CUSTOM. This data must be the same length as the series or other element this data label is applied to. In addition, if the series is split into multiple source ranges, this source data must come from the next column in the source data. For example, if the series is B2:B4,E6:E8 then this data must come from C2:C4,F6:F8.',
    }),
  ),
  placement: Schema.optionalKey(
    Schema.Literals([
      'DATA_LABEL_PLACEMENT_UNSPECIFIED',
      'CENTER',
      'LEFT',
      'RIGHT',
      'ABOVE',
      'BELOW',
      'INSIDE_END',
      'INSIDE_BASE',
      'OUTSIDE_END',
    ]).annotate({ description: 'The placement of the data label relative to the labeled data.' }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'The text format used for the data label. The link field is not supported.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DATA_LABEL_TYPE_UNSPECIFIED', 'NONE', 'DATA', 'CUSTOM']).annotate({
      description: 'The type of the data label.',
    }),
  ),
}).annotate({
  description:
    'Settings for one set of data labels. Data labels are annotations that appear next to a set of data, such as the points on a line chart, and provide additional information about what the data represents, such as a text representation of the value behind that point on the graph.',
})

export type DataLabel = Schema.Schema.Type<typeof DataLabelSchema>

export const LineStyleSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'LINE_DASH_TYPE_UNSPECIFIED',
      'INVISIBLE',
      'CUSTOM',
      'SOLID',
      'DOTTED',
      'MEDIUM_DASHED',
      'MEDIUM_DASHED_DOTTED',
      'LONG_DASHED',
      'LONG_DASHED_DOTTED',
    ]).annotate({ description: 'The dash type of the line.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The thickness of the line, in px.',
    }),
  ),
}).annotate({ description: 'Properties that describe the style of a line.' })

export type LineStyle = Schema.Schema.Type<typeof LineStyleSchema>

export const PointStyleSchema = Schema.Struct({
  shape: Schema.optionalKey(
    Schema.Literals([
      'POINT_SHAPE_UNSPECIFIED',
      'CIRCLE',
      'DIAMOND',
      'HEXAGON',
      'PENTAGON',
      'SQUARE',
      'STAR',
      'TRIANGLE',
      'X_MARK',
    ]).annotate({
      description: 'The point shape. If empty or unspecified, a default shape is used.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The point size. If empty, a default size is used.' }),
  ),
}).annotate({ description: 'The style of a point on the chart.' })

export type PointStyle = Schema.Schema.Type<typeof PointStyleSchema>

export const BasicSeriesDataPointStyleOverrideSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'Color of the series data point. If empty, the series default is used. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'Color of the series data point. If empty, the series default is used. If color is also set, this field takes precedence.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based index of the series data point.',
    }),
  ),
  pointStyle: Schema.optionalKey(
    PointStyleSchema.annotate({
      description:
        'Point style of the series data point. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, the series default is used.',
    }),
  ),
}).annotate({ description: 'Style override settings for a single series data point.' })

export type BasicSeriesDataPointStyleOverride = Schema.Schema.Type<
  typeof BasicSeriesDataPointStyleOverrideSchema
>

export const BasicChartSeriesSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. If color is also set, this field takes precedence.',
    }),
  ),
  dataLabel: Schema.optionalKey(
    DataLabelSchema.annotate({ description: 'Information about the data labels for this series.' }),
  ),
  lineStyle: Schema.optionalKey(
    LineStyleSchema.annotate({
      description:
        'The line style of this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA or LINE.',
    }),
  ),
  pointStyle: Schema.optionalKey(
    PointStyleSchema.annotate({
      description:
        'The style for points associated with this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, a default point style is used.',
    }),
  ),
  series: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data being visualized in this chart series.' }),
  ),
  styleOverrides: Schema.optionalKey(
    Schema.Array(BasicSeriesDataPointStyleOverrideSchema).annotate({
      description: 'Style override settings for series data points.',
    }),
  ),
  targetAxis: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_AXIS_POSITION_UNSPECIFIED',
      'BOTTOM_AXIS',
      'LEFT_AXIS',
      'RIGHT_AXIS',
    ]).annotate({
      description:
        'The minor axis that will specify the range of values for this series. For example, if charting stocks over time, the "Volume" series may want to be pinned to the right with the prices pinned to the left, because the scale of trading volume is different than the scale of prices. It is an error to specify an axis that isn\'t a valid minor axis for the chart\'s type.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_TYPE_UNSPECIFIED',
      'BAR',
      'LINE',
      'AREA',
      'COLUMN',
      'SCATTER',
      'COMBO',
      'STEPPED_AREA',
    ]).annotate({
      description:
        'The type of this series. Valid only if the chartType is COMBO. Different types will change the way the series is visualized. Only LINE, AREA, and COLUMN are supported.',
    }),
  ),
}).annotate({
  description:
    'A single series of data in a chart. For example, if charting stock prices over time, multiple series may exist, one for the "Open Price", "High Price", "Low Price" and "Close Price".',
})

export type BasicChartSeries = Schema.Schema.Type<typeof BasicChartSeriesSchema>

export const BasicChartSpecSchema = Schema.Struct({
  axis: Schema.optionalKey(
    Schema.Array(BasicChartAxisSchema).annotate({ description: 'The axis on the chart.' }),
  ),
  chartType: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_TYPE_UNSPECIFIED',
      'BAR',
      'LINE',
      'AREA',
      'COLUMN',
      'SCATTER',
      'COMBO',
      'STEPPED_AREA',
    ]).annotate({ description: 'The type of the chart.' }),
  ),
  compareMode: Schema.optionalKey(
    Schema.Literals(['BASIC_CHART_COMPARE_MODE_UNSPECIFIED', 'DATUM', 'CATEGORY']).annotate({
      description:
        'The behavior of tooltips and data highlighting when hovering on data and chart area.',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(BasicChartDomainSchema).annotate({
      description: 'The domain of data this is charting. Only a single domain is supported.',
    }),
  ),
  headerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of rows or columns in the data that are "headers". If not set, Google Sheets will guess how many rows are headers based on the data. (Note that BasicChartAxis.title may override the axis title inferred from the header values.)',
    }),
  ),
  interpolateNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If some values in a series are missing, gaps may appear in the chart (e.g, segments of lines in a line chart will be missing). To eliminate these gaps set this to true. Applies to Line, Area, and Combo charts.',
    }),
  ),
  legendPosition: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_LEGEND_POSITION_UNSPECIFIED',
      'BOTTOM_LEGEND',
      'LEFT_LEGEND',
      'RIGHT_LEGEND',
      'TOP_LEGEND',
      'NO_LEGEND',
    ]).annotate({ description: 'The position of the chart legend.' }),
  ),
  lineSmoothing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Gets whether all lines should be rendered smooth or straight by default. Applies to Line charts.',
    }),
  ),
  series: Schema.optionalKey(
    Schema.Array(BasicChartSeriesSchema).annotate({
      description: 'The data this chart is visualizing.',
    }),
  ),
  stackedType: Schema.optionalKey(
    Schema.Literals([
      'BASIC_CHART_STACKED_TYPE_UNSPECIFIED',
      'NOT_STACKED',
      'STACKED',
      'PERCENT_STACKED',
    ]).annotate({
      description:
        'The stacked type for charts that support vertical stacking. Applies to Area, Bar, Column, Combo, and Stepped Area charts.',
    }),
  ),
  threeDimensional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True to make the chart 3D. Applies to Bar and Column charts.',
    }),
  ),
  totalDataLabel: Schema.optionalKey(
    DataLabelSchema.annotate({
      description:
        'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. These data labels can only be set when chart_type is one of AREA, BAR, COLUMN, COMBO or STEPPED_AREA and stacked_type is either STACKED or PERCENT_STACKED. In addition, for COMBO, this will only be supported if there is only one type of stackable series type or one type has more series than the others and each of the other types have no more than one series. For example, if a chart has two stacked bar series and one area series, the total data labels will be supported. If it has three bar series and two area series, total data labels are not allowed. Neither CUSTOM nor placement can be set on the total_data_label.',
    }),
  ),
}).annotate({
  description:
    'The specification for a basic chart. See BasicChartType for the list of charts this supports.',
})

export type BasicChartSpec = Schema.Schema.Type<typeof BasicChartSpecSchema>

export const BubbleChartSpecSchema = Schema.Struct({
  bubbleBorderColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The bubble border color. Deprecated: Use bubble_border_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  bubbleBorderColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The bubble border color. If bubble_border_color is also set, this field takes precedence.',
    }),
  ),
  bubbleLabels: Schema.optionalKey(
    ChartDataSchema.annotate({
      description: 'The data containing the bubble labels. These do not need to be unique.',
    }),
  ),
  bubbleMaxRadiusSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max radius size of the bubbles, in pixels. If specified, the field must be a positive value.',
    }),
  ),
  bubbleMinRadiusSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum radius size of the bubbles, in pixels. If specific, the field must be a positive value.',
    }),
  ),
  bubbleOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The opacity of the bubbles between 0 and 1.0. 0 is fully transparent and 1 is fully opaque.',
    }),
  ),
  bubbleSizes: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the bubble sizes. Bubble sizes are used to draw the bubbles at different sizes relative to each other. If specified, group_ids must also be specified. This field is optional.',
    }),
  ),
  bubbleTextStyle: Schema.optionalKey(
    TextFormatSchema.annotate({
      description:
        'The format of the text inside the bubbles. Strikethrough, underline, and link are not supported.',
    }),
  ),
  domain: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the bubble x-values. These values locate the bubbles in the chart horizontally.',
    }),
  ),
  groupIds: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the bubble group IDs. All bubbles with the same group ID are drawn in the same color. If bubble_sizes is specified then this field must also be specified but may contain blank values. This field is optional.',
    }),
  ),
  legendPosition: Schema.optionalKey(
    Schema.Literals([
      'BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED',
      'BOTTOM_LEGEND',
      'LEFT_LEGEND',
      'RIGHT_LEGEND',
      'TOP_LEGEND',
      'NO_LEGEND',
      'INSIDE_LEGEND',
    ]).annotate({ description: 'Where the legend of the chart should be drawn.' }),
  ),
  series: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the bubble y-values. These values locate the bubbles in the chart vertically.',
    }),
  ),
}).annotate({ description: 'A bubble chart.' })

export type BubbleChartSpec = Schema.Schema.Type<typeof BubbleChartSpecSchema>

export const CandlestickSeriesSchema = Schema.Struct({
  data: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data of the CandlestickSeries.' }),
  ),
}).annotate({ description: 'The series of a CandlestickData.' })

export type CandlestickSeries = Schema.Schema.Type<typeof CandlestickSeriesSchema>

export const CandlestickDataSchema = Schema.Struct({
  closeSeries: Schema.optionalKey(
    CandlestickSeriesSchema.annotate({
      description:
        'The range data (vertical axis) for the close/final value for each candle. This is the top of the candle body. If greater than the open value the candle will be filled. Otherwise the candle will be hollow.',
    }),
  ),
  highSeries: Schema.optionalKey(
    CandlestickSeriesSchema.annotate({
      description:
        "The range data (vertical axis) for the high/maximum value for each candle. This is the top of the candle's center line.",
    }),
  ),
  lowSeries: Schema.optionalKey(
    CandlestickSeriesSchema.annotate({
      description:
        "The range data (vertical axis) for the low/minimum value for each candle. This is the bottom of the candle's center line.",
    }),
  ),
  openSeries: Schema.optionalKey(
    CandlestickSeriesSchema.annotate({
      description:
        'The range data (vertical axis) for the open/initial value for each candle. This is the bottom of the candle body. If less than the close value the candle will be filled. Otherwise the candle will be hollow.',
    }),
  ),
}).annotate({
  description:
    'The Candlestick chart data, each containing the low, open, close, and high values for a series.',
})

export type CandlestickData = Schema.Schema.Type<typeof CandlestickDataSchema>

export const CandlestickDomainSchema = Schema.Struct({
  data: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data of the CandlestickDomain.' }),
  ),
  reversed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True to reverse the order of the domain values (horizontal axis).',
    }),
  ),
}).annotate({ description: 'The domain of a CandlestickChart.' })

export type CandlestickDomain = Schema.Schema.Type<typeof CandlestickDomainSchema>

export const CandlestickChartSpecSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(CandlestickDataSchema).annotate({
      description: 'The Candlestick chart data. Only one CandlestickData is supported.',
    }),
  ),
  domain: Schema.optionalKey(
    CandlestickDomainSchema.annotate({
      description:
        'The domain data (horizontal axis) for the candlestick chart. String data will be treated as discrete labels, other data will be treated as continuous values.',
    }),
  ),
}).annotate({ description: 'A candlestick chart.' })

export type CandlestickChartSpec = Schema.Schema.Type<typeof CandlestickChartSpecSchema>

export const DataExecutionStatusSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The error code.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error message, which may be empty.' }),
  ),
  lastRefreshTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets the time the data last successfully refreshed.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'DATA_EXECUTION_STATE_UNSPECIFIED',
      'NOT_STARTED',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
    ]).annotate({ description: 'The state of the data execution.' }),
  ),
}).annotate({
  description:
    'The data execution status. A data execution is created to sync a data source object with the latest data from a DataSource. It is usually scheduled to run at background, you can check its state to tell if an execution completes There are several scenarios where a data execution is triggered to run: * Adding a data source creates an associated data source sheet as well as a data execution to sync the data from the data source to the sheet. * Updating a data source creates a data execution to refresh the associated data source sheet similarly. * You can send refresh request to explicitly refresh one or multiple data source objects.',
})

export type DataExecutionStatus = Schema.Schema.Type<typeof DataExecutionStatusSchema>

export const DataSourceChartPropertiesSchema = Schema.Struct({
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({
      description: 'Output only. The data execution status.',
      readOnly: true,
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the data source that the chart is associated with.',
    }),
  ),
}).annotate({ description: 'Properties of a data source chart.' })

export type DataSourceChartProperties = Schema.Schema.Type<typeof DataSourceChartPropertiesSchema>

export const ConditionValueSchema = Schema.Struct({
  relativeDate: Schema.optionalKey(
    Schema.Literals([
      'RELATIVE_DATE_UNSPECIFIED',
      'PAST_YEAR',
      'PAST_MONTH',
      'PAST_WEEK',
      'YESTERDAY',
      'TODAY',
      'TOMORROW',
    ]).annotate({
      description:
        'A relative date (based on the current date). Valid only if the type is DATE_BEFORE, DATE_AFTER, DATE_ON_OR_BEFORE or DATE_ON_OR_AFTER. Relative dates are not supported in data validation. They are supported only in conditional formatting and conditional filters.',
    }),
  ),
  userEnteredValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value the condition is based on. The value is parsed as if the user typed into a cell. Formulas are supported (and must begin with an `=` or a '+').",
    }),
  ),
}).annotate({ description: 'The value of the condition.' })

export type ConditionValue = Schema.Schema.Type<typeof ConditionValueSchema>

export const BooleanConditionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of condition.' }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ConditionValueSchema).annotate({
      description:
        'The values of the condition. The number of supported values depends on the condition type. Some support zero values, others one or two values, and ConditionType.ONE_OF_LIST supports an arbitrary number of values.',
    }),
  ),
}).annotate({
  description:
    'A condition that can evaluate to true or false. BooleanConditions are used by conditional formatting, data validation, and the criteria in filters.',
})

export type BooleanCondition = Schema.Schema.Type<typeof BooleanConditionSchema>

export const FilterCriteriaSchema = Schema.Struct({
  condition: Schema.optionalKey(
    BooleanConditionSchema.annotate({
      description:
        'A condition that must be true for values to be shown. (This does not override hidden_values -- if a value is listed there, it will still be hidden.)',
    }),
  ),
  hiddenValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Values that should be hidden.' }),
  ),
  visibleBackgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background fill color to filter by; only cells with this fill color are shown. Mutually exclusive with visible_foreground_color. Deprecated: Use visible_background_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  visibleBackgroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background fill color to filter by; only cells with this fill color are shown. This field is mutually exclusive with visible_foreground_color, and must be set to an RGB-type color. If visible_background_color is also set, this field takes precedence.',
    }),
  ),
  visibleForegroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The foreground color to filter by; only cells with this foreground color are shown. Mutually exclusive with visible_background_color. Deprecated: Use visible_foreground_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  visibleForegroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The foreground color to filter by; only cells with this foreground color are shown. This field is mutually exclusive with visible_background_color, and must be set to an RGB-type color. If visible_foreground_color is also set, this field takes precedence.',
    }),
  ),
}).annotate({ description: 'Criteria for showing/hiding rows in a filter or filter view.' })

export type FilterCriteria = Schema.Schema.Type<typeof FilterCriteriaSchema>

export const FilterSpecSchema = Schema.Struct({
  columnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The zero-based column index.' }),
  ),
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({ description: 'Reference to a data source column.' }),
  ),
  filterCriteria: Schema.optionalKey(
    FilterCriteriaSchema.annotate({ description: 'The criteria for the column.' }),
  ),
}).annotate({ description: 'The filter criteria associated with a specific column.' })

export type FilterSpec = Schema.Schema.Type<typeof FilterSpecSchema>

export const HistogramSeriesSchema = Schema.Struct({
  barColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color of the column representing this series in each bucket. This field is optional. Deprecated: Use bar_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  barColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the column representing this series in each bucket. This field is optional. If bar_color is also set, this field takes precedence.',
    }),
  ),
  data: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data for this histogram series.' }),
  ),
}).annotate({ description: 'A histogram series containing the series color and data.' })

export type HistogramSeries = Schema.Schema.Type<typeof HistogramSeriesSchema>

export const HistogramChartSpecSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'By default the bucket size (the range of values stacked in a single column) is chosen automatically, but it may be overridden here. E.g., A bucket size of 1.5 results in buckets from 0 - 1.5, 1.5 - 3.0, etc. Cannot be negative. This field is optional.',
    }),
  ),
  legendPosition: Schema.optionalKey(
    Schema.Literals([
      'HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED',
      'BOTTOM_LEGEND',
      'LEFT_LEGEND',
      'RIGHT_LEGEND',
      'TOP_LEGEND',
      'NO_LEGEND',
      'INSIDE_LEGEND',
    ]).annotate({ description: 'The position of the chart legend.' }),
  ),
  outlierPercentile: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The outlier percentile is used to ensure that outliers do not adversely affect the calculation of bucket sizes. For example, setting an outlier percentile of 0.05 indicates that the top and bottom 5% of values when calculating buckets. The values are still included in the chart, they will be added to the first or last buckets instead of their own buckets. Must be between 0.0 and 0.5.',
    }),
  ),
  series: Schema.optionalKey(
    Schema.Array(HistogramSeriesSchema).annotate({
      description:
        'The series for a histogram may be either a single series of values to be bucketed or multiple series, each of the same length, containing the name of the series followed by the values to be bucketed for that series.',
    }),
  ),
  showItemDividers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether horizontal divider lines should be displayed between items in each column.',
    }),
  ),
}).annotate({
  description:
    'A histogram chart. A histogram chart groups data items into bins, displaying each bin as a column of stacked items. Histograms are used to display the distribution of a dataset. Each column of items represents a range into which those items fall. The number of bins can be chosen automatically or specified explicitly.',
})

export type HistogramChartSpec = Schema.Schema.Type<typeof HistogramChartSpecSchema>

export const OrgChartSpecSchema = Schema.Struct({
  labels: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the labels for all the nodes in the chart. Labels must be unique.',
    }),
  ),
  nodeColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color of the org chart nodes. Deprecated: Use node_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodeColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the org chart nodes. If node_color is also set, this field takes precedence.',
    }),
  ),
  nodeSize: Schema.optionalKey(
    Schema.Literals(['ORG_CHART_LABEL_SIZE_UNSPECIFIED', 'SMALL', 'MEDIUM', 'LARGE']).annotate({
      description: 'The size of the org chart nodes.',
    }),
  ),
  parentLabels: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the label of the parent for the corresponding node. A blank value indicates that the node has no parent and is a top-level node. This field is optional.',
    }),
  ),
  selectedNodeColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color of the selected org chart nodes. Deprecated: Use selected_node_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  selectedNodeColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the selected org chart nodes. If selected_node_color is also set, this field takes precedence.',
    }),
  ),
  tooltips: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data containing the tooltip for the corresponding node. A blank value results in no tooltip being displayed for the node. This field is optional.',
    }),
  ),
}).annotate({
  description:
    'An org chart. Org charts require a unique set of labels in labels and may optionally include parent_labels and tooltips. parent_labels contain, for each node, the label identifying the parent node. tooltips contain, for each node, an optional tooltip. For example, to describe an OrgChart with Alice as the CEO, Bob as the President (reporting to Alice) and Cathy as VP of Sales (also reporting to Alice), have labels contain "Alice", "Bob", "Cathy", parent_labels contain "", "Alice", "Alice" and tooltips contain "CEO", "President", "VP Sales".',
})

export type OrgChartSpec = Schema.Schema.Type<typeof OrgChartSpecSchema>

export const PieChartSpecSchema = Schema.Struct({
  domain: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data that covers the domain of the pie chart.' }),
  ),
  legendPosition: Schema.optionalKey(
    Schema.Literals([
      'PIE_CHART_LEGEND_POSITION_UNSPECIFIED',
      'BOTTOM_LEGEND',
      'LEFT_LEGEND',
      'RIGHT_LEGEND',
      'TOP_LEGEND',
      'NO_LEGEND',
      'LABELED_LEGEND',
    ]).annotate({ description: 'Where the legend of the pie chart should be drawn.' }),
  ),
  pieHole: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The size of the hole in the pie chart.' }),
  ),
  series: Schema.optionalKey(
    ChartDataSchema.annotate({
      description: 'The data that covers the one and only series of the pie chart.',
    }),
  ),
  threeDimensional: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the pie is three dimensional.' }),
  ),
}).annotate({ description: 'A pie chart.' })

export type PieChartSpec = Schema.Schema.Type<typeof PieChartSpecSchema>

export const BaselineValueFormatSchema = Schema.Struct({
  comparisonType: Schema.optionalKey(
    Schema.Literals([
      'COMPARISON_TYPE_UNDEFINED',
      'ABSOLUTE_DIFFERENCE',
      'PERCENTAGE_DIFFERENCE',
    ]).annotate({ description: 'The comparison type of key value with baseline value.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description which is appended after the baseline value. This field is optional.',
    }),
  ),
  negativeColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'Color to be used, in case baseline value represents a negative change for key value. This field is optional. Deprecated: Use negative_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  negativeColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'Color to be used, in case baseline value represents a negative change for key value. This field is optional. If negative_color is also set, this field takes precedence.',
    }),
  ),
  position: Schema.optionalKey(
    TextPositionSchema.annotate({
      description:
        'Specifies the horizontal text positioning of baseline value. This field is optional. If not specified, default positioning is used.',
    }),
  ),
  positiveColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'Color to be used, in case baseline value represents a positive change for key value. This field is optional. Deprecated: Use positive_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  positiveColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'Color to be used, in case baseline value represents a positive change for key value. This field is optional. If positive_color is also set, this field takes precedence.',
    }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'Text formatting options for baseline value. The link field is not supported.',
    }),
  ),
}).annotate({ description: 'Formatting options for baseline value.' })

export type BaselineValueFormat = Schema.Schema.Type<typeof BaselineValueFormatSchema>

export const ChartCustomNumberFormatOptionsSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom prefix to be prepended to the chart attribute. This field is optional.',
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom suffix to be appended to the chart attribute. This field is optional.',
    }),
  ),
}).annotate({ description: 'Custom number formatting options for chart attributes.' })

export type ChartCustomNumberFormatOptions = Schema.Schema.Type<
  typeof ChartCustomNumberFormatOptionsSchema
>

export const KeyValueFormatSchema = Schema.Struct({
  position: Schema.optionalKey(
    TextPositionSchema.annotate({
      description:
        'Specifies the horizontal text positioning of key value. This field is optional. If not specified, default positioning is used.',
    }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'Text formatting options for key value. The link field is not supported.',
    }),
  ),
}).annotate({ description: 'Formatting options for key value.' })

export type KeyValueFormat = Schema.Schema.Type<typeof KeyValueFormatSchema>

export const ScorecardChartSpecSchema = Schema.Struct({
  aggregateType: Schema.optionalKey(
    Schema.Literals([
      'CHART_AGGREGATE_TYPE_UNSPECIFIED',
      'AVERAGE',
      'COUNT',
      'MAX',
      'MEDIAN',
      'MIN',
      'SUM',
    ]).annotate({
      description:
        'The aggregation type for key and baseline chart data in scorecard chart. This field is not supported for data source charts. Use the ChartData.aggregateType field of the key_value_data or baseline_value_data instead for data source charts. This field is optional.',
    }),
  ),
  baselineValueData: Schema.optionalKey(
    ChartDataSchema.annotate({
      description: 'The data for scorecard baseline value. This field is optional.',
    }),
  ),
  baselineValueFormat: Schema.optionalKey(
    BaselineValueFormatSchema.annotate({
      description:
        'Formatting options for baseline value. This field is needed only if baseline_value_data is specified.',
    }),
  ),
  customFormatOptions: Schema.optionalKey(
    ChartCustomNumberFormatOptionsSchema.annotate({
      description:
        'Custom formatting options for numeric key/baseline values in scorecard chart. This field is used only when number_format_source is set to CUSTOM. This field is optional.',
    }),
  ),
  keyValueData: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data for scorecard key value.' }),
  ),
  keyValueFormat: Schema.optionalKey(
    KeyValueFormatSchema.annotate({ description: 'Formatting options for key value.' }),
  ),
  numberFormatSource: Schema.optionalKey(
    Schema.Literals(['CHART_NUMBER_FORMAT_SOURCE_UNDEFINED', 'FROM_DATA', 'CUSTOM']).annotate({
      description: 'The number format source used in the scorecard chart. This field is optional.',
    }),
  ),
  scaleFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Value to scale scorecard key and baseline value. For example, a factor of 10 can be used to divide all values in the chart by 10. This field is optional.',
    }),
  ),
}).annotate({
  description:
    'A scorecard chart. Scorecard charts are used to highlight key performance indicators, known as KPIs, on the spreadsheet. A scorecard chart can represent things like total sales, average cost, or a top selling item. You can specify a single data value, or aggregate over a range of data. Percentage or absolute difference from a baseline value can be highlighted, like changes over time.',
})

export type ScorecardChartSpec = Schema.Schema.Type<typeof ScorecardChartSpecSchema>

export const SortSpecSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color. Deprecated: Use background_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  backgroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color, and must be an RGB-type color. If background_color is also set, this field takes precedence.',
    }),
  ),
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({ description: 'Reference to a data source column.' }),
  ),
  dimensionIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The dimension the sort should be applied to.',
    }),
  ),
  foregroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color. Deprecated: Use foreground_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  foregroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color, and must be an RGB-type color. If foreground_color is also set, this field takes precedence.',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Literals(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description: 'The order data should be sorted.',
    }),
  ),
}).annotate({ description: 'A sort order associated with a specific column or row.' })

export type SortSpec = Schema.Schema.Type<typeof SortSpecSchema>

export const TreemapChartColorScaleSchema = Schema.Struct({
  maxValueColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. Deprecated: Use max_value_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  maxValueColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. If max_value_color is also set, this field takes precedence.',
    }),
  ),
  midValueColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. Deprecated: Use mid_value_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  midValueColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. If mid_value_color is also set, this field takes precedence.',
    }),
  ),
  minValueColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. Deprecated: Use min_value_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  minValueColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. If min_value_color is also set, this field takes precedence.',
    }),
  ),
  noDataColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. Deprecated: Use no_data_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  noDataColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. If no_data_color is also set, this field takes precedence.',
    }),
  ),
}).annotate({ description: 'A color scale for a treemap chart.' })

export type TreemapChartColorScale = Schema.Schema.Type<typeof TreemapChartColorScaleSchema>

export const TreemapChartSpecSchema = Schema.Struct({
  colorData: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data that determines the background color of each treemap data cell. This field is optional. If not specified, size_data is used to determine background colors. If specified, the data is expected to be numeric. color_scale will determine how the values in this data map to data cell background colors.',
    }),
  ),
  colorScale: Schema.optionalKey(
    TreemapChartColorScaleSchema.annotate({
      description:
        'The color scale for data cells in the treemap chart. Data cells are assigned colors based on their color values. These color values come from color_data, or from size_data if color_data is not specified. Cells with color values less than or equal to min_value will have minValueColor as their background color. Cells with color values greater than or equal to max_value will have maxValueColor as their background color. Cells with color values between min_value and max_value will have background colors on a gradient between minValueColor and maxValueColor, the midpoint of the gradient being midValueColor. Cells with missing or non-numeric color values will have noDataColor as their background color.',
    }),
  ),
  headerColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The background color for header cells. Deprecated: Use header_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  headerColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color for header cells. If header_color is also set, this field takes precedence.',
    }),
  ),
  hideTooltips: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True to hide tooltips.' }),
  ),
  hintedLevels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of additional data levels beyond the labeled levels to be shown on the treemap chart. These levels are not interactive and are shown without their labels. Defaults to 0 if not specified.',
    }),
  ),
  labels: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data that contains the treemap cell labels.' }),
  ),
  levels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of data levels to show on the treemap chart. These levels are interactive and are shown with their labels. Defaults to 2 if not specified.',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum possible data value. Cells with values greater than this will have the same color as cells with this value. If not specified, defaults to the actual maximum value from color_data, or the maximum value from size_data if color_data is not specified.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum possible data value. Cells with values less than this will have the same color as cells with this value. If not specified, defaults to the actual minimum value from color_data, or the minimum value from size_data if color_data is not specified.',
    }),
  ),
  parentLabels: Schema.optionalKey(
    ChartDataSchema.annotate({
      description: "The data the contains the treemap cells' parent labels.",
    }),
  ),
  sizeData: Schema.optionalKey(
    ChartDataSchema.annotate({
      description:
        'The data that determines the size of each treemap data cell. This data is expected to be numeric. The cells corresponding to non-numeric or missing data will not be rendered. If color_data is not specified, this data is used to determine data cell background colors as well.',
    }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'The text format for all labels on the chart. The link field is not supported.',
    }),
  ),
}).annotate({ description: 'A Treemap chart.' })

export type TreemapChartSpec = Schema.Schema.Type<typeof TreemapChartSpecSchema>

export const WaterfallChartDomainSchema = Schema.Struct({
  data: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data of the WaterfallChartDomain.' }),
  ),
  reversed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True to reverse the order of the domain values (horizontal axis).',
    }),
  ),
}).annotate({ description: 'The domain of a waterfall chart.' })

export type WaterfallChartDomain = Schema.Schema.Type<typeof WaterfallChartDomainSchema>

export const WaterfallChartCustomSubtotalSchema = Schema.Struct({
  dataIsSubtotal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the data point at subtotal_index is the subtotal. If false, the subtotal will be computed and appear after the data point.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'A label for the subtotal column.' }),
  ),
  subtotalIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based index of a data point within the series. If data_is_subtotal is true, the data point at this index is the subtotal. Otherwise, the subtotal appears after the data point with this index. A series can have multiple subtotals at arbitrary indices, but subtotals do not affect the indices of the data points. For example, if a series has three data points, their indices will always be 0, 1, and 2, regardless of how many subtotals exist on the series or what data points they are associated with.',
    }),
  ),
}).annotate({ description: 'A custom subtotal column for a waterfall chart series.' })

export type WaterfallChartCustomSubtotal = Schema.Schema.Type<
  typeof WaterfallChartCustomSubtotalSchema
>

export const WaterfallChartColumnStyleSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color of the column. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description: 'The color of the column. If color is also set, this field takes precedence.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: "The label of the column's legend." }),
  ),
}).annotate({ description: 'Styles for a waterfall chart column.' })

export type WaterfallChartColumnStyle = Schema.Schema.Type<typeof WaterfallChartColumnStyleSchema>

export const WaterfallChartSeriesSchema = Schema.Struct({
  customSubtotals: Schema.optionalKey(
    Schema.Array(WaterfallChartCustomSubtotalSchema).annotate({
      description:
        'Custom subtotal columns appearing in this series. The order in which subtotals are defined is not significant. Only one subtotal may be defined for each data point.',
    }),
  ),
  data: Schema.optionalKey(
    ChartDataSchema.annotate({ description: 'The data being visualized in this series.' }),
  ),
  dataLabel: Schema.optionalKey(
    DataLabelSchema.annotate({ description: 'Information about the data labels for this series.' }),
  ),
  hideTrailingSubtotal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True to hide the subtotal column from the end of the series. By default, a subtotal column will appear at the end of each series. Setting this field to true will hide that subtotal column for this series.',
    }),
  ),
  negativeColumnsStyle: Schema.optionalKey(
    WaterfallChartColumnStyleSchema.annotate({
      description: 'Styles for all columns in this series with negative values.',
    }),
  ),
  positiveColumnsStyle: Schema.optionalKey(
    WaterfallChartColumnStyleSchema.annotate({
      description: 'Styles for all columns in this series with positive values.',
    }),
  ),
  subtotalColumnsStyle: Schema.optionalKey(
    WaterfallChartColumnStyleSchema.annotate({
      description: 'Styles for all subtotal columns in this series.',
    }),
  ),
}).annotate({ description: 'A single series of data for a waterfall chart.' })

export type WaterfallChartSeries = Schema.Schema.Type<typeof WaterfallChartSeriesSchema>

export const WaterfallChartSpecSchema = Schema.Struct({
  connectorLineStyle: Schema.optionalKey(
    LineStyleSchema.annotate({ description: 'The line style for the connector lines.' }),
  ),
  domain: Schema.optionalKey(
    WaterfallChartDomainSchema.annotate({
      description: 'The domain data (horizontal axis) for the waterfall chart.',
    }),
  ),
  firstValueIsTotal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True to interpret the first value as a total.' }),
  ),
  hideConnectorLines: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True to hide connector lines between columns.' }),
  ),
  series: Schema.optionalKey(
    Schema.Array(WaterfallChartSeriesSchema).annotate({
      description: 'The data this waterfall chart is visualizing.',
    }),
  ),
  stackedType: Schema.optionalKey(
    Schema.Literals(['WATERFALL_STACKED_TYPE_UNSPECIFIED', 'STACKED', 'SEQUENTIAL']).annotate({
      description: 'The stacked type.',
    }),
  ),
  totalDataLabel: Schema.optionalKey(
    DataLabelSchema.annotate({
      description:
        'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. stacked_type must be STACKED and neither CUSTOM nor placement can be set on the total_data_label.',
    }),
  ),
}).annotate({ description: 'A waterfall chart.' })

export type WaterfallChartSpec = Schema.Schema.Type<typeof WaterfallChartSpecSchema>

export const ChartSpecSchema = Schema.Struct({
  altText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The alternative text that describes the chart. This is often used for accessibility.',
    }),
  ),
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color of the entire chart. Not applicable to Org charts. Deprecated: Use background_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  backgroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color of the entire chart. Not applicable to Org charts. If background_color is also set, this field takes precedence.',
    }),
  ),
  basicChart: Schema.optionalKey(
    BasicChartSpecSchema.annotate({
      description:
        'A basic chart specification, can be one of many kinds of charts. See BasicChartType for the list of all charts this supports.',
    }),
  ),
  bubbleChart: Schema.optionalKey(
    BubbleChartSpecSchema.annotate({ description: 'A bubble chart specification.' }),
  ),
  candlestickChart: Schema.optionalKey(
    CandlestickChartSpecSchema.annotate({ description: 'A candlestick chart specification.' }),
  ),
  dataSourceChartProperties: Schema.optionalKey(
    DataSourceChartPropertiesSchema.annotate({
      description: 'If present, the field contains data source chart specific properties.',
    }),
  ),
  filterSpecs: Schema.optionalKey(
    Schema.Array(FilterSpecSchema).annotate({
      description:
        'The filters applied to the source data of the chart. Only supported for data source charts.',
    }),
  ),
  fontName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the font to use by default for all chart text (e.g. title, axis labels, legend). If a font is specified for a specific part of the chart it will override this font name.',
    }),
  ),
  hiddenDimensionStrategy: Schema.optionalKey(
    Schema.Literals([
      'CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED',
      'SKIP_HIDDEN_ROWS_AND_COLUMNS',
      'SKIP_HIDDEN_ROWS',
      'SKIP_HIDDEN_COLUMNS',
      'SHOW_ALL',
    ]).annotate({ description: 'Determines how the charts will use hidden rows or columns.' }),
  ),
  histogramChart: Schema.optionalKey(
    HistogramChartSpecSchema.annotate({ description: 'A histogram chart specification.' }),
  ),
  maximized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True to make a chart fill the entire space in which it's rendered with minimum padding. False to use the default padding. (Not applicable to Geo and Org charts.)",
    }),
  ),
  orgChart: Schema.optionalKey(
    OrgChartSpecSchema.annotate({ description: 'An org chart specification.' }),
  ),
  pieChart: Schema.optionalKey(
    PieChartSpecSchema.annotate({ description: 'A pie chart specification.' }),
  ),
  scorecardChart: Schema.optionalKey(
    ScorecardChartSpecSchema.annotate({ description: 'A scorecard chart specification.' }),
  ),
  sortSpecs: Schema.optionalKey(
    Schema.Array(SortSpecSchema).annotate({
      description:
        'The order to sort the chart data by. Only a single sort spec is supported. Only supported for data source charts.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subtitle of the chart.' }),
  ),
  subtitleTextFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description:
        'The subtitle text format. Strikethrough, underline, and link are not supported.',
    }),
  ),
  subtitleTextPosition: Schema.optionalKey(
    TextPositionSchema.annotate({
      description: 'The subtitle text position. This field is optional.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the chart.' })),
  titleTextFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'The title text format. Strikethrough, underline, and link are not supported.',
    }),
  ),
  titleTextPosition: Schema.optionalKey(
    TextPositionSchema.annotate({
      description: 'The title text position. This field is optional.',
    }),
  ),
  treemapChart: Schema.optionalKey(
    TreemapChartSpecSchema.annotate({ description: 'A treemap chart specification.' }),
  ),
  waterfallChart: Schema.optionalKey(
    WaterfallChartSpecSchema.annotate({ description: 'A waterfall chart specification.' }),
  ),
}).annotate({ description: 'The specifications of a chart.' })

export type ChartSpec = Schema.Schema.Type<typeof ChartSpecSchema>

export const EmbeddedChartSchema = Schema.Struct({
  border: Schema.optionalKey(
    EmbeddedObjectBorderSchema.annotate({ description: 'The border of the chart.' }),
  ),
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the chart.' }),
  ),
  position: Schema.optionalKey(
    EmbeddedObjectPositionSchema.annotate({ description: 'The position of the chart.' }),
  ),
  spec: Schema.optionalKey(
    ChartSpecSchema.annotate({ description: 'The specification of the chart.' }),
  ),
}).annotate({ description: 'A chart embedded in a sheet.' })

export type EmbeddedChart = Schema.Schema.Type<typeof EmbeddedChartSchema>

export const AddChartRequestSchema = Schema.Struct({
  chart: Schema.optionalKey(
    EmbeddedChartSchema.annotate({
      description:
        'The chart that should be added to the spreadsheet, including the position where it should be placed. The chartId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of an embedded object that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a chart to a sheet in the spreadsheet.' })

export type AddChartRequest = Schema.Schema.Type<typeof AddChartRequestSchema>

export const AddChartResponseSchema = Schema.Struct({
  chart: Schema.optionalKey(
    EmbeddedChartSchema.annotate({ description: 'The newly added chart.' }),
  ),
}).annotate({ description: 'The result of adding a chart to a spreadsheet.' })

export type AddChartResponse = Schema.Schema.Type<typeof AddChartResponseSchema>

export const BorderSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color of the border. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description: 'The color of the border. If color is also set, this field takes precedence.',
    }),
  ),
  style: Schema.optionalKey(
    Schema.Literals([
      'STYLE_UNSPECIFIED',
      'DOTTED',
      'DASHED',
      'SOLID',
      'SOLID_MEDIUM',
      'SOLID_THICK',
      'NONE',
      'DOUBLE',
    ]).annotate({ description: 'The style of the border.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the border, in pixels. Deprecated; the width is determined by the "style" field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'A border along a cell.' })

export type Border = Schema.Schema.Type<typeof BorderSchema>

export const BordersSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The bottom border of the cell.' }),
  ),
  left: Schema.optionalKey(BorderSchema.annotate({ description: 'The left border of the cell.' })),
  right: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The right border of the cell.' }),
  ),
  top: Schema.optionalKey(BorderSchema.annotate({ description: 'The top border of the cell.' })),
}).annotate({ description: 'The borders of the cell.' })

export type Borders = Schema.Schema.Type<typeof BordersSchema>

export const NumberFormatSchema = Schema.Struct({
  pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Pattern string used for formatting. If not set, a default pattern based on the user's locale will be used if necessary for the given type. See the [Date and Number Formats guide](/sheets/api/guides/formats) for more information about the supported patterns.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'NUMBER_FORMAT_TYPE_UNSPECIFIED',
      'TEXT',
      'NUMBER',
      'PERCENT',
      'CURRENCY',
      'DATE',
      'TIME',
      'DATE_TIME',
      'SCIENTIFIC',
    ]).annotate({
      description: 'The type of the number format. When writing, this field must be set.',
    }),
  ),
}).annotate({ description: 'The number format of a cell.' })

export type NumberFormat = Schema.Schema.Type<typeof NumberFormatSchema>

export const PaddingSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The bottom padding of the cell.',
    }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The left padding of the cell.',
    }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The right padding of the cell.',
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The top padding of the cell.' }),
  ),
}).annotate({
  description:
    'The amount of padding around the cell, in pixels. When updating padding, every field must be specified.',
})

export type Padding = Schema.Schema.Type<typeof PaddingSchema>

export const TextRotationSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The angle between the standard orientation and the desired orientation. Measured in degrees. Valid values are between -90 and 90. Positive angles are angled upwards, negative are angled downwards. Note: For LTR text direction positive angles are in the counterclockwise direction, whereas for RTL they are in the clockwise direction',
    }),
  ),
  vertical: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, text reads top to bottom, but the orientation of individual characters is unchanged. For example: | V | | e | | r | | t | | i | | c | | a | | l |',
    }),
  ),
}).annotate({ description: 'The rotation applied to text in a cell.' })

export type TextRotation = Schema.Schema.Type<typeof TextRotationSchema>

export const CellFormatSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The background color of the cell. Deprecated: Use background_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  backgroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color of the cell. If background_color is also set, this field takes precedence.',
    }),
  ),
  borders: Schema.optionalKey(BordersSchema.annotate({ description: 'The borders of the cell.' })),
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']).annotate({
      description: 'The horizontal alignment of the value in the cell.',
    }),
  ),
  hyperlinkDisplayType: Schema.optionalKey(
    Schema.Literals(['HYPERLINK_DISPLAY_TYPE_UNSPECIFIED', 'LINKED', 'PLAIN_TEXT']).annotate({
      description: 'If one exists, how a hyperlink should be displayed in the cell.',
    }),
  ),
  numberFormat: Schema.optionalKey(
    NumberFormatSchema.annotate({
      description: 'A format describing how number values should be represented to the user.',
    }),
  ),
  padding: Schema.optionalKey(PaddingSchema.annotate({ description: 'The padding of the cell.' })),
  textDirection: Schema.optionalKey(
    Schema.Literals(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']).annotate({
      description: 'The direction of the text in the cell.',
    }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description:
        "The format of the text in the cell (unless overridden by a format run). Setting a cell-level link here clears the cell's existing links. Setting the link field in a TextFormatRun takes precedence over the cell-level link.",
    }),
  ),
  textRotation: Schema.optionalKey(
    TextRotationSchema.annotate({ description: 'The rotation applied to text in the cell.' }),
  ),
  verticalAlignment: Schema.optionalKey(
    Schema.Literals(['VERTICAL_ALIGN_UNSPECIFIED', 'TOP', 'MIDDLE', 'BOTTOM']).annotate({
      description: 'The vertical alignment of the value in the cell.',
    }),
  ),
  wrapStrategy: Schema.optionalKey(
    Schema.Literals([
      'WRAP_STRATEGY_UNSPECIFIED',
      'OVERFLOW_CELL',
      'LEGACY_WRAP',
      'CLIP',
      'WRAP',
    ]).annotate({ description: 'The wrap strategy for the value in the cell.' }),
  ),
}).annotate({ description: 'The format of a cell.' })

export type CellFormat = Schema.Schema.Type<typeof CellFormatSchema>

export const BooleanRuleSchema = Schema.Struct({
  condition: Schema.optionalKey(
    BooleanConditionSchema.annotate({
      description:
        'The condition of the rule. If the condition evaluates to true, the format is applied.',
    }),
  ),
  format: Schema.optionalKey(
    CellFormatSchema.annotate({
      description:
        'The format to apply. Conditional formatting can only apply a subset of formatting: bold, italic, strikethrough, foreground color and, background color.',
    }),
  ),
}).annotate({ description: 'A rule that may or may not match, depending on the condition.' })

export type BooleanRule = Schema.Schema.Type<typeof BooleanRuleSchema>

export const InterpolationPointSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color this interpolation point should use. Deprecated: Use color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  colorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color this interpolation point should use. If color is also set, this field takes precedence.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'INTERPOLATION_POINT_TYPE_UNSPECIFIED',
      'MIN',
      'MAX',
      'NUMBER',
      'PERCENT',
      'PERCENTILE',
    ]).annotate({ description: 'How the value should be interpreted.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value this interpolation point uses. May be a formula. Unused if type is MIN or MAX.',
    }),
  ),
}).annotate({
  description:
    'A single interpolation point on a gradient conditional format. These pin the gradient color scale according to the color, type and value chosen.',
})

export type InterpolationPoint = Schema.Schema.Type<typeof InterpolationPointSchema>

export const GradientRuleSchema = Schema.Struct({
  maxpoint: Schema.optionalKey(
    InterpolationPointSchema.annotate({ description: 'The final interpolation point.' }),
  ),
  midpoint: Schema.optionalKey(
    InterpolationPointSchema.annotate({ description: 'An optional midway interpolation point.' }),
  ),
  minpoint: Schema.optionalKey(
    InterpolationPointSchema.annotate({ description: 'The starting interpolation point.' }),
  ),
}).annotate({
  description:
    'A rule that applies a gradient color scale format, based on the interpolation points listed. The format of a cell will vary based on its contents as compared to the values of the interpolation points.',
})

export type GradientRule = Schema.Schema.Type<typeof GradientRuleSchema>

export const ConditionalFormatRuleSchema = Schema.Struct({
  booleanRule: Schema.optionalKey(
    BooleanRuleSchema.annotate({
      description: 'The formatting is either "on" or "off" according to the rule.',
    }),
  ),
  gradientRule: Schema.optionalKey(
    GradientRuleSchema.annotate({
      description: 'The formatting will vary based on the gradients in the rule.',
    }),
  ),
  ranges: Schema.optionalKey(
    Schema.Array(GridRangeSchema).annotate({
      description:
        'The ranges that are formatted if the condition is true. All the ranges must be on the same grid.',
    }),
  ),
}).annotate({ description: 'A rule describing a conditional format.' })

export type ConditionalFormatRule = Schema.Schema.Type<typeof ConditionalFormatRuleSchema>

export const AddConditionalFormatRuleRequestSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based index where the rule should be inserted.',
    }),
  ),
  rule: Schema.optionalKey(
    ConditionalFormatRuleSchema.annotate({ description: 'The rule to add.' }),
  ),
}).annotate({
  description:
    "Adds a new conditional format rule at the given index. All subsequent rules' indexes are incremented.",
})

export type AddConditionalFormatRuleRequest = Schema.Schema.Type<
  typeof AddConditionalFormatRuleRequestSchema
>

export const DataSourceColumnSchema = Schema.Struct({
  formula: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formula of the calculated column.' }),
  ),
  reference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({ description: 'The column reference.' }),
  ),
}).annotate({ description: 'A column in a data source.' })

export type DataSourceColumn = Schema.Schema.Type<typeof DataSourceColumnSchema>

export const BigQueryQuerySpecSchema = Schema.Struct({
  rawQuery: Schema.optionalKey(Schema.String.annotate({ description: 'The raw query string.' })),
}).annotate({ description: 'Specifies a custom BigQuery query.' })

export type BigQueryQuerySpec = Schema.Schema.Type<typeof BigQueryQuerySpecSchema>

export const BigQueryTableSpecSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BigQuery dataset id.' }),
  ),
  tableId: Schema.optionalKey(Schema.String.annotate({ description: 'The BigQuery table id.' })),
  tableProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of a BigQuery project the table belongs to. If not specified, the project_id is assumed.',
    }),
  ),
}).annotate({
  description:
    'Specifies a BigQuery table definition. Only [native tables](https://cloud.google.com/bigquery/docs/tables-intro) are allowed.',
})

export type BigQueryTableSpec = Schema.Schema.Type<typeof BigQueryTableSpecSchema>

export const BigQueryDataSourceSpecSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of a BigQuery enabled Google Cloud project with a billing account attached. For any queries executed against the data source, the project is charged.',
    }),
  ),
  querySpec: Schema.optionalKey(
    BigQueryQuerySpecSchema.annotate({ description: 'A BigQueryQuerySpec.' }),
  ),
  tableSpec: Schema.optionalKey(
    BigQueryTableSpecSchema.annotate({ description: 'A BigQueryTableSpec.' }),
  ),
}).annotate({
  description: "The specification of a BigQuery data source that's connected to a sheet.",
})

export type BigQueryDataSourceSpec = Schema.Schema.Type<typeof BigQueryDataSourceSpecSchema>

export const DataSourceParameterSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Named parameter. Must be a legitimate identifier for the DataSource that supports it. For example, [BigQuery identifier](https://cloud.google.com/bigquery/docs/reference/standard-sql/lexical#identifiers).',
    }),
  ),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of a NamedRange. Its size must be 1x1.' }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description: 'A range that contains the value of the parameter. Its size must be 1x1.',
    }),
  ),
}).annotate({
  description:
    "A parameter in a data source's query. The parameter allows the user to pass in values from the spreadsheet into a query.",
})

export type DataSourceParameter = Schema.Schema.Type<typeof DataSourceParameterSchema>

export const DataSourceSpecSchema = Schema.Struct({
  bigQuery: Schema.optionalKey(
    BigQueryDataSourceSpecSchema.annotate({ description: 'A BigQueryDataSourceSpec.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(DataSourceParameterSchema).annotate({
      description: 'The parameters of the data source, used when querying the data source.',
    }),
  ),
}).annotate({
  description:
    'This specifies the details of the data source. For example, for BigQuery, this specifies information about the BigQuery source.',
})

export type DataSourceSpec = Schema.Schema.Type<typeof DataSourceSpecSchema>

export const DataSourceSchema = Schema.Struct({
  calculatedColumns: Schema.optionalKey(
    Schema.Array(DataSourceColumnSchema).annotate({
      description: 'All calculated columns in the data source.',
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The spreadsheet-scoped unique ID that identifies the data source. Example: 1080547365.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the Sheet connected with the data source. The field cannot be changed once set. When creating a data source, an associated DATA_SOURCE sheet is also created, if the field is not specified, the ID of the created sheet will be randomly generated.',
    }),
  ),
  spec: Schema.optionalKey(
    DataSourceSpecSchema.annotate({
      description: 'The DataSourceSpec for the data source connected with this spreadsheet.',
    }),
  ),
}).annotate({ description: 'Information about an external data source in the spreadsheet.' })

export type DataSource = Schema.Schema.Type<typeof DataSourceSchema>

export const AddDataSourceRequestSchema = Schema.Struct({
  dataSource: Schema.optionalKey(
    DataSourceSchema.annotate({ description: 'The data source to add.' }),
  ),
}).annotate({
  description:
    'Adds a data source. After the data source is added successfully, an associated DATA_SOURCE sheet is created and an execution is triggered to refresh the sheet to read data from the data source. The request requires an additional `bigquery.readonly` OAuth scope.',
})

export type AddDataSourceRequest = Schema.Schema.Type<typeof AddDataSourceRequestSchema>

export const AddDataSourceResponseSchema = Schema.Struct({
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({ description: 'The data execution status.' }),
  ),
  dataSource: Schema.optionalKey(
    DataSourceSchema.annotate({ description: 'The data source that was created.' }),
  ),
}).annotate({ description: 'The result of adding a data source.' })

export type AddDataSourceResponse = Schema.Schema.Type<typeof AddDataSourceResponseSchema>

export const DimensionRangeSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description: 'The dimension of the span.',
    }),
  ),
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The end (exclusive) of the span, or not set if unbounded.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The sheet this span is on.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The start (inclusive) of the span, or not set if unbounded.',
    }),
  ),
}).annotate({
  description:
    'A range along a single dimension on a sheet. All indexes are zero-based. Indexes are half open: the start index is inclusive and the end index is exclusive. Missing indexes indicate the range is unbounded on that side.',
})

export type DimensionRange = Schema.Schema.Type<typeof DimensionRangeSchema>

export const AddDimensionGroupRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The range over which to create a group.' }),
  ),
}).annotate({
  description:
    "Creates a group over the specified range. If the requested range is a superset of the range of an existing group G, then the depth of G is incremented and this new group G' has the depth of that group. For example, a group [C:D, depth 1] + [B:E] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range is a subset of the range of an existing group G, then the depth of the new group G' becomes one greater than the depth of G. For example, a group [B:E, depth 1] + [C:D] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range starts before and ends within, or starts within and ends after, the range of an existing group G, then the range of the existing group G becomes the union of the ranges, and the new group G' has depth one greater than the depth of G and range as the intersection of the ranges. For example, a group [B:D, depth 1] + [C:E] results in groups [B:E, depth 1] and [C:D, depth 2].",
})

export type AddDimensionGroupRequest = Schema.Schema.Type<typeof AddDimensionGroupRequestSchema>

export const DimensionGroupSchema = Schema.Struct({
  collapsed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field is true if this group is collapsed. A collapsed group remains collapsed if an overlapping group at a shallower depth is expanded. A true value does not imply that all dimensions within the group are hidden, since a dimension's visibility can change independently from this group property. However, when this property is updated, all dimensions within it are set to hidden if this field is true, or set to visible if this field is false.",
    }),
  ),
  depth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The depth of the group, representing how many groups have a range that wholly contains the range of this group.',
    }),
  ),
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The range over which this group exists.' }),
  ),
}).annotate({
  description:
    'A group over an interval of rows or columns on a sheet, which can contain or be contained within other groups. A group can be collapsed or expanded as a unit on the sheet.',
})

export type DimensionGroup = Schema.Schema.Type<typeof DimensionGroupSchema>

export const AddDimensionGroupResponseSchema = Schema.Struct({
  dimensionGroups: Schema.optionalKey(
    Schema.Array(DimensionGroupSchema).annotate({
      description: 'All groups of a dimension after adding a group to that dimension.',
    }),
  ),
}).annotate({ description: 'The result of adding a group.' })

export type AddDimensionGroupResponse = Schema.Schema.Type<typeof AddDimensionGroupResponseSchema>

export const FilterViewSchema = Schema.Struct({
  criteria: Schema.optionalKey(
    Schema.Record(Schema.String, FilterCriteriaSchema).annotate({
      description:
        "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
      jsonSchemaDeprecated: true,
    }),
  ),
  filterSpecs: Schema.optionalKey(
    Schema.Array(FilterSpecSchema).annotate({
      description:
        'The filter criteria for showing/hiding values per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    }),
  ),
  filterViewId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the filter view.' }),
  ),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The named range this filter view is backed by, if any. When writing, only one of range or named_range_id may be set.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        'The range this filter view covers. When writing, only one of range or named_range_id may be set.',
    }),
  ),
  sortSpecs: Schema.optionalKey(
    Schema.Array(SortSpecSchema).annotate({
      description:
        'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the filter view.' }),
  ),
}).annotate({ description: 'A filter view.' })

export type FilterView = Schema.Schema.Type<typeof FilterViewSchema>

export const AddFilterViewRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(
    FilterViewSchema.annotate({
      description:
        'The filter to add. The filterViewId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a filter that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a filter view.' })

export type AddFilterViewRequest = Schema.Schema.Type<typeof AddFilterViewRequestSchema>

export const AddFilterViewResponseSchema = Schema.Struct({
  filter: Schema.optionalKey(
    FilterViewSchema.annotate({ description: 'The newly added filter view.' }),
  ),
}).annotate({ description: 'The result of adding a filter view.' })

export type AddFilterViewResponse = Schema.Schema.Type<typeof AddFilterViewResponseSchema>

export const NamedRangeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the named range.' })),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the named range.' }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range this represents.' }),
  ),
}).annotate({ description: 'A named range.' })

export type NamedRange = Schema.Schema.Type<typeof NamedRangeSchema>

export const AddNamedRangeRequestSchema = Schema.Struct({
  namedRange: Schema.optionalKey(
    NamedRangeSchema.annotate({
      description:
        'The named range to add. The namedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a named range to the spreadsheet.' })

export type AddNamedRangeRequest = Schema.Schema.Type<typeof AddNamedRangeRequestSchema>

export const AddNamedRangeResponseSchema = Schema.Struct({
  namedRange: Schema.optionalKey(
    NamedRangeSchema.annotate({ description: 'The named range to add.' }),
  ),
}).annotate({ description: 'The result of adding a named range.' })

export type AddNamedRangeResponse = Schema.Schema.Type<typeof AddNamedRangeResponseSchema>

export const EditorsSchema = Schema.Struct({
  domainUsersCanEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if anyone in the document's domain has edit access to the protected range. Domain protection is only supported on documents within a domain.",
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses of groups with edit access to the protected range.',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses of users with edit access to the protected range.',
    }),
  ),
}).annotate({ description: 'The editors of a protected range.' })

export type Editors = Schema.Schema.Type<typeof EditorsSchema>

export const ProtectedRangeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this protected range.' }),
  ),
  editors: Schema.optionalKey(
    EditorsSchema.annotate({
      description:
        'The users and groups with edit access to the protected range. This field is only visible to users with edit access to the protected range and the document. Editors are not supported with warning_only protection.',
    }),
  ),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The named range this protected range is backed by, if any. When writing, only one of range or named_range_id may be set.',
    }),
  ),
  protectedRangeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the protected range. This field is read-only.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        'The range that is being protected. The range may be fully unbounded, in which case this is considered a protected sheet. When writing, only one of range or named_range_id may be set.',
    }),
  ),
  requestingUserCanEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the user who requested this protected range can edit the protected area. This field is read-only.',
    }),
  ),
  unprotectedRanges: Schema.optionalKey(
    Schema.Array(GridRangeSchema).annotate({
      description:
        'The list of unprotected ranges within a protected sheet. Unprotected ranges are only supported on protected sheets.',
    }),
  ),
  warningOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this protected range will show a warning when editing. Warning-based protection means that every user can edit data in the protected range, except editing will prompt a warning asking the user to confirm the edit. When writing: if this field is true, then editors are ignored. Additionally, if this field is changed from true to false and the `editors` field is not set (nor included in the field mask), then the editors will be set to all the editors in the document.',
    }),
  ),
}).annotate({ description: 'A protected range.' })

export type ProtectedRange = Schema.Schema.Type<typeof ProtectedRangeSchema>

export const AddProtectedRangeRequestSchema = Schema.Struct({
  protectedRange: Schema.optionalKey(
    ProtectedRangeSchema.annotate({
      description:
        'The protected range to be added. The protectedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a new protected range.' })

export type AddProtectedRangeRequest = Schema.Schema.Type<typeof AddProtectedRangeRequestSchema>

export const AddProtectedRangeResponseSchema = Schema.Struct({
  protectedRange: Schema.optionalKey(
    ProtectedRangeSchema.annotate({ description: 'The newly added protected range.' }),
  ),
}).annotate({ description: 'The result of adding a new protected range.' })

export type AddProtectedRangeResponse = Schema.Schema.Type<typeof AddProtectedRangeResponseSchema>

export const DataSourceSheetPropertiesSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(DataSourceColumnSchema).annotate({
      description: 'The columns displayed on the sheet, corresponding to the values in RowData.',
    }),
  ),
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({ description: 'The data execution status.' }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the DataSource the sheet is connected to.' }),
  ),
}).annotate({ description: 'Additional properties of a DATA_SOURCE sheet.' })

export type DataSourceSheetProperties = Schema.Schema.Type<typeof DataSourceSheetPropertiesSchema>

export const GridPropertiesSchema = Schema.Struct({
  columnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns in the grid.',
    }),
  ),
  columnGroupControlAfter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the column grouping control toggle is shown after the group.',
    }),
  ),
  frozenColumnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns that are frozen in the grid.',
    }),
  ),
  frozenRowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows that are frozen in the grid.',
    }),
  ),
  hideGridlines: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "True if the grid isn't showing gridlines in the UI." }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows in the grid.',
    }),
  ),
  rowGroupControlAfter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the row grouping control toggle is shown after the group.',
    }),
  ),
}).annotate({ description: 'Properties of a grid.' })

export type GridProperties = Schema.Schema.Type<typeof GridPropertiesSchema>

export const SheetPropertiesSchema = Schema.Struct({
  dataSourceSheetProperties: Schema.optionalKey(
    DataSourceSheetPropertiesSchema.annotate({
      description:
        'Output only. If present, the field contains DATA_SOURCE sheet specific properties.',
      readOnly: true,
    }),
  ),
  gridProperties: Schema.optionalKey(
    GridPropertiesSchema.annotate({
      description:
        'Additional properties of the sheet if this sheet is a grid. (If the sheet is an object sheet, containing a chart or image, then this field will be absent.) When writing it is an error to set any grid properties on non-grid sheets. If this sheet is a DATA_SOURCE sheet, this field is output only but contains the properties that reflect how a data source sheet is rendered in the UI, e.g. row_count.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if the sheet is hidden in the UI, false if it's visible.",
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the sheet within the spreadsheet. When adding or updating sheet properties, if this field is excluded then the sheet is added or moved to the end of the sheet list. When updating sheet indices or inserting sheets, movement is considered in "before the move" indexes. For example, if there were three sheets (S1, S2, S3) in order to move S1 ahead of S2 the index would have to be set to 2. A sheet index update request is ignored if the requested index is identical to the sheets current index or if the requested new index is equal to the current sheet index + 1.',
    }),
  ),
  rightToLeft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the sheet is an RTL sheet instead of an LTR sheet.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the sheet. Must be non-negative. This field cannot be changed once set.',
    }),
  ),
  sheetType: Schema.optionalKey(
    Schema.Literals(['SHEET_TYPE_UNSPECIFIED', 'GRID', 'OBJECT', 'DATA_SOURCE']).annotate({
      description: 'The type of sheet. Defaults to GRID. This field cannot be changed once set.',
    }),
  ),
  tabColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The color of the tab in the UI. Deprecated: Use tab_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  tabColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The color of the tab in the UI. If tab_color is also set, this field takes precedence.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the sheet.' })),
}).annotate({ description: 'Properties of a sheet.' })

export type SheetProperties = Schema.Schema.Type<typeof SheetPropertiesSchema>

export const AddSheetRequestSchema = Schema.Struct({
  properties: Schema.optionalKey(
    SheetPropertiesSchema.annotate({
      description:
        'The properties the new sheet should have. All properties are optional. The sheetId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a sheet that already exists.)',
    }),
  ),
}).annotate({
  description:
    "Adds a new sheet. When a sheet is added at a given index, all subsequent sheets' indexes are incremented. To add an object sheet, use AddChartRequest instead and specify EmbeddedObjectPosition.sheetId or EmbeddedObjectPosition.newSheet.",
})

export type AddSheetRequest = Schema.Schema.Type<typeof AddSheetRequestSchema>

export const AddSheetResponseSchema = Schema.Struct({
  properties: Schema.optionalKey(
    SheetPropertiesSchema.annotate({ description: 'The properties of the newly added sheet.' }),
  ),
}).annotate({ description: 'The result of adding a sheet.' })

export type AddSheetResponse = Schema.Schema.Type<typeof AddSheetResponseSchema>

export const SlicerSpecSchema = Schema.Struct({
  applyToPivotTables: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the filter should apply to pivot tables. If not set, default to `True`.',
    }),
  ),
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description: 'The background color of the slicer. Deprecated: Use background_color_style.',
      jsonSchemaDeprecated: true,
    }),
  ),
  backgroundColorStyle: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description:
        'The background color of the slicer. If background_color is also set, this field takes precedence.',
    }),
  ),
  columnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based column index in the data table on which the filter is applied to.',
    }),
  ),
  dataRange: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The data range of the slicer.' }),
  ),
  filterCriteria: Schema.optionalKey(
    FilterCriteriaSchema.annotate({ description: 'The filtering criteria of the slicer.' }),
  ),
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']).annotate({
      description:
        'The horizontal alignment of title in the slicer. If unspecified, defaults to `LEFT`',
    }),
  ),
  textFormat: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: 'The text format of title in the slicer. The link field is not supported.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the slicer.' })),
}).annotate({ description: 'The specifications of a slicer.' })

export type SlicerSpec = Schema.Schema.Type<typeof SlicerSpecSchema>

export const SlicerSchema = Schema.Struct({
  position: Schema.optionalKey(
    EmbeddedObjectPositionSchema.annotate({
      description:
        'The position of the slicer. Note that slicer can be positioned only on existing sheet. Also, width and height of slicer can be automatically adjusted to keep it within permitted limits.',
    }),
  ),
  slicerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ID of the slicer.' }),
  ),
  spec: Schema.optionalKey(
    SlicerSpecSchema.annotate({ description: 'The specification of the slicer.' }),
  ),
}).annotate({ description: 'A slicer in a sheet.' })

export type Slicer = Schema.Schema.Type<typeof SlicerSchema>

export const AddSlicerRequestSchema = Schema.Struct({
  slicer: Schema.optionalKey(
    SlicerSchema.annotate({
      description:
        'The slicer that should be added to the spreadsheet, including the position where it should be placed. The slicerId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a slicer that already exists.)',
    }),
  ),
}).annotate({ description: 'Adds a slicer to a sheet in the spreadsheet.' })

export type AddSlicerRequest = Schema.Schema.Type<typeof AddSlicerRequestSchema>

export const AddSlicerResponseSchema = Schema.Struct({
  slicer: Schema.optionalKey(SlicerSchema.annotate({ description: 'The newly added slicer.' })),
}).annotate({ description: 'The result of adding a slicer to a spreadsheet.' })

export type AddSlicerResponse = Schema.Schema.Type<typeof AddSlicerResponseSchema>

export const DataSourceFormulaSchema = Schema.Struct({
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({
      description: 'Output only. The data execution status.',
      readOnly: true,
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the data source the formula is associated with.',
    }),
  ),
}).annotate({ description: 'A data source formula.' })

export type DataSourceFormula = Schema.Schema.Type<typeof DataSourceFormulaSchema>

export const DataSourceTableSchema = Schema.Struct({
  columnSelectionType: Schema.optionalKey(
    Schema.Literals([
      'DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED',
      'SELECTED',
      'SYNC_ALL',
    ]).annotate({
      description: 'The type to select columns for the data source table. Defaults to SELECTED.',
    }),
  ),
  columns: Schema.optionalKey(
    Schema.Array(DataSourceColumnReferenceSchema).annotate({
      description:
        'Columns selected for the data source table. The column_selection_type must be SELECTED.',
    }),
  ),
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({
      description: 'Output only. The data execution status.',
      readOnly: true,
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the data source the data source table is associated with.',
    }),
  ),
  filterSpecs: Schema.optionalKey(
    Schema.Array(FilterSpecSchema).annotate({
      description: 'Filter specifications in the data source table.',
    }),
  ),
  rowLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The limit of rows to return. If not set, a default limit is applied. Please refer to the Sheets editor for the default and max limit.',
    }),
  ),
  sortSpecs: Schema.optionalKey(
    Schema.Array(SortSpecSchema).annotate({
      description:
        'Sort specifications in the data source table. The result of the data source table is sorted based on the sort specifications in order.',
    }),
  ),
}).annotate({
  description:
    'A data source table, which allows the user to import a static table of data from the DataSource into Sheets. This is also known as "Extract" in the Sheets editor.',
})

export type DataSourceTable = Schema.Schema.Type<typeof DataSourceTableSchema>

export const DataValidationRuleSchema = Schema.Struct({
  condition: Schema.optionalKey(
    BooleanConditionSchema.annotate({
      description: 'The condition that data in the cell must match.',
    }),
  ),
  inputMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message to show the user when adding data to the cell.',
    }),
  ),
  showCustomUi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the UI should be customized based on the kind of condition. If true, "List" conditions will show a dropdown.',
    }),
  ),
  strict: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if invalid data should be rejected.' }),
  ),
}).annotate({ description: 'A data validation rule.' })

export type DataValidationRule = Schema.Schema.Type<typeof DataValidationRuleSchema>

export const ErrorValueSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: "A message with more information about the error (in the spreadsheet's locale).",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of error.' }),
  ),
}).annotate({ description: 'An error in a cell.' })

export type ErrorValue = Schema.Schema.Type<typeof ErrorValueSchema>

export const ExtendedValueSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  errorValue: Schema.optionalKey(
    ErrorValueSchema.annotate({ description: 'Represents an error. This field is read-only.' }),
  ),
  formulaValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a formula.' }),
  ),
  numberValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents a double value. Note: Dates, Times and DateTimes are represented as doubles in SERIAL_NUMBER format.',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Represents a string value. Leading single quotes are not included. For example, if the user typed `\'123` into the UI, this would be represented as a `stringValue` of `"123"`.',
    }),
  ),
}).annotate({ description: 'The kinds of value that a cell in a spreadsheet can have.' })

export type ExtendedValue = Schema.Schema.Type<typeof ExtendedValueSchema>

export const PivotGroupLimitSchema = Schema.Struct({
  applyOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The order in which the group limit is applied to the pivot table. Pivot group limits are applied from lower to higher order number. Order numbers are normalized to consecutive integers from 0. For write request, to fully customize the applying orders, all pivot group limits should have this field set with an unique number. Otherwise, the order is determined by the index in the PivotTable.rows list and then the PivotTable.columns list.',
    }),
  ),
  countLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The count limit.' }),
  ),
}).annotate({ description: 'The count limit on rows or columns in the pivot group.' })

export type PivotGroupLimit = Schema.Schema.Type<typeof PivotGroupLimitSchema>

export const DateTimeRuleSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of date-time grouping to apply.' }),
  ),
}).annotate({
  description:
    'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values. For example, consider a pivot table showing sales transactions by date: +----------+--------------+ | Date | SUM of Sales | +----------+--------------+ | 1/1/2017 | $621.14 | | 2/3/2017 | $708.84 | | 5/8/2017 | $326.84 | ... +----------+--------------+ Applying a date-time group rule with a DateTimeRuleType of YEAR_MONTH results in the following pivot table. +--------------+--------------+ | Grouped Date | SUM of Sales | +--------------+--------------+ | 2017-Jan | $53,731.78 | | 2017-Feb | $83,475.32 | | 2017-Mar | $94,385.05 | ... +--------------+--------------+',
})

export type DateTimeRule = Schema.Schema.Type<typeof DateTimeRuleSchema>

export const HistogramRuleSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum value at which items are placed into buckets of constant size. Values above end are lumped into a single bucket. This field is optional.',
    }),
  ),
  interval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the buckets that are created. Must be positive.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum value at which items are placed into buckets of constant size. Values below start are lumped into a single bucket. This field is optional.',
    }),
  ),
}).annotate({
  description:
    'Allows you to organize the numeric values in a source data column into buckets of a constant size. All values from HistogramRule.start to HistogramRule.end are placed into groups of size HistogramRule.interval. In addition, all values below HistogramRule.start are placed in one group, and all values above HistogramRule.end are placed in another. Only HistogramRule.interval is required, though if HistogramRule.start and HistogramRule.end are both provided, HistogramRule.start must be less than HistogramRule.end. For example, a pivot table showing average purchase amount by age that has 50+ rows: +-----+-------------------+ | Age | AVERAGE of Amount | +-----+-------------------+ | 16 | $27.13 | | 17 | $5.24 | | 18 | $20.15 | ... +-----+-------------------+ could be turned into a pivot table that looks like the one below by applying a histogram group rule with a HistogramRule.start of 25, an HistogramRule.interval of 20, and an HistogramRule.end of 65. +-------------+-------------------+ | Grouped Age | AVERAGE of Amount | +-------------+-------------------+ | < 25 | $19.34 | | 25-45 | $31.43 | | 45-65 | $35.87 | | > 65 | $27.55 | +-------------+-------------------+ | Grand Total | $29.12 | +-------------+-------------------+',
})

export type HistogramRule = Schema.Schema.Type<typeof HistogramRuleSchema>

export const ManualRuleGroupSchema = Schema.Struct({
  groupName: Schema.optionalKey(
    ExtendedValueSchema.annotate({
      description:
        'The group name, which must be a string. Each group in a given ManualRule must have a unique group name.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ExtendedValueSchema).annotate({
      description:
        'The items in the source data that should be placed into this group. Each item may be a string, number, or boolean. Items may appear in at most one group within a given ManualRule. Items that do not appear in any group will appear on their own.',
    }),
  ),
}).annotate({
  description:
    'A group name and a list of items from the source data that should be placed in the group with this name.',
})

export type ManualRuleGroup = Schema.Schema.Type<typeof ManualRuleGroupSchema>

export const ManualRuleSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(ManualRuleGroupSchema).annotate({
      description:
        'The list of group names and the corresponding items from the source data that map to each group name.',
    }),
  ),
}).annotate({
  description:
    "Allows you to manually organize the values in a source data column into buckets with names of your choosing. For example, a pivot table that aggregates population by state: +-------+-------------------+ | State | SUM of Population | +-------+-------------------+ | AK | 0.7 | | AL | 4.8 | | AR | 2.9 | ... +-------+-------------------+ could be turned into a pivot table that aggregates population by time zone by providing a list of groups (for example, groupName = 'Central', items = ['AL', 'AR', 'IA', ...]) to a manual group rule. Note that a similar effect could be achieved by adding a time zone column to the source data and adjusting the pivot table. +-----------+-------------------+ | Time Zone | SUM of Population | +-----------+-------------------+ | Central | 106.3 | | Eastern | 151.9 | | Mountain | 17.4 | ... +-----------+-------------------+",
})

export type ManualRule = Schema.Schema.Type<typeof ManualRuleSchema>

export const PivotGroupRuleSchema = Schema.Struct({
  dateTimeRule: Schema.optionalKey(DateTimeRuleSchema.annotate({ description: 'A DateTimeRule.' })),
  histogramRule: Schema.optionalKey(
    HistogramRuleSchema.annotate({ description: 'A HistogramRule.' }),
  ),
  manualRule: Schema.optionalKey(ManualRuleSchema.annotate({ description: 'A ManualRule.' })),
}).annotate({
  description:
    'An optional setting on a PivotGroup that defines buckets for the values in the source data column rather than breaking out each individual value. Only one PivotGroup with a group rule may be added for each column in the source data, though on any given column you may add both a PivotGroup that has a rule and a PivotGroup that does not.',
})

export type PivotGroupRule = Schema.Schema.Type<typeof PivotGroupRuleSchema>

export const PivotGroupSortValueBucketSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(ExtendedValueSchema).annotate({
      description:
        'Determines the bucket from which values are chosen to sort. For example, in a pivot table with one row group & two column groups, the row group can list up to two values. The first value corresponds to a value within the first column group, and the second value corresponds to a value in the second column group. If no values are listed, this would indicate that the row should be sorted according to the "Grand Total" over the column groups. If a single value is listed, this would correspond to using the "Total" of that bucket.',
    }),
  ),
  valuesIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The offset in the PivotTable.values list which the values in this grouping should be sorted by.',
    }),
  ),
}).annotate({
  description: 'Information about which values in a pivot group should be used for sorting.',
})

export type PivotGroupSortValueBucket = Schema.Schema.Type<typeof PivotGroupSortValueBucketSchema>

export const PivotGroupValueMetadataSchema = Schema.Struct({
  collapsed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the data corresponding to the value is collapsed.',
    }),
  ),
  value: Schema.optionalKey(
    ExtendedValueSchema.annotate({
      description:
        'The calculated value the metadata corresponds to. (Note that formulaValue is not valid, because the values will be calculated.)',
    }),
  ),
}).annotate({ description: 'Metadata about a value in a pivot grouping.' })

export type PivotGroupValueMetadata = Schema.Schema.Type<typeof PivotGroupValueMetadataSchema>

export const PivotGroupSchema = Schema.Struct({
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({
      description: 'The reference to the data source column this grouping is based on.',
    }),
  ),
  groupLimit: Schema.optionalKey(
    PivotGroupLimitSchema.annotate({
      description: 'The count limit on rows or columns to apply to this pivot group.',
    }),
  ),
  groupRule: Schema.optionalKey(
    PivotGroupRuleSchema.annotate({
      description: 'The group rule to apply to this row/column group.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The labels to use for the row/column groups which can be customized. For example, in the following pivot table, the row label is `Region` (which could be renamed to `State`) and the column label is `Product` (which could be renamed `Item`). Pivot tables created before December 2017 do not have header labels. If you'd like to add header labels to an existing pivot table, please delete the existing pivot table and then create a new pivot table with same parameters. +--------------+---------+-------+ | SUM of Units | Product | | | Region | Pen | Paper | +--------------+---------+-------+ | New York | 345 | 98 | | Oregon | 234 | 123 | | Tennessee | 531 | 415 | +--------------+---------+-------+ | Grand Total | 1110 | 636 | +--------------+---------+-------+",
    }),
  ),
  repeatHeadings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the headings in this pivot group should be repeated. This is only valid for row groupings and is ignored by columns. By default, we minimize repetition of headings by not showing higher level headings where they are the same. For example, even though the third row below corresponds to "Q1 Mar", "Q1" is not shown because it is redundant with previous rows. Setting repeat_headings to true would cause "Q1" to be repeated for "Feb" and "Mar". +--------------+ | Q1 | Jan | | | Feb | | | Mar | +--------+-----+ | Q1 Total | +--------------+',
    }),
  ),
  showTotals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the pivot table should include the totals for this grouping.',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Literals(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description: 'The order the values in this group should be sorted.',
    }),
  ),
  sourceColumnOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The column offset of the source range that this grouping is based on. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this group refers to column `C`, whereas the offset `1` would refer to column `D`.',
    }),
  ),
  valueBucket: Schema.optionalKey(
    PivotGroupSortValueBucketSchema.annotate({
      description:
        "The bucket of the opposite pivot group to sort by. If not specified, sorting is alphabetical by this group's values.",
    }),
  ),
  valueMetadata: Schema.optionalKey(
    Schema.Array(PivotGroupValueMetadataSchema).annotate({
      description: 'Metadata about values in the grouping.',
    }),
  ),
}).annotate({ description: 'A single grouping (either row or column) in a pivot table.' })

export type PivotGroup = Schema.Schema.Type<typeof PivotGroupSchema>

export const PivotFilterCriteriaSchema = Schema.Struct({
  condition: Schema.optionalKey(
    BooleanConditionSchema.annotate({
      description:
        'A condition that must be true for values to be shown. (`visibleValues` does not override this -- even if a value is listed there, it is still hidden if it does not meet the condition.) Condition values that refer to ranges in A1-notation are evaluated relative to the pivot table sheet. References are treated absolutely, so are not filled down the pivot table. For example, a condition value of `=A1` on "Pivot Table 1" is treated as `\'Pivot Table 1\'!$A$1`. The source data of the pivot table can be referenced by column header name. For example, if the source data has columns named "Revenue" and "Cost" and a condition is applied to the "Revenue" column with type `NUMBER_GREATER` and value `=Cost`, then only columns where "Revenue" > "Cost" are included.',
    }),
  ),
  visibleByDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether values are visible by default. If true, the visible_values are ignored, all values that meet condition (if specified) are shown. If false, values that are both in visible_values and meet condition are shown.',
    }),
  ),
  visibleValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Values that should be included. Values not listed here are excluded.',
    }),
  ),
}).annotate({ description: 'Criteria for showing/hiding rows in a pivot table.' })

export type PivotFilterCriteria = Schema.Schema.Type<typeof PivotFilterCriteriaSchema>

export const PivotFilterSpecSchema = Schema.Struct({
  columnOffsetIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based column offset of the source range.',
    }),
  ),
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({
      description: 'The reference to the data source column.',
    }),
  ),
  filterCriteria: Schema.optionalKey(
    PivotFilterCriteriaSchema.annotate({ description: 'The criteria for the column.' }),
  ),
}).annotate({
  description: 'The pivot table filter criteria associated with a specific source column offset.',
})

export type PivotFilterSpec = Schema.Schema.Type<typeof PivotFilterSpecSchema>

export const PivotValueSchema = Schema.Struct({
  calculatedDisplayType: Schema.optionalKey(
    Schema.Literals([
      'PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED',
      'PERCENT_OF_ROW_TOTAL',
      'PERCENT_OF_COLUMN_TOTAL',
      'PERCENT_OF_GRAND_TOTAL',
    ]).annotate({
      description:
        'If specified, indicates that pivot values should be displayed as the result of a calculation with another pivot value. For example, if calculated_display_type is specified as PERCENT_OF_GRAND_TOTAL, all the pivot values are displayed as the percentage of the grand total. In the Sheets editor, this is referred to as "Show As" in the value section of a pivot table.',
    }),
  ),
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({
      description: 'The reference to the data source column that this value reads from.',
    }),
  ),
  formula: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom formula to calculate the value. The formula must start with an `=` character.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'A name to use for the value.' })),
  sourceColumnOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The column offset of the source range that this value reads from. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this value refers to column `C`, whereas the offset `1` would refer to column `D`.',
    }),
  ),
  summarizeFunction: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'A function to summarize the value. If formula is set, the only supported values are SUM and CUSTOM. If sourceColumnOffset is set, then `CUSTOM` is not supported.',
    }),
  ),
}).annotate({ description: 'The definition of how a value in a pivot table should be calculated.' })

export type PivotValue = Schema.Schema.Type<typeof PivotValueSchema>

export const PivotTableSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(PivotGroupSchema).annotate({
      description: 'Each column grouping in the pivot table.',
    }),
  ),
  criteria: Schema.optionalKey(
    Schema.Record(Schema.String, PivotFilterCriteriaSchema).annotate({
      description:
        "An optional mapping of filters per source column offset. The filters are applied before aggregating data into the pivot table. The map's key is the column offset of the source range that you want to filter, and the value is the criteria for that column. For example, if the source was `C10:E15`, a key of `0` will have the filter for column `C`, whereas the key `1` is for column `D`. This field is deprecated in favor of filter_specs.",
      jsonSchemaDeprecated: true,
    }),
  ),
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({
      description: 'Output only. The data execution status for data source pivot tables.',
      readOnly: true,
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the data source the pivot table is reading data from.',
    }),
  ),
  filterSpecs: Schema.optionalKey(
    Schema.Array(PivotFilterSpecSchema).annotate({
      description:
        'The filters applied to the source columns before aggregating data for the pivot table. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(PivotGroupSchema).annotate({
      description: 'Each row grouping in the pivot table.',
    }),
  ),
  source: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range the pivot table is reading data from.' }),
  ),
  valueLayout: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL', 'VERTICAL']).annotate({
      description:
        'Whether values should be listed horizontally (as columns) or vertically (as rows).',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PivotValueSchema).annotate({
      description: 'A list of values to include in the pivot table.',
    }),
  ),
}).annotate({ description: 'A pivot table.' })

export type PivotTable = Schema.Schema.Type<typeof PivotTableSchema>

export const TextFormatRunSchema = Schema.Struct({
  format: Schema.optionalKey(
    TextFormatSchema.annotate({
      description: "The format of this run. Absent values inherit the cell's format.",
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based character index where this run starts, in UTF-16 code units.',
    }),
  ),
}).annotate({
  description:
    'A run of a text format. The format of this run continues until the start index of the next run. When updating, all fields must be set.',
})

export type TextFormatRun = Schema.Schema.Type<typeof TextFormatRunSchema>

export const CellDataSchema = Schema.Struct({
  dataSourceFormula: Schema.optionalKey(
    DataSourceFormulaSchema.annotate({
      description:
        'Output only. Information about a data source formula on the cell. The field is set if user_entered_value is a formula referencing some DATA_SOURCE sheet, e.g. `=SUM(DataSheet!Column)`.',
      readOnly: true,
    }),
  ),
  dataSourceTable: Schema.optionalKey(
    DataSourceTableSchema.annotate({
      description:
        'A data source table anchored at this cell. The size of data source table itself is computed dynamically based on its configuration. Only the first cell of the data source table contains the data source table definition. The other cells will contain the display values of the data source table result in their effective_value fields.',
    }),
  ),
  dataValidation: Schema.optionalKey(
    DataValidationRuleSchema.annotate({
      description:
        'A data validation rule on the cell, if any. When writing, the new data validation rule will overwrite any prior rule.',
    }),
  ),
  effectiveFormat: Schema.optionalKey(
    CellFormatSchema.annotate({
      description:
        'The effective format being used by the cell. This includes the results of applying any conditional formatting and, if the cell contains a formula, the computed number format. If the effective format is the default format, effective format will not be written. This field is read-only.',
    }),
  ),
  effectiveValue: Schema.optionalKey(
    ExtendedValueSchema.annotate({
      description:
        'The effective value of the cell. For cells with formulas, this is the calculated value. For cells with literals, this is the same as the user_entered_value. This field is read-only.',
    }),
  ),
  formattedValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The formatted value of the cell. This is the value as it's shown to the user. This field is read-only.",
    }),
  ),
  hyperlink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hyperlink this cell points to, if any. If the cell contains multiple hyperlinks, this field will be empty. This field is read-only. To set it, use a `=HYPERLINK` formula in the userEnteredValue.formulaValue field. A cell-level link can also be set from the userEnteredFormat.textFormat field. Alternatively, set a hyperlink in the textFormatRun.format.link field that spans the entire cell.',
    }),
  ),
  note: Schema.optionalKey(Schema.String.annotate({ description: 'Any note on the cell.' })),
  pivotTable: Schema.optionalKey(
    PivotTableSchema.annotate({
      description:
        'A pivot table anchored at this cell. The size of pivot table itself is computed dynamically based on its data, grouping, filters, values, etc. Only the top-left cell of the pivot table contains the pivot table definition. The other cells will contain the calculated values of the results of the pivot in their effective_value fields.',
    }),
  ),
  textFormatRuns: Schema.optionalKey(
    Schema.Array(TextFormatRunSchema).annotate({
      description:
        'Runs of rich text applied to subsections of the cell. Runs are only valid on user entered strings, not formulas, bools, or numbers. Properties of a run start at a specific index in the text and continue until the next run. Runs will inherit the properties of the cell unless explicitly changed. When writing, the new runs will overwrite any prior runs. When writing a new user_entered_value, previous runs are erased.',
    }),
  ),
  userEnteredFormat: Schema.optionalKey(
    CellFormatSchema.annotate({
      description:
        'The format the user entered for the cell. When writing, the new format will be merged with the existing format.',
    }),
  ),
  userEnteredValue: Schema.optionalKey(
    ExtendedValueSchema.annotate({
      description:
        "The value the user entered in the cell. e.g., `1234`, `'Hello'`, or `=NOW()` Note: Dates, Times and DateTimes are represented as doubles in serial number format.",
    }),
  ),
}).annotate({ description: 'Data about a specific cell.' })

export type CellData = Schema.Schema.Type<typeof CellDataSchema>

export const RowDataSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(CellDataSchema).annotate({
      description: 'The values in the row, one per column.',
    }),
  ),
}).annotate({ description: 'Data about each cell in a row.' })

export type RowData = Schema.Schema.Type<typeof RowDataSchema>

export const AppendCellsRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowDataSchema).annotate({ description: 'The data to append.' }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet ID to append the data to.',
    }),
  ),
}).annotate({
  description:
    'Adds new cells after the last row with data in a sheet, inserting new rows into the sheet if necessary.',
})

export type AppendCellsRequest = Schema.Schema.Type<typeof AppendCellsRequestSchema>

export const AppendDimensionRequestSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description: 'Whether rows or columns should be appended.',
    }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows or columns to append.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet to append rows or columns to.',
    }),
  ),
}).annotate({ description: 'Appends rows or columns to the end of a sheet.' })

export type AppendDimensionRequest = Schema.Schema.Type<typeof AppendDimensionRequestSchema>

export const ValueRangeSchema = Schema.Struct({
  majorDimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description:
        'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
    }),
  ),
  range: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The range the values cover, in [A1 notation](/sheets/api/guides/concepts#cell). For output, this range indicates the entire requested range, even though the values will exclude trailing rows and columns. When appending values, this field represents the range to search for a table, after which values will be appended.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Unknown)).annotate({
      description:
        'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
    }),
  ),
}).annotate({ description: 'Data within a range of the spreadsheet.' })

export type ValueRange = Schema.Schema.Type<typeof ValueRangeSchema>

export const UpdateValuesResponseSchema = Schema.Struct({
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
  updatedCells: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of cells updated.' }),
  ),
  updatedColumns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns where at least one cell in the column was updated.',
    }),
  ),
  updatedData: Schema.optionalKey(
    ValueRangeSchema.annotate({
      description:
        "The values of the cells after updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
    }),
  ),
  updatedRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The range (in A1 notation) that updates were applied to.',
    }),
  ),
  updatedRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows where at least one cell in the row was updated.',
    }),
  ),
}).annotate({ description: 'The response when updating a range of values in a spreadsheet.' })

export type UpdateValuesResponse = Schema.Schema.Type<typeof UpdateValuesResponseSchema>

export const AppendValuesResponseSchema = Schema.Struct({
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
  tableRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The range (in A1 notation) of the table that values are being appended to (before the values were appended). Empty if no table was found.',
    }),
  ),
  updates: Schema.optionalKey(
    UpdateValuesResponseSchema.annotate({
      description: 'Information about the updates that were applied.',
    }),
  ),
}).annotate({ description: 'The response when updating a range of values in a spreadsheet.' })

export type AppendValuesResponse = Schema.Schema.Type<typeof AppendValuesResponseSchema>

export const SourceAndDestinationSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description: 'The dimension that data should be filled into.',
    }),
  ),
  fillLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of rows or columns that data should be filled into. Positive numbers expand beyond the last row or last column of the source. Negative numbers expand before the first row or first column of the source.',
    }),
  ),
  source: Schema.optionalKey(
    GridRangeSchema.annotate({
      description: 'The location of the data to use as the source of the autofill.',
    }),
  ),
}).annotate({ description: 'A combination of a source range and how to extend that source.' })

export type SourceAndDestination = Schema.Schema.Type<typeof SourceAndDestinationSchema>

export const AutoFillRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        'The range to autofill. This will examine the range and detect the location that has data and automatically fill that data in to the rest of the range.',
    }),
  ),
  sourceAndDestination: Schema.optionalKey(
    SourceAndDestinationSchema.annotate({
      description:
        'The source and destination areas to autofill. This explicitly lists the source of the autofill and where to extend that data.',
    }),
  ),
  useAlternateSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if we should generate data with the "alternate" series. This differs based on the type and amount of source data.',
    }),
  ),
}).annotate({ description: 'Fills in more data based on existing data.' })

export type AutoFillRequest = Schema.Schema.Type<typeof AutoFillRequestSchema>

export const DataSourceSheetDimensionRangeSchema = Schema.Struct({
  columnReferences: Schema.optionalKey(
    Schema.Array(DataSourceColumnReferenceSchema).annotate({
      description: 'The columns on the data source sheet.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the data source sheet the range is on.',
    }),
  ),
}).annotate({ description: 'A range along a single dimension on a DATA_SOURCE sheet.' })

export type DataSourceSheetDimensionRange = Schema.Schema.Type<
  typeof DataSourceSheetDimensionRangeSchema
>

export const AutoResizeDimensionsRequestSchema = Schema.Struct({
  dataSourceSheetDimensions: Schema.optionalKey(
    DataSourceSheetDimensionRangeSchema.annotate({
      description: 'The dimensions on a data source sheet to automatically resize.',
    }),
  ),
  dimensions: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The dimensions to automatically resize.' }),
  ),
}).annotate({
  description:
    'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
})

export type AutoResizeDimensionsRequest = Schema.Schema.Type<
  typeof AutoResizeDimensionsRequestSchema
>

export const BasicFilterSchema = Schema.Struct({
  criteria: Schema.optionalKey(
    Schema.Record(Schema.String, FilterCriteriaSchema).annotate({
      description:
        "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
      jsonSchemaDeprecated: true,
    }),
  ),
  filterSpecs: Schema.optionalKey(
    Schema.Array(FilterSpecSchema).annotate({
      description:
        'The filter criteria per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range the filter covers.' }),
  ),
  sortSpecs: Schema.optionalKey(
    Schema.Array(SortSpecSchema).annotate({
      description:
        'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    }),
  ),
}).annotate({ description: 'The default filter associated with a sheet.' })

export type BasicFilter = Schema.Schema.Type<typeof BasicFilterSchema>

export const DeveloperMetadataLocationSchema = Schema.Struct({
  dimensionRange: Schema.optionalKey(
    DimensionRangeSchema.annotate({
      description:
        'Represents the row or column when metadata is associated with a dimension. The specified DimensionRange must represent a single row or column; it cannot be unbounded or span multiple rows or columns.',
    }),
  ),
  locationType: Schema.optionalKey(
    Schema.Literals([
      'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED',
      'ROW',
      'COLUMN',
      'SHEET',
      'SPREADSHEET',
    ]).annotate({
      description: 'The type of location this object represents. This field is read-only.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the sheet when metadata is associated with an entire sheet.',
    }),
  ),
  spreadsheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when metadata is associated with an entire spreadsheet.',
    }),
  ),
}).annotate({ description: 'A location where metadata may be associated in a spreadsheet.' })

export type DeveloperMetadataLocation = Schema.Schema.Type<typeof DeveloperMetadataLocationSchema>

export const DeveloperMetadataLookupSchema = Schema.Struct({
  locationMatchingStrategy: Schema.optionalKey(
    Schema.Literals([
      'DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED',
      'EXACT_LOCATION',
      'INTERSECTING_LOCATION',
    ]).annotate({
      description:
        'Determines how this lookup matches the location. If this field is specified as EXACT, only developer metadata associated on the exact location specified is matched. If this field is specified to INTERSECTING, developer metadata associated on intersecting locations is also matched. If left unspecified, this field assumes a default value of INTERSECTING. If this field is specified, a metadataLocation must also be specified.',
    }),
  ),
  locationType: Schema.optionalKey(
    Schema.Literals([
      'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED',
      'ROW',
      'COLUMN',
      'SHEET',
      'SPREADSHEET',
    ]).annotate({
      description:
        'Limits the selected developer metadata to those entries which are associated with locations of the specified type. For example, when this field is specified as ROW this lookup only considers developer metadata associated on rows. If the field is left unspecified, all location types are considered. This field cannot be specified as SPREADSHEET when the locationMatchingStrategy is specified as INTERSECTING or when the metadataLocation is specified as a non-spreadsheet location: spreadsheet metadata cannot intersect any other developer metadata location. This field also must be left unspecified when the locationMatchingStrategy is specified as EXACT.',
    }),
  ),
  metadataId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_id.',
    }),
  ),
  metadataKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_key.',
    }),
  ),
  metadataLocation: Schema.optionalKey(
    DeveloperMetadataLocationSchema.annotate({
      description:
        'Limits the selected developer metadata to those entries associated with the specified location. This field either matches exact locations or all intersecting locations according the specified locationMatchingStrategy.',
    }),
  ),
  metadataValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_value.',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT']).annotate({
      description:
        'Limits the selected developer metadata to that which has a matching DeveloperMetadata.visibility. If left unspecified, all developer metadata visibile to the requesting project is considered.',
    }),
  ),
}).annotate({
  description:
    'Selects DeveloperMetadata that matches all of the specified fields. For example, if only a metadata ID is specified this considers the DeveloperMetadata with that particular unique ID. If a metadata key is specified, this considers all developer metadata with that key. If a key, visibility, and location type are all specified, this considers all developer metadata with that key and visibility that are associated with a location of that type. In general, this selects all DeveloperMetadata that matches the intersection of all the specified fields; any field or combination of fields may be specified.',
})

export type DeveloperMetadataLookup = Schema.Schema.Type<typeof DeveloperMetadataLookupSchema>

export const DataFilterSchema = Schema.Struct({
  a1Range: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selects data that matches the specified A1 range.' }),
  ),
  developerMetadataLookup: Schema.optionalKey(
    DeveloperMetadataLookupSchema.annotate({
      description:
        'Selects data associated with the developer metadata matching the criteria described by this DeveloperMetadataLookup.',
    }),
  ),
  gridRange: Schema.optionalKey(
    GridRangeSchema.annotate({
      description: 'Selects data that matches the range described by the GridRange.',
    }),
  ),
}).annotate({
  description: 'Filter that describes what data should be selected or returned from a request.',
})

export type DataFilter = Schema.Schema.Type<typeof DataFilterSchema>

export const BatchClearValuesByDataFilterRequestSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description: 'The DataFilters used to determine which ranges to clear.',
    }),
  ),
}).annotate({
  description:
    'The request for clearing more than one range selected by a DataFilter in a spreadsheet.',
})

export type BatchClearValuesByDataFilterRequest = Schema.Schema.Type<
  typeof BatchClearValuesByDataFilterRequestSchema
>

export const BatchClearValuesByDataFilterResponseSchema = Schema.Struct({
  clearedRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The ranges that were cleared, in [A1 notation](/sheets/api/guides/concepts#cell). If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
}).annotate({
  description:
    'The response when clearing a range of values selected with DataFilters in a spreadsheet.',
})

export type BatchClearValuesByDataFilterResponse = Schema.Schema.Type<
  typeof BatchClearValuesByDataFilterResponseSchema
>

export const BatchClearValuesRequestSchema = Schema.Struct({
  ranges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
    }),
  ),
}).annotate({
  description: 'The request for clearing more than one range of values in a spreadsheet.',
})

export type BatchClearValuesRequest = Schema.Schema.Type<typeof BatchClearValuesRequestSchema>

export const BatchClearValuesResponseSchema = Schema.Struct({
  clearedRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The ranges that were cleared, in A1 notation. If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
}).annotate({ description: 'The response when clearing a range of values in a spreadsheet.' })

export type BatchClearValuesResponse = Schema.Schema.Type<typeof BatchClearValuesResponseSchema>

export const BatchGetValuesByDataFilterRequestSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description:
        'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
    }),
  ),
  dateTimeRenderOption: Schema.optionalKey(
    Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
      description:
        'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
    }),
  ),
  majorDimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description:
        'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
    }),
  ),
  valueRenderOption: Schema.optionalKey(
    Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
      description:
        'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
    }),
  ),
}).annotate({
  description:
    'The request for retrieving a range of values in a spreadsheet selected by a set of DataFilters.',
})

export type BatchGetValuesByDataFilterRequest = Schema.Schema.Type<
  typeof BatchGetValuesByDataFilterRequestSchema
>

export const MatchedValueRangeSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description: 'The DataFilters from the request that matched the range of values.',
    }),
  ),
  valueRange: Schema.optionalKey(
    ValueRangeSchema.annotate({ description: 'The values matched by the DataFilter.' }),
  ),
}).annotate({ description: 'A value range that was matched by one or more data filers.' })

export type MatchedValueRange = Schema.Schema.Type<typeof MatchedValueRangeSchema>

export const BatchGetValuesByDataFilterResponseSchema = Schema.Struct({
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the spreadsheet the data was retrieved from.',
    }),
  ),
  valueRanges: Schema.optionalKey(
    Schema.Array(MatchedValueRangeSchema).annotate({
      description: 'The requested values with the list of data filters that matched them.',
    }),
  ),
}).annotate({
  description:
    'The response when retrieving more than one range of values in a spreadsheet selected by DataFilters.',
})

export type BatchGetValuesByDataFilterResponse = Schema.Schema.Type<
  typeof BatchGetValuesByDataFilterResponseSchema
>

export const BatchGetValuesResponseSchema = Schema.Struct({
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the spreadsheet the data was retrieved from.',
    }),
  ),
  valueRanges: Schema.optionalKey(
    Schema.Array(ValueRangeSchema).annotate({
      description:
        'The requested values. The order of the ValueRanges is the same as the order of the requested ranges.',
    }),
  ),
}).annotate({
  description: 'The response when retrieving more than one range of values in a spreadsheet.',
})

export type BatchGetValuesResponse = Schema.Schema.Type<typeof BatchGetValuesResponseSchema>

export const ClearBasicFilterRequestSchema = Schema.Struct({
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet ID on which the basic filter should be cleared.',
    }),
  ),
}).annotate({ description: 'Clears the basic filter, if any exists on the sheet.' })

export type ClearBasicFilterRequest = Schema.Schema.Type<typeof ClearBasicFilterRequestSchema>

export const CopyPasteRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        "The location to paste to. If the range covers a span that's a multiple of the source's height or width, then the data will be repeated to fill in the destination range. If the range is smaller than the source range, the entire source data will still be copied (beyond the end of the destination range).",
    }),
  ),
  pasteOrientation: Schema.optionalKey(
    Schema.Literals(['NORMAL', 'TRANSPOSE']).annotate({
      description: 'How that data should be oriented when pasting.',
    }),
  ),
  pasteType: Schema.optionalKey(
    Schema.Literals([
      'PASTE_NORMAL',
      'PASTE_VALUES',
      'PASTE_FORMAT',
      'PASTE_NO_BORDERS',
      'PASTE_FORMULA',
      'PASTE_DATA_VALIDATION',
      'PASTE_CONDITIONAL_FORMATTING',
    ]).annotate({ description: 'What kind of data to paste.' }),
  ),
  source: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The source range to copy.' }),
  ),
}).annotate({ description: 'Copies data from the source to the destination.' })

export type CopyPasteRequest = Schema.Schema.Type<typeof CopyPasteRequestSchema>

export const DeveloperMetadataSchema = Schema.Struct({
  location: Schema.optionalKey(
    DeveloperMetadataLocationSchema.annotate({
      description: 'The location where the metadata is associated.',
    }),
  ),
  metadataId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The spreadsheet-scoped unique ID that identifies the metadata. IDs may be specified when metadata is created, otherwise one will be randomly generated and assigned. Must be positive.',
    }),
  ),
  metadataKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The metadata key. There may be multiple metadata in a spreadsheet with the same key. Developer metadata must always have a key specified.',
    }),
  ),
  metadataValue: Schema.optionalKey(
    Schema.String.annotate({ description: "Data associated with the metadata's key." }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT']).annotate({
      description:
        'The metadata visibility. Developer metadata must always have a visibility specified.',
    }),
  ),
}).annotate({
  description:
    'Developer metadata associated with a location or object in a spreadsheet. Developer metadata may be used to associate arbitrary data with various parts of a spreadsheet and will remain associated at those locations as they move around and the spreadsheet is edited. For example, if developer metadata is associated with row 5 and another row is then subsequently inserted above row 5, that original metadata will still be associated with the row it was first associated with (what is now row 6). If the associated object is deleted its metadata is deleted too.',
})

export type DeveloperMetadata = Schema.Schema.Type<typeof DeveloperMetadataSchema>

export const CreateDeveloperMetadataRequestSchema = Schema.Struct({
  developerMetadata: Schema.optionalKey(
    DeveloperMetadataSchema.annotate({ description: 'The developer metadata to create.' }),
  ),
}).annotate({ description: 'A request to create developer metadata.' })

export type CreateDeveloperMetadataRequest = Schema.Schema.Type<
  typeof CreateDeveloperMetadataRequestSchema
>

export const CutPasteRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description: 'The top-left coordinate where the data should be pasted.',
    }),
  ),
  pasteType: Schema.optionalKey(
    Schema.Literals([
      'PASTE_NORMAL',
      'PASTE_VALUES',
      'PASTE_FORMAT',
      'PASTE_NO_BORDERS',
      'PASTE_FORMULA',
      'PASTE_DATA_VALIDATION',
      'PASTE_CONDITIONAL_FORMATTING',
    ]).annotate({
      description:
        'What kind of data to paste. All the source data will be cut, regardless of what is pasted.',
    }),
  ),
  source: Schema.optionalKey(GridRangeSchema.annotate({ description: 'The source data to cut.' })),
}).annotate({ description: 'Moves data from the source to the destination.' })

export type CutPasteRequest = Schema.Schema.Type<typeof CutPasteRequestSchema>

export const DeleteBandingRequestSchema = Schema.Struct({
  bandedRangeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the banded range to delete.',
    }),
  ),
}).annotate({ description: 'Removes the banded range with the given ID from the spreadsheet.' })

export type DeleteBandingRequest = Schema.Schema.Type<typeof DeleteBandingRequestSchema>

export const DeleteConditionalFormatRuleRequestSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based index of the rule to be deleted.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet the rule is being deleted from.',
    }),
  ),
}).annotate({
  description:
    "Deletes a conditional format rule at the given index. All subsequent rules' indexes are decremented.",
})

export type DeleteConditionalFormatRuleRequest = Schema.Schema.Type<
  typeof DeleteConditionalFormatRuleRequestSchema
>

export const DeleteDataSourceRequestSchema = Schema.Struct({
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the data source to delete.' }),
  ),
}).annotate({
  description:
    'Deletes a data source. The request also deletes the associated data source sheet, and unlinks all associated data source objects.',
})

export type DeleteDataSourceRequest = Schema.Schema.Type<typeof DeleteDataSourceRequestSchema>

export const DeleteDeveloperMetadataRequestSchema = Schema.Struct({
  dataFilter: Schema.optionalKey(
    DataFilterSchema.annotate({
      description:
        'The data filter describing the criteria used to select which developer metadata entry to delete.',
    }),
  ),
}).annotate({ description: 'A request to delete developer metadata.' })

export type DeleteDeveloperMetadataRequest = Schema.Schema.Type<
  typeof DeleteDeveloperMetadataRequestSchema
>

export const DeleteDimensionRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The dimensions to delete from the sheet.' }),
  ),
}).annotate({ description: 'Deletes the dimensions from the sheet.' })

export type DeleteDimensionRequest = Schema.Schema.Type<typeof DeleteDimensionRequestSchema>

export const DeleteDimensionGroupRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The range of the group to be deleted.' }),
  ),
}).annotate({
  description:
    'Deletes a group over the specified range by decrementing the depth of the dimensions in the range. For example, assume the sheet has a depth-1 group over B:E and a depth-2 group over C:D. Deleting a group over D:E leaves the sheet with a depth-1 group over B:D and a depth-2 group over C:C.',
})

export type DeleteDimensionGroupRequest = Schema.Schema.Type<
  typeof DeleteDimensionGroupRequestSchema
>

export const DeleteDuplicatesRequestSchema = Schema.Struct({
  comparisonColumns: Schema.optionalKey(
    Schema.Array(DimensionRangeSchema).annotate({
      description:
        'The columns in the range to analyze for duplicate values. If no columns are selected then all columns are analyzed for duplicates.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range to remove duplicates rows from.' }),
  ),
}).annotate({
  description:
    "Removes rows within this range that contain values in the specified columns that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This request also removes duplicate rows hidden from view (for example, due to a filter). When removing duplicates, the first instance of each duplicate row scanning from the top downwards is kept in the resulting range. Content outside of the specified range isn't removed, and rows considered duplicates do not have to be adjacent to each other in the range.",
})

export type DeleteDuplicatesRequest = Schema.Schema.Type<typeof DeleteDuplicatesRequestSchema>

export const DeleteEmbeddedObjectRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the embedded object to delete.',
    }),
  ),
}).annotate({ description: 'Deletes the embedded object with the given ID.' })

export type DeleteEmbeddedObjectRequest = Schema.Schema.Type<
  typeof DeleteEmbeddedObjectRequestSchema
>

export const DeleteFilterViewRequestSchema = Schema.Struct({
  filterId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the filter to delete.',
    }),
  ),
}).annotate({ description: 'Deletes a particular filter view.' })

export type DeleteFilterViewRequest = Schema.Schema.Type<typeof DeleteFilterViewRequestSchema>

export const DeleteNamedRangeRequestSchema = Schema.Struct({
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the named range to delete.' }),
  ),
}).annotate({ description: 'Removes the named range with the given ID from the spreadsheet.' })

export type DeleteNamedRangeRequest = Schema.Schema.Type<typeof DeleteNamedRangeRequestSchema>

export const DeleteProtectedRangeRequestSchema = Schema.Struct({
  protectedRangeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the protected range to delete.',
    }),
  ),
}).annotate({ description: 'Deletes the protected range with the given ID.' })

export type DeleteProtectedRangeRequest = Schema.Schema.Type<
  typeof DeleteProtectedRangeRequestSchema
>

export const DeleteRangeRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range of cells to delete.' }),
  ),
  shiftDimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description:
        'The dimension from which deleted cells will be replaced with. If ROWS, existing cells will be shifted upward to replace the deleted cells. If COLUMNS, existing cells will be shifted left to replace the deleted cells.',
    }),
  ),
}).annotate({
  description: 'Deletes a range of cells, shifting other cells into the deleted area.',
})

export type DeleteRangeRequest = Schema.Schema.Type<typeof DeleteRangeRequestSchema>

export const DeleteSheetRequestSchema = Schema.Struct({
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the sheet to delete. If the sheet is of DATA_SOURCE type, the associated DataSource is also deleted.',
    }),
  ),
}).annotate({ description: 'Deletes the requested sheet.' })

export type DeleteSheetRequest = Schema.Schema.Type<typeof DeleteSheetRequestSchema>

export const DuplicateFilterViewRequestSchema = Schema.Struct({
  filterId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the filter being duplicated.',
    }),
  ),
}).annotate({ description: 'Duplicates a particular filter view.' })

export type DuplicateFilterViewRequest = Schema.Schema.Type<typeof DuplicateFilterViewRequestSchema>

export const DuplicateSheetRequestSchema = Schema.Struct({
  insertSheetIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based index where the new sheet should be inserted. The index of all sheets after this are incremented.',
    }),
  ),
  newSheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If set, the ID of the new sheet. If not set, an ID is chosen. If set, the ID must not conflict with any existing sheet ID. If set, it must be non-negative.',
    }),
  ),
  newSheetName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the new sheet. If empty, a new name is chosen for you.',
    }),
  ),
  sourceSheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The sheet to duplicate. If the source sheet is of DATA_SOURCE type, its backing DataSource is also duplicated and associated with the new copy of the sheet. No data execution is triggered, the grid data of this sheet is also copied over but only available after the batch request completes.',
    }),
  ),
}).annotate({ description: 'Duplicates the contents of a sheet.' })

export type DuplicateSheetRequest = Schema.Schema.Type<typeof DuplicateSheetRequestSchema>

export const FindReplaceRequestSchema = Schema.Struct({
  allSheets: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True to find/replace over all sheets.' }),
  ),
  find: Schema.optionalKey(Schema.String.annotate({ description: 'The value to search.' })),
  includeFormulas: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the search should include cells with formulas. False to skip cells with formulas.',
    }),
  ),
  matchCase: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the search is case sensitive.' }),
  ),
  matchEntireCell: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the find value should match the entire cell.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range to find/replace over.' }),
  ),
  replacement: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value to use as the replacement.' }),
  ),
  searchByRegex: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the find value is a regex. The regular expression and replacement should follow Java regex rules at https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html. The replacement string is allowed to refer to capturing groups. For example, if one cell has the contents `"Google Sheets"` and another has `"Google Docs"`, then searching for `"o.* (.*)"` with a replacement of `"$1 Rocks"` would change the contents of the cells to `"GSheets Rocks"` and `"GDocs Rocks"` respectively.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet to find/replace over.',
    }),
  ),
}).annotate({ description: 'Finds and replaces data in cells over a range, sheet, or all sheets.' })

export type FindReplaceRequest = Schema.Schema.Type<typeof FindReplaceRequestSchema>

export const InsertDimensionRequestSchema = Schema.Struct({
  inheritFromBefore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether dimension properties should be extended from the dimensions before or after the newly inserted dimensions. True to inherit from the dimensions before (in which case the start index must be greater than 0), and false to inherit from the dimensions after. For example, if row index 0 has red background and row index 1 has a green background, then inserting 2 rows at index 1 can inherit either the green or red background. If `inheritFromBefore` is true, the two new rows will be red (because the row before the insertion point was red), whereas if `inheritFromBefore` is false, the two new rows will be green (because the row after the insertion point was green).',
    }),
  ),
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({
      description: 'The dimensions to insert. Both the start and end indexes must be bounded.',
    }),
  ),
}).annotate({ description: 'Inserts rows or columns in a sheet at a particular index.' })

export type InsertDimensionRequest = Schema.Schema.Type<typeof InsertDimensionRequestSchema>

export const InsertRangeRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range to insert new cells into.' }),
  ),
  shiftDimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description:
        'The dimension which will be shifted when inserting cells. If ROWS, existing cells will be shifted down. If COLUMNS, existing cells will be shifted right.',
    }),
  ),
}).annotate({
  description: 'Inserts cells into a range, shifting the existing cells over or down.',
})

export type InsertRangeRequest = Schema.Schema.Type<typeof InsertRangeRequestSchema>

export const MergeCellsRequestSchema = Schema.Struct({
  mergeType: Schema.optionalKey(
    Schema.Literals(['MERGE_ALL', 'MERGE_COLUMNS', 'MERGE_ROWS']).annotate({
      description: 'How the cells should be merged.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range of cells to merge.' }),
  ),
}).annotate({ description: 'Merges all cells in the range.' })

export type MergeCellsRequest = Schema.Schema.Type<typeof MergeCellsRequestSchema>

export const MoveDimensionRequestSchema = Schema.Struct({
  destinationIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based start index of where to move the source data to, based on the coordinates *before* the source data is removed from the grid. Existing data will be shifted down or right (depending on the dimension) to make room for the moved dimensions. The source dimensions are removed from the grid, so the the data may end up in a different index than specified. For example, given `A1..A5` of `0, 1, 2, 3, 4` and wanting to move `"1"` and `"2"` to between `"3"` and `"4"`, the source would be `ROWS [1..3)`,and the destination index would be `"4"` (the zero-based index of row 5). The end result would be `A1..A5` of `0, 3, 1, 2, 4`.',
    }),
  ),
  source: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The source dimensions to move.' }),
  ),
}).annotate({ description: 'Moves one or more rows or columns.' })

export type MoveDimensionRequest = Schema.Schema.Type<typeof MoveDimensionRequestSchema>

export const PasteDataRequestSchema = Schema.Struct({
  coordinate: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description: 'The coordinate at which the data should start being inserted.',
    }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'The data to insert.' })),
  delimiter: Schema.optionalKey(
    Schema.String.annotate({ description: 'The delimiter in the data.' }),
  ),
  html: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if the data is HTML.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'PASTE_NORMAL',
      'PASTE_VALUES',
      'PASTE_FORMAT',
      'PASTE_NO_BORDERS',
      'PASTE_FORMULA',
      'PASTE_DATA_VALIDATION',
      'PASTE_CONDITIONAL_FORMATTING',
    ]).annotate({ description: 'How the data should be pasted.' }),
  ),
}).annotate({
  description: 'Inserts data into the spreadsheet starting at the specified coordinate.',
})

export type PasteDataRequest = Schema.Schema.Type<typeof PasteDataRequestSchema>

export const RandomizeRangeRequestSchema = Schema.Struct({
  range: Schema.optionalKey(GridRangeSchema.annotate({ description: 'The range to randomize.' })),
}).annotate({ description: 'Randomizes the order of the rows in a range.' })

export type RandomizeRangeRequest = Schema.Schema.Type<typeof RandomizeRangeRequestSchema>

export const DataSourceObjectReferenceSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'References to a data source chart.',
    }),
  ),
  dataSourceFormulaCell: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description: 'References to a cell containing DataSourceFormula.',
    }),
  ),
  dataSourcePivotTableAnchorCell: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description: 'References to a data source PivotTable anchored at the cell.',
    }),
  ),
  dataSourceTableAnchorCell: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description: 'References to a DataSourceTable anchored at the cell.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'References to a DATA_SOURCE sheet.' }),
  ),
}).annotate({ description: 'Reference to a data source object.' })

export type DataSourceObjectReference = Schema.Schema.Type<typeof DataSourceObjectReferenceSchema>

export const DataSourceObjectReferencesSchema = Schema.Struct({
  references: Schema.optionalKey(
    Schema.Array(DataSourceObjectReferenceSchema).annotate({ description: 'The references.' }),
  ),
}).annotate({ description: 'A list of references to data source objects.' })

export type DataSourceObjectReferences = Schema.Schema.Type<typeof DataSourceObjectReferencesSchema>

export const RefreshDataSourceRequestSchema = Schema.Struct({
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference to a DataSource. If specified, refreshes all associated data source objects for the data source.',
    }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Refreshes the data source objects regardless of the current state. If not set and a referenced data source object was in error state, the refresh will fail immediately.',
    }),
  ),
  isAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Refreshes all existing data source objects in the spreadsheet.',
    }),
  ),
  references: Schema.optionalKey(
    DataSourceObjectReferencesSchema.annotate({
      description: 'References to data source objects to refresh.',
    }),
  ),
}).annotate({
  description:
    'Refreshes one or multiple data source objects in the spreadsheet by the specified references. The request requires an additional `bigquery.readonly` OAuth scope. If there are multiple refresh requests referencing the same data source objects in one batch, only the last refresh request is processed, and all those requests will have the same response accordingly.',
})

export type RefreshDataSourceRequest = Schema.Schema.Type<typeof RefreshDataSourceRequestSchema>

export const RepeatCellRequestSchema = Schema.Struct({
  cell: Schema.optionalKey(CellDataSchema.annotate({ description: 'The data to write.' })),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `cell` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range to repeat the cell in.' }),
  ),
}).annotate({
  description:
    "Updates all cells in the range to the values in the given Cell object. Only the fields listed in the fields field are updated; others are unchanged. If writing a cell with a formula, the formula's ranges will automatically increment for each field in the range. For example, if writing a cell with formula `=A1` into range B2:C4, B2 would be `=A1`, B3 would be `=A2`, B4 would be `=A3`, C2 would be `=B1`, C3 would be `=B2`, C4 would be `=B3`. To keep the formula's ranges static, use the `$` indicator. For example, use the formula `=$A$1` to prevent both the row and the column from incrementing.",
})

export type RepeatCellRequest = Schema.Schema.Type<typeof RepeatCellRequestSchema>

export const SetBasicFilterRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(BasicFilterSchema.annotate({ description: 'The filter to set.' })),
}).annotate({ description: 'Sets the basic filter associated with a sheet.' })

export type SetBasicFilterRequest = Schema.Schema.Type<typeof SetBasicFilterRequestSchema>

export const SetDataValidationRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description: 'The range the data validation rule should apply to.',
    }),
  ),
  rule: Schema.optionalKey(
    DataValidationRuleSchema.annotate({
      description:
        'The data validation rule to set on each cell in the range, or empty to clear the data validation in the range.',
    }),
  ),
}).annotate({
  description:
    'Sets a data validation rule to every cell in the range. To clear validation in a range, call this with no rule specified.',
})

export type SetDataValidationRequest = Schema.Schema.Type<typeof SetDataValidationRequestSchema>

export const SortRangeRequestSchema = Schema.Struct({
  range: Schema.optionalKey(GridRangeSchema.annotate({ description: 'The range to sort.' })),
  sortSpecs: Schema.optionalKey(
    Schema.Array(SortSpecSchema).annotate({
      description:
        'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    }),
  ),
}).annotate({ description: 'Sorts data in rows based on a sort order per column.' })

export type SortRangeRequest = Schema.Schema.Type<typeof SortRangeRequestSchema>

export const TextToColumnsRequestSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The delimiter to use. Used only if delimiterType is CUSTOM.',
    }),
  ),
  delimiterType: Schema.optionalKey(
    Schema.Literals([
      'DELIMITER_TYPE_UNSPECIFIED',
      'COMMA',
      'SEMICOLON',
      'PERIOD',
      'SPACE',
      'CUSTOM',
      'AUTODETECT',
    ]).annotate({ description: 'The delimiter type to use.' }),
  ),
  source: Schema.optionalKey(
    GridRangeSchema.annotate({
      description: 'The source data range. This must span exactly one column.',
    }),
  ),
}).annotate({
  description: 'Splits a column of text into multiple columns, based on a delimiter in each cell.',
})

export type TextToColumnsRequest = Schema.Schema.Type<typeof TextToColumnsRequestSchema>

export const TrimWhitespaceRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range whose cells to trim.' }),
  ),
}).annotate({
  description:
    "Trims the whitespace (such as spaces, tabs, or new lines) in every cell in the specified range. This request removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. If the resulting trimmed text starts with a '+' or '=' character, the text remains as a string value and isn't interpreted as a formula.",
})

export type TrimWhitespaceRequest = Schema.Schema.Type<typeof TrimWhitespaceRequestSchema>

export const UnmergeCellsRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        'The range within which all cells should be unmerged. If the range spans multiple merges, all will be unmerged. The range must not partially span any merge.',
    }),
  ),
}).annotate({ description: 'Unmerges cells in the given range.' })

export type UnmergeCellsRequest = Schema.Schema.Type<typeof UnmergeCellsRequestSchema>

export const UpdateBandingRequestSchema = Schema.Struct({
  bandedRange: Schema.optionalKey(
    BandedRangeSchema.annotate({
      description: 'The banded range to update with the new properties.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `bandedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
}).annotate({ description: 'Updates properties of the supplied banded range.' })

export type UpdateBandingRequest = Schema.Schema.Type<typeof UpdateBandingRequestSchema>

export const UpdateBordersRequestSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The border to put at the bottom of the range.' }),
  ),
  innerHorizontal: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The horizontal border to put within the range.' }),
  ),
  innerVertical: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The vertical border to put within the range.' }),
  ),
  left: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The border to put at the left of the range.' }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({ description: 'The range whose borders should be updated.' }),
  ),
  right: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The border to put at the right of the range.' }),
  ),
  top: Schema.optionalKey(
    BorderSchema.annotate({ description: 'The border to put at the top of the range.' }),
  ),
}).annotate({
  description:
    'Updates the borders of a range. If a field is not set in the request, that means the border remains as-is. For example, with two subsequent UpdateBordersRequest: 1. range: A1:A5 `{ top: RED, bottom: WHITE }` 2. range: A1:A5 `{ left: BLUE }` That would result in A1:A5 having a borders of `{ top: RED, bottom: WHITE, left: BLUE }`. If you want to clear a border, explicitly set the style to NONE.',
})

export type UpdateBordersRequest = Schema.Schema.Type<typeof UpdateBordersRequestSchema>

export const UpdateCellsRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  range: Schema.optionalKey(
    GridRangeSchema.annotate({
      description:
        'The range to write data to. If the data in rows does not cover the entire requested range, the fields matching those set in fields will be cleared.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowDataSchema).annotate({ description: 'The data to write.' }),
  ),
  start: Schema.optionalKey(
    GridCoordinateSchema.annotate({
      description:
        'The coordinate to start writing data at. Any number of rows and columns (including a different number of columns per row) may be written.',
    }),
  ),
}).annotate({ description: 'Updates all cells in a range with new data.' })

export type UpdateCellsRequest = Schema.Schema.Type<typeof UpdateCellsRequestSchema>

export const UpdateChartSpecRequestSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the chart to update.',
    }),
  ),
  spec: Schema.optionalKey(
    ChartSpecSchema.annotate({ description: 'The specification to apply to the chart.' }),
  ),
}).annotate({
  description:
    "Updates a chart's specifications. (This does not move or resize a chart. To move or resize a chart, use UpdateEmbeddedObjectPositionRequest.)",
})

export type UpdateChartSpecRequest = Schema.Schema.Type<typeof UpdateChartSpecRequestSchema>

export const UpdateConditionalFormatRuleRequestSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based index of the rule that should be replaced or moved.',
    }),
  ),
  newIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based new index the rule should end up at.',
    }),
  ),
  rule: Schema.optionalKey(
    ConditionalFormatRuleSchema.annotate({
      description: 'The rule that should replace the rule at the given index.',
    }),
  ),
  sheetId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sheet of the rule to move. Required if new_index is set, unused otherwise.',
    }),
  ),
}).annotate({
  description:
    'Updates a conditional format rule at the given index, or moves a conditional format rule to another index.',
})

export type UpdateConditionalFormatRuleRequest = Schema.Schema.Type<
  typeof UpdateConditionalFormatRuleRequestSchema
>

export const UpdateDataSourceRequestSchema = Schema.Struct({
  dataSource: Schema.optionalKey(
    DataSourceSchema.annotate({ description: 'The data source to update.' }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `dataSource` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
}).annotate({
  description:
    'Updates a data source. After the data source is updated successfully, an execution is triggered to refresh the associated DATA_SOURCE sheet to read data from the updated data source. The request requires an additional `bigquery.readonly` OAuth scope.',
})

export type UpdateDataSourceRequest = Schema.Schema.Type<typeof UpdateDataSourceRequestSchema>

export const UpdateDeveloperMetadataRequestSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description: 'The filters matching the developer metadata entries to update.',
    }),
  ),
  developerMetadata: Schema.optionalKey(
    DeveloperMetadataSchema.annotate({
      description: 'The value that all metadata matched by the data filters will be updated to.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `developerMetadata` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
}).annotate({
  description:
    'A request to update properties of developer metadata. Updates the properties of the developer metadata selected by the filters to the values provided in the DeveloperMetadata resource. Callers must specify the properties they wish to update in the fields parameter, as well as specify at least one DataFilter matching the metadata they wish to update.',
})

export type UpdateDeveloperMetadataRequest = Schema.Schema.Type<
  typeof UpdateDeveloperMetadataRequestSchema
>

export const UpdateDimensionGroupRequestSchema = Schema.Struct({
  dimensionGroup: Schema.optionalKey(
    DimensionGroupSchema.annotate({
      description:
        'The group whose state should be updated. The range and depth of the group should specify a valid group on the sheet, and all other fields updated.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `dimensionGroup` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
}).annotate({ description: 'Updates the state of the specified group.' })

export type UpdateDimensionGroupRequest = Schema.Schema.Type<
  typeof UpdateDimensionGroupRequestSchema
>

export const DimensionPropertiesSchema = Schema.Struct({
  dataSourceColumnReference: Schema.optionalKey(
    DataSourceColumnReferenceSchema.annotate({
      description: 'Output only. If set, this is a column in a data source sheet.',
      readOnly: true,
    }),
  ),
  developerMetadata: Schema.optionalKey(
    Schema.Array(DeveloperMetadataSchema).annotate({
      description: 'The developer metadata associated with a single row or column.',
    }),
  ),
  hiddenByFilter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this dimension is being filtered. This field is read-only.',
    }),
  ),
  hiddenByUser: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this dimension is explicitly hidden.' }),
  ),
  pixelSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height (if a row) or width (if a column) of the dimension in pixels.',
    }),
  ),
}).annotate({ description: 'Properties about a dimension.' })

export type DimensionProperties = Schema.Schema.Type<typeof DimensionPropertiesSchema>

export const UpdateDimensionPropertiesRequestSchema = Schema.Struct({
  dataSourceSheetRange: Schema.optionalKey(
    DataSourceSheetDimensionRangeSchema.annotate({
      description: 'The columns on a data source sheet to update.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  properties: Schema.optionalKey(
    DimensionPropertiesSchema.annotate({ description: 'Properties to update.' }),
  ),
  range: Schema.optionalKey(
    DimensionRangeSchema.annotate({ description: 'The rows or columns to update.' }),
  ),
}).annotate({ description: 'Updates properties of dimensions within the specified range.' })

export type UpdateDimensionPropertiesRequest = Schema.Schema.Type<
  typeof UpdateDimensionPropertiesRequestSchema
>

export const UpdateEmbeddedObjectBorderRequestSchema = Schema.Struct({
  border: Schema.optionalKey(
    EmbeddedObjectBorderSchema.annotate({
      description: 'The border that applies to the embedded object.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `border` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the embedded object to update.',
    }),
  ),
}).annotate({ description: "Updates an embedded object's border property." })

export type UpdateEmbeddedObjectBorderRequest = Schema.Schema.Type<
  typeof UpdateEmbeddedObjectBorderRequestSchema
>

export const UpdateEmbeddedObjectPositionRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields of OverlayPosition that should be updated when setting a new position. Used only if newPosition.overlayPosition is set, in which case at least one field must be specified. The root `newPosition.overlayPosition` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  newPosition: Schema.optionalKey(
    EmbeddedObjectPositionSchema.annotate({
      description:
        'An explicit position to move the embedded object to. If newPosition.sheetId is set, a new sheet with that ID will be created. If newPosition.newSheet is set to true, a new sheet will be created with an ID that will be chosen for you.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the object to moved.',
    }),
  ),
}).annotate({
  description:
    "Update an embedded object's position (such as a moving or resizing a chart or image).",
})

export type UpdateEmbeddedObjectPositionRequest = Schema.Schema.Type<
  typeof UpdateEmbeddedObjectPositionRequestSchema
>

export const UpdateFilterViewRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `filter` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  filter: Schema.optionalKey(
    FilterViewSchema.annotate({ description: 'The new properties of the filter view.' }),
  ),
}).annotate({ description: 'Updates properties of the filter view.' })

export type UpdateFilterViewRequest = Schema.Schema.Type<typeof UpdateFilterViewRequestSchema>

export const UpdateNamedRangeRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `namedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  namedRange: Schema.optionalKey(
    NamedRangeSchema.annotate({
      description: 'The named range to update with the new properties.',
    }),
  ),
}).annotate({
  description: 'Updates properties of the named range with the specified namedRangeId.',
})

export type UpdateNamedRangeRequest = Schema.Schema.Type<typeof UpdateNamedRangeRequestSchema>

export const UpdateProtectedRangeRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `protectedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  protectedRange: Schema.optionalKey(
    ProtectedRangeSchema.annotate({
      description: 'The protected range to update with the new properties.',
    }),
  ),
}).annotate({
  description: 'Updates an existing protected range with the specified protectedRangeId.',
})

export type UpdateProtectedRangeRequest = Schema.Schema.Type<
  typeof UpdateProtectedRangeRequestSchema
>

export const UpdateSheetPropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  properties: Schema.optionalKey(
    SheetPropertiesSchema.annotate({ description: 'The properties to update.' }),
  ),
}).annotate({ description: 'Updates properties of the sheet with the specified sheetId.' })

export type UpdateSheetPropertiesRequest = Schema.Schema.Type<
  typeof UpdateSheetPropertiesRequestSchema
>

export const UpdateSlicerSpecRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `SlicerSpec` is implied and should not be specified. A single "*"` can be used as short-hand for listing every field.',
    }),
  ),
  slicerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the slicer to update.',
    }),
  ),
  spec: Schema.optionalKey(
    SlicerSpecSchema.annotate({ description: 'The specification to apply to the slicer.' }),
  ),
}).annotate({
  description:
    "Updates a slicer's specifications. (This does not move or resize a slicer. To move or resize a slicer use UpdateEmbeddedObjectPositionRequest.",
})

export type UpdateSlicerSpecRequest = Schema.Schema.Type<typeof UpdateSlicerSpecRequestSchema>

export const IterativeCalculationSettingsSchema = Schema.Struct({
  convergenceThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'When iterative calculation is enabled and successive results differ by less than this threshold value, the calculation rounds stop.',
    }),
  ),
  maxIterations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'When iterative calculation is enabled, the maximum number of calculation rounds to perform.',
    }),
  ),
}).annotate({
  description:
    'Settings to control how circular dependencies are resolved with iterative calculation.',
})

export type IterativeCalculationSettings = Schema.Schema.Type<
  typeof IterativeCalculationSettingsSchema
>

export const ThemeColorPairSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorStyleSchema.annotate({
      description: 'The concrete color corresponding to the theme color type.',
    }),
  ),
  colorType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the spreadsheet theme color.' }),
  ),
}).annotate({
  description: 'A pair mapping a spreadsheet theme color type to the concrete color it represents.',
})

export type ThemeColorPair = Schema.Schema.Type<typeof ThemeColorPairSchema>

export const SpreadsheetThemeSchema = Schema.Struct({
  primaryFontFamily: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the primary font family.' }),
  ),
  themeColors: Schema.optionalKey(
    Schema.Array(ThemeColorPairSchema).annotate({
      description:
        'The spreadsheet theme color pairs. To update you must provide all theme color pairs.',
    }),
  ),
}).annotate({ description: 'Represents spreadsheet theme' })

export type SpreadsheetTheme = Schema.Schema.Type<typeof SpreadsheetThemeSchema>

export const SpreadsheetPropertiesSchema = Schema.Struct({
  autoRecalc: Schema.optionalKey(
    Schema.Literals(['RECALCULATION_INTERVAL_UNSPECIFIED', 'ON_CHANGE', 'MINUTE', 'HOUR']).annotate(
      { description: 'The amount of time to wait before volatile functions are recalculated.' },
    ),
  ),
  defaultFormat: Schema.optionalKey(
    CellFormatSchema.annotate({
      description:
        "The default format of all cells in the spreadsheet. CellData.effectiveFormat will not be set if the cell's format is equal to this default format. This field is read-only.",
    }),
  ),
  iterativeCalculationSettings: Schema.optionalKey(
    IterativeCalculationSettingsSchema.annotate({
      description:
        'Determines whether and how circular references are resolved with iterative calculation. Absence of this field means that circular references result in calculation errors.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The locale of the spreadsheet in one of the following formats: * an ISO 639-1 language code such as `en` * an ISO 639-2 language code such as `fil`, if no 639-1 code exists * a combination of the ISO language code and country code, such as `en_US` Note: when updating this field, not all locales/languages are supported.',
    }),
  ),
  spreadsheetTheme: Schema.optionalKey(
    SpreadsheetThemeSchema.annotate({ description: 'Theme applied to the spreadsheet.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time zone of the spreadsheet, in CLDR format such as `America/New_York`. If the time zone isn't recognized, this may be a custom time zone such as `GMT-07:00`.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the spreadsheet.' }),
  ),
}).annotate({ description: 'Properties of a spreadsheet.' })

export type SpreadsheetProperties = Schema.Schema.Type<typeof SpreadsheetPropertiesSchema>

export const UpdateSpreadsheetPropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root \'properties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
    }),
  ),
  properties: Schema.optionalKey(
    SpreadsheetPropertiesSchema.annotate({ description: 'The properties to update.' }),
  ),
}).annotate({ description: 'Updates properties of a spreadsheet.' })

export type UpdateSpreadsheetPropertiesRequest = Schema.Schema.Type<
  typeof UpdateSpreadsheetPropertiesRequestSchema
>

export const RequestSchema = Schema.Struct({
  addBanding: Schema.optionalKey(
    AddBandingRequestSchema.annotate({ description: 'Adds a new banded range' }),
  ),
  addChart: Schema.optionalKey(AddChartRequestSchema.annotate({ description: 'Adds a chart.' })),
  addConditionalFormatRule: Schema.optionalKey(
    AddConditionalFormatRuleRequestSchema.annotate({
      description: 'Adds a new conditional format rule.',
    }),
  ),
  addDataSource: Schema.optionalKey(
    AddDataSourceRequestSchema.annotate({ description: 'Adds a data source.' }),
  ),
  addDimensionGroup: Schema.optionalKey(
    AddDimensionGroupRequestSchema.annotate({
      description: 'Creates a group over the specified range.',
    }),
  ),
  addFilterView: Schema.optionalKey(
    AddFilterViewRequestSchema.annotate({ description: 'Adds a filter view.' }),
  ),
  addNamedRange: Schema.optionalKey(
    AddNamedRangeRequestSchema.annotate({ description: 'Adds a named range.' }),
  ),
  addProtectedRange: Schema.optionalKey(
    AddProtectedRangeRequestSchema.annotate({ description: 'Adds a protected range.' }),
  ),
  addSheet: Schema.optionalKey(AddSheetRequestSchema.annotate({ description: 'Adds a sheet.' })),
  addSlicer: Schema.optionalKey(AddSlicerRequestSchema.annotate({ description: 'Adds a slicer.' })),
  appendCells: Schema.optionalKey(
    AppendCellsRequestSchema.annotate({
      description: 'Appends cells after the last row with data in a sheet.',
    }),
  ),
  appendDimension: Schema.optionalKey(
    AppendDimensionRequestSchema.annotate({
      description: 'Appends dimensions to the end of a sheet.',
    }),
  ),
  autoFill: Schema.optionalKey(
    AutoFillRequestSchema.annotate({
      description: 'Automatically fills in more data based on existing data.',
    }),
  ),
  autoResizeDimensions: Schema.optionalKey(
    AutoResizeDimensionsRequestSchema.annotate({
      description:
        'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
    }),
  ),
  clearBasicFilter: Schema.optionalKey(
    ClearBasicFilterRequestSchema.annotate({ description: 'Clears the basic filter on a sheet.' }),
  ),
  copyPaste: Schema.optionalKey(
    CopyPasteRequestSchema.annotate({
      description: 'Copies data from one area and pastes it to another.',
    }),
  ),
  createDeveloperMetadata: Schema.optionalKey(
    CreateDeveloperMetadataRequestSchema.annotate({
      description: 'Creates new developer metadata',
    }),
  ),
  cutPaste: Schema.optionalKey(
    CutPasteRequestSchema.annotate({
      description: 'Cuts data from one area and pastes it to another.',
    }),
  ),
  deleteBanding: Schema.optionalKey(
    DeleteBandingRequestSchema.annotate({ description: 'Removes a banded range' }),
  ),
  deleteConditionalFormatRule: Schema.optionalKey(
    DeleteConditionalFormatRuleRequestSchema.annotate({
      description: 'Deletes an existing conditional format rule.',
    }),
  ),
  deleteDataSource: Schema.optionalKey(
    DeleteDataSourceRequestSchema.annotate({ description: 'Deletes a data source.' }),
  ),
  deleteDeveloperMetadata: Schema.optionalKey(
    DeleteDeveloperMetadataRequestSchema.annotate({ description: 'Deletes developer metadata' }),
  ),
  deleteDimension: Schema.optionalKey(
    DeleteDimensionRequestSchema.annotate({ description: 'Deletes rows or columns in a sheet.' }),
  ),
  deleteDimensionGroup: Schema.optionalKey(
    DeleteDimensionGroupRequestSchema.annotate({
      description: 'Deletes a group over the specified range.',
    }),
  ),
  deleteDuplicates: Schema.optionalKey(
    DeleteDuplicatesRequestSchema.annotate({
      description: 'Removes rows containing duplicate values in specified columns of a cell range.',
    }),
  ),
  deleteEmbeddedObject: Schema.optionalKey(
    DeleteEmbeddedObjectRequestSchema.annotate({
      description: 'Deletes an embedded object (e.g, chart, image) in a sheet.',
    }),
  ),
  deleteFilterView: Schema.optionalKey(
    DeleteFilterViewRequestSchema.annotate({ description: 'Deletes a filter view from a sheet.' }),
  ),
  deleteNamedRange: Schema.optionalKey(
    DeleteNamedRangeRequestSchema.annotate({ description: 'Deletes a named range.' }),
  ),
  deleteProtectedRange: Schema.optionalKey(
    DeleteProtectedRangeRequestSchema.annotate({ description: 'Deletes a protected range.' }),
  ),
  deleteRange: Schema.optionalKey(
    DeleteRangeRequestSchema.annotate({
      description: 'Deletes a range of cells from a sheet, shifting the remaining cells.',
    }),
  ),
  deleteSheet: Schema.optionalKey(
    DeleteSheetRequestSchema.annotate({ description: 'Deletes a sheet.' }),
  ),
  duplicateFilterView: Schema.optionalKey(
    DuplicateFilterViewRequestSchema.annotate({ description: 'Duplicates a filter view.' }),
  ),
  duplicateSheet: Schema.optionalKey(
    DuplicateSheetRequestSchema.annotate({ description: 'Duplicates a sheet.' }),
  ),
  findReplace: Schema.optionalKey(
    FindReplaceRequestSchema.annotate({
      description: 'Finds and replaces occurrences of some text with other text.',
    }),
  ),
  insertDimension: Schema.optionalKey(
    InsertDimensionRequestSchema.annotate({
      description: 'Inserts new rows or columns in a sheet.',
    }),
  ),
  insertRange: Schema.optionalKey(
    InsertRangeRequestSchema.annotate({
      description: 'Inserts new cells in a sheet, shifting the existing cells.',
    }),
  ),
  mergeCells: Schema.optionalKey(
    MergeCellsRequestSchema.annotate({ description: 'Merges cells together.' }),
  ),
  moveDimension: Schema.optionalKey(
    MoveDimensionRequestSchema.annotate({
      description: 'Moves rows or columns to another location in a sheet.',
    }),
  ),
  pasteData: Schema.optionalKey(
    PasteDataRequestSchema.annotate({
      description: 'Pastes data (HTML or delimited) into a sheet.',
    }),
  ),
  randomizeRange: Schema.optionalKey(
    RandomizeRangeRequestSchema.annotate({
      description: 'Randomizes the order of the rows in a range.',
    }),
  ),
  refreshDataSource: Schema.optionalKey(
    RefreshDataSourceRequestSchema.annotate({
      description: 'Refreshes one or multiple data sources and associated dbobjects.',
    }),
  ),
  repeatCell: Schema.optionalKey(
    RepeatCellRequestSchema.annotate({ description: 'Repeats a single cell across a range.' }),
  ),
  setBasicFilter: Schema.optionalKey(
    SetBasicFilterRequestSchema.annotate({ description: 'Sets the basic filter on a sheet.' }),
  ),
  setDataValidation: Schema.optionalKey(
    SetDataValidationRequestSchema.annotate({
      description: 'Sets data validation for one or more cells.',
    }),
  ),
  sortRange: Schema.optionalKey(
    SortRangeRequestSchema.annotate({ description: 'Sorts data in a range.' }),
  ),
  textToColumns: Schema.optionalKey(
    TextToColumnsRequestSchema.annotate({
      description: 'Converts a column of text into many columns of text.',
    }),
  ),
  trimWhitespace: Schema.optionalKey(
    TrimWhitespaceRequestSchema.annotate({
      description: 'Trims cells of whitespace (such as spaces, tabs, or new lines).',
    }),
  ),
  unmergeCells: Schema.optionalKey(
    UnmergeCellsRequestSchema.annotate({ description: 'Unmerges merged cells.' }),
  ),
  updateBanding: Schema.optionalKey(
    UpdateBandingRequestSchema.annotate({ description: 'Updates a banded range' }),
  ),
  updateBorders: Schema.optionalKey(
    UpdateBordersRequestSchema.annotate({
      description: 'Updates the borders in a range of cells.',
    }),
  ),
  updateCells: Schema.optionalKey(
    UpdateCellsRequestSchema.annotate({ description: 'Updates many cells at once.' }),
  ),
  updateChartSpec: Schema.optionalKey(
    UpdateChartSpecRequestSchema.annotate({ description: "Updates a chart's specifications." }),
  ),
  updateConditionalFormatRule: Schema.optionalKey(
    UpdateConditionalFormatRuleRequestSchema.annotate({
      description: 'Updates an existing conditional format rule.',
    }),
  ),
  updateDataSource: Schema.optionalKey(
    UpdateDataSourceRequestSchema.annotate({ description: 'Updates a data source.' }),
  ),
  updateDeveloperMetadata: Schema.optionalKey(
    UpdateDeveloperMetadataRequestSchema.annotate({
      description: 'Updates an existing developer metadata entry',
    }),
  ),
  updateDimensionGroup: Schema.optionalKey(
    UpdateDimensionGroupRequestSchema.annotate({
      description: 'Updates the state of the specified group.',
    }),
  ),
  updateDimensionProperties: Schema.optionalKey(
    UpdateDimensionPropertiesRequestSchema.annotate({
      description: "Updates dimensions' properties.",
    }),
  ),
  updateEmbeddedObjectBorder: Schema.optionalKey(
    UpdateEmbeddedObjectBorderRequestSchema.annotate({
      description: "Updates an embedded object's border.",
    }),
  ),
  updateEmbeddedObjectPosition: Schema.optionalKey(
    UpdateEmbeddedObjectPositionRequestSchema.annotate({
      description: "Updates an embedded object's (e.g. chart, image) position.",
    }),
  ),
  updateFilterView: Schema.optionalKey(
    UpdateFilterViewRequestSchema.annotate({
      description: 'Updates the properties of a filter view.',
    }),
  ),
  updateNamedRange: Schema.optionalKey(
    UpdateNamedRangeRequestSchema.annotate({ description: 'Updates a named range.' }),
  ),
  updateProtectedRange: Schema.optionalKey(
    UpdateProtectedRangeRequestSchema.annotate({ description: 'Updates a protected range.' }),
  ),
  updateSheetProperties: Schema.optionalKey(
    UpdateSheetPropertiesRequestSchema.annotate({ description: "Updates a sheet's properties." }),
  ),
  updateSlicerSpec: Schema.optionalKey(
    UpdateSlicerSpecRequestSchema.annotate({ description: "Updates a slicer's specifications." }),
  ),
  updateSpreadsheetProperties: Schema.optionalKey(
    UpdateSpreadsheetPropertiesRequestSchema.annotate({
      description: "Updates the spreadsheet's properties.",
    }),
  ),
}).annotate({ description: 'A single kind of update to apply to a spreadsheet.' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const BatchUpdateSpreadsheetRequestSchema = Schema.Struct({
  includeSpreadsheetInResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the update response should include the spreadsheet resource.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(RequestSchema).annotate({
      description:
        'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
    }),
  ),
  responseIncludeGridData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
    }),
  ),
  responseRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
    }),
  ),
}).annotate({ description: 'The request for updating any aspect of a spreadsheet.' })

export type BatchUpdateSpreadsheetRequest = Schema.Schema.Type<
  typeof BatchUpdateSpreadsheetRequestSchema
>

export const CreateDeveloperMetadataResponseSchema = Schema.Struct({
  developerMetadata: Schema.optionalKey(
    DeveloperMetadataSchema.annotate({ description: 'The developer metadata that was created.' }),
  ),
}).annotate({ description: 'The response from creating developer metadata.' })

export type CreateDeveloperMetadataResponse = Schema.Schema.Type<
  typeof CreateDeveloperMetadataResponseSchema
>

export const DeleteConditionalFormatRuleResponseSchema = Schema.Struct({
  rule: Schema.optionalKey(
    ConditionalFormatRuleSchema.annotate({ description: 'The rule that was deleted.' }),
  ),
}).annotate({ description: 'The result of deleting a conditional format rule.' })

export type DeleteConditionalFormatRuleResponse = Schema.Schema.Type<
  typeof DeleteConditionalFormatRuleResponseSchema
>

export const DeleteDeveloperMetadataResponseSchema = Schema.Struct({
  deletedDeveloperMetadata: Schema.optionalKey(
    Schema.Array(DeveloperMetadataSchema).annotate({
      description: 'The metadata that was deleted.',
    }),
  ),
}).annotate({ description: 'The response from deleting developer metadata.' })

export type DeleteDeveloperMetadataResponse = Schema.Schema.Type<
  typeof DeleteDeveloperMetadataResponseSchema
>

export const DeleteDimensionGroupResponseSchema = Schema.Struct({
  dimensionGroups: Schema.optionalKey(
    Schema.Array(DimensionGroupSchema).annotate({
      description: 'All groups of a dimension after deleting a group from that dimension.',
    }),
  ),
}).annotate({ description: 'The result of deleting a group.' })

export type DeleteDimensionGroupResponse = Schema.Schema.Type<
  typeof DeleteDimensionGroupResponseSchema
>

export const DeleteDuplicatesResponseSchema = Schema.Struct({
  duplicatesRemovedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of duplicate rows removed.',
    }),
  ),
}).annotate({ description: 'The result of removing duplicates in a range.' })

export type DeleteDuplicatesResponse = Schema.Schema.Type<typeof DeleteDuplicatesResponseSchema>

export const DuplicateFilterViewResponseSchema = Schema.Struct({
  filter: Schema.optionalKey(
    FilterViewSchema.annotate({ description: 'The newly created filter.' }),
  ),
}).annotate({ description: 'The result of a filter view being duplicated.' })

export type DuplicateFilterViewResponse = Schema.Schema.Type<
  typeof DuplicateFilterViewResponseSchema
>

export const DuplicateSheetResponseSchema = Schema.Struct({
  properties: Schema.optionalKey(
    SheetPropertiesSchema.annotate({ description: 'The properties of the duplicate sheet.' }),
  ),
}).annotate({ description: 'The result of duplicating a sheet.' })

export type DuplicateSheetResponse = Schema.Schema.Type<typeof DuplicateSheetResponseSchema>

export const FindReplaceResponseSchema = Schema.Struct({
  formulasChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of formula cells changed.',
    }),
  ),
  occurrencesChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of occurrences (possibly multiple within a cell) changed. For example, if replacing `"e"` with `"o"` in `"Google Sheets"`, this would be `"3"` because `"Google Sheets"` -> `"Googlo Shoots"`.',
    }),
  ),
  rowsChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of rows changed.' }),
  ),
  sheetsChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of sheets changed.',
    }),
  ),
  valuesChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of non-formula cells changed.',
    }),
  ),
}).annotate({ description: 'The result of the find/replace.' })

export type FindReplaceResponse = Schema.Schema.Type<typeof FindReplaceResponseSchema>

export const RefreshDataSourceObjectExecutionStatusSchema = Schema.Struct({
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({ description: 'The data execution status.' }),
  ),
  reference: Schema.optionalKey(
    DataSourceObjectReferenceSchema.annotate({
      description: 'Reference to a data source object being refreshed.',
    }),
  ),
}).annotate({ description: 'The execution status of refreshing one data source object.' })

export type RefreshDataSourceObjectExecutionStatus = Schema.Schema.Type<
  typeof RefreshDataSourceObjectExecutionStatusSchema
>

export const RefreshDataSourceResponseSchema = Schema.Struct({
  statuses: Schema.optionalKey(
    Schema.Array(RefreshDataSourceObjectExecutionStatusSchema).annotate({
      description:
        'All the refresh status for the data source object references specified in the request. If is_all is specified, the field contains only those in failure status.',
    }),
  ),
}).annotate({ description: 'The response from refreshing one or multiple data source objects.' })

export type RefreshDataSourceResponse = Schema.Schema.Type<typeof RefreshDataSourceResponseSchema>

export const TrimWhitespaceResponseSchema = Schema.Struct({
  cellsChangedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of cells that were trimmed of whitespace.',
    }),
  ),
}).annotate({ description: 'The result of trimming whitespace in cells.' })

export type TrimWhitespaceResponse = Schema.Schema.Type<typeof TrimWhitespaceResponseSchema>

export const UpdateConditionalFormatRuleResponseSchema = Schema.Struct({
  newIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The index of the new rule.' }),
  ),
  newRule: Schema.optionalKey(
    ConditionalFormatRuleSchema.annotate({
      description:
        'The new rule that replaced the old rule (if replacing), or the rule that was moved (if moved)',
    }),
  ),
  oldIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The old index of the rule. Not set if a rule was replaced (because it is the same as new_index).',
    }),
  ),
  oldRule: Schema.optionalKey(
    ConditionalFormatRuleSchema.annotate({
      description:
        'The old (deleted) rule. Not set if a rule was moved (because it is the same as new_rule).',
    }),
  ),
}).annotate({ description: 'The result of updating a conditional format rule.' })

export type UpdateConditionalFormatRuleResponse = Schema.Schema.Type<
  typeof UpdateConditionalFormatRuleResponseSchema
>

export const UpdateDataSourceResponseSchema = Schema.Struct({
  dataExecutionStatus: Schema.optionalKey(
    DataExecutionStatusSchema.annotate({ description: 'The data execution status.' }),
  ),
  dataSource: Schema.optionalKey(
    DataSourceSchema.annotate({ description: 'The updated data source.' }),
  ),
}).annotate({ description: 'The response from updating data source.' })

export type UpdateDataSourceResponse = Schema.Schema.Type<typeof UpdateDataSourceResponseSchema>

export const UpdateDeveloperMetadataResponseSchema = Schema.Struct({
  developerMetadata: Schema.optionalKey(
    Schema.Array(DeveloperMetadataSchema).annotate({
      description: 'The updated developer metadata.',
    }),
  ),
}).annotate({ description: 'The response from updating developer metadata.' })

export type UpdateDeveloperMetadataResponse = Schema.Schema.Type<
  typeof UpdateDeveloperMetadataResponseSchema
>

export const UpdateEmbeddedObjectPositionResponseSchema = Schema.Struct({
  position: Schema.optionalKey(
    EmbeddedObjectPositionSchema.annotate({
      description: 'The new position of the embedded object.',
    }),
  ),
}).annotate({ description: "The result of updating an embedded object's position." })

export type UpdateEmbeddedObjectPositionResponse = Schema.Schema.Type<
  typeof UpdateEmbeddedObjectPositionResponseSchema
>

export const ResponseSchema = Schema.Struct({
  addBanding: Schema.optionalKey(
    AddBandingResponseSchema.annotate({ description: 'A reply from adding a banded range.' }),
  ),
  addChart: Schema.optionalKey(
    AddChartResponseSchema.annotate({ description: 'A reply from adding a chart.' }),
  ),
  addDataSource: Schema.optionalKey(
    AddDataSourceResponseSchema.annotate({ description: 'A reply from adding a data source.' }),
  ),
  addDimensionGroup: Schema.optionalKey(
    AddDimensionGroupResponseSchema.annotate({
      description: 'A reply from adding a dimension group.',
    }),
  ),
  addFilterView: Schema.optionalKey(
    AddFilterViewResponseSchema.annotate({ description: 'A reply from adding a filter view.' }),
  ),
  addNamedRange: Schema.optionalKey(
    AddNamedRangeResponseSchema.annotate({ description: 'A reply from adding a named range.' }),
  ),
  addProtectedRange: Schema.optionalKey(
    AddProtectedRangeResponseSchema.annotate({
      description: 'A reply from adding a protected range.',
    }),
  ),
  addSheet: Schema.optionalKey(
    AddSheetResponseSchema.annotate({ description: 'A reply from adding a sheet.' }),
  ),
  addSlicer: Schema.optionalKey(
    AddSlicerResponseSchema.annotate({ description: 'A reply from adding a slicer.' }),
  ),
  createDeveloperMetadata: Schema.optionalKey(
    CreateDeveloperMetadataResponseSchema.annotate({
      description: 'A reply from creating a developer metadata entry.',
    }),
  ),
  deleteConditionalFormatRule: Schema.optionalKey(
    DeleteConditionalFormatRuleResponseSchema.annotate({
      description: 'A reply from deleting a conditional format rule.',
    }),
  ),
  deleteDeveloperMetadata: Schema.optionalKey(
    DeleteDeveloperMetadataResponseSchema.annotate({
      description: 'A reply from deleting a developer metadata entry.',
    }),
  ),
  deleteDimensionGroup: Schema.optionalKey(
    DeleteDimensionGroupResponseSchema.annotate({
      description: 'A reply from deleting a dimension group.',
    }),
  ),
  deleteDuplicates: Schema.optionalKey(
    DeleteDuplicatesResponseSchema.annotate({
      description: 'A reply from removing rows containing duplicate values.',
    }),
  ),
  duplicateFilterView: Schema.optionalKey(
    DuplicateFilterViewResponseSchema.annotate({
      description: 'A reply from duplicating a filter view.',
    }),
  ),
  duplicateSheet: Schema.optionalKey(
    DuplicateSheetResponseSchema.annotate({ description: 'A reply from duplicating a sheet.' }),
  ),
  findReplace: Schema.optionalKey(
    FindReplaceResponseSchema.annotate({ description: 'A reply from doing a find/replace.' }),
  ),
  refreshDataSource: Schema.optionalKey(
    RefreshDataSourceResponseSchema.annotate({
      description: 'A reply from refreshing data source objects.',
    }),
  ),
  trimWhitespace: Schema.optionalKey(
    TrimWhitespaceResponseSchema.annotate({ description: 'A reply from trimming whitespace.' }),
  ),
  updateConditionalFormatRule: Schema.optionalKey(
    UpdateConditionalFormatRuleResponseSchema.annotate({
      description: 'A reply from updating a conditional format rule.',
    }),
  ),
  updateDataSource: Schema.optionalKey(
    UpdateDataSourceResponseSchema.annotate({
      description: 'A reply from updating a data source.',
    }),
  ),
  updateDeveloperMetadata: Schema.optionalKey(
    UpdateDeveloperMetadataResponseSchema.annotate({
      description: 'A reply from updating a developer metadata entry.',
    }),
  ),
  updateEmbeddedObjectPosition: Schema.optionalKey(
    UpdateEmbeddedObjectPositionResponseSchema.annotate({
      description: "A reply from updating an embedded object's position.",
    }),
  ),
}).annotate({ description: 'A single response from an update.' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const DataSourceRefreshDailyScheduleSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
    }),
  ),
}).annotate({ description: 'A schedule for data to refresh every day in a given time interval.' })

export type DataSourceRefreshDailySchedule = Schema.Schema.Type<
  typeof DataSourceRefreshDailyScheduleSchema
>

export const DataSourceRefreshMonthlyScheduleSchema = Schema.Struct({
  daysOfMonth: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Days of the month to refresh. Only 1-28 are supported, mapping to the 1st to the 28th day. At least one day must be specified.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
    }),
  ),
}).annotate({
  description:
    'A monthly schedule for data to refresh on specific days in the month in a given time interval.',
})

export type DataSourceRefreshMonthlySchedule = Schema.Schema.Type<
  typeof DataSourceRefreshMonthlyScheduleSchema
>

export const IntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
}).annotate({
  description:
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
})

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const DataSourceRefreshWeeklyScheduleSchema = Schema.Struct({
  daysOfWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ]),
    ).annotate({ description: 'Days of the week to refresh. At least one day must be specified.' }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
    }),
  ),
}).annotate({
  description: 'A weekly schedule for data to refresh on specific days in a given time interval.',
})

export type DataSourceRefreshWeeklySchedule = Schema.Schema.Type<
  typeof DataSourceRefreshWeeklyScheduleSchema
>

export const DataSourceRefreshScheduleSchema = Schema.Struct({
  dailySchedule: Schema.optionalKey(
    DataSourceRefreshDailyScheduleSchema.annotate({ description: 'Daily refresh schedule.' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the refresh schedule is enabled, or false otherwise.',
    }),
  ),
  monthlySchedule: Schema.optionalKey(
    DataSourceRefreshMonthlyScheduleSchema.annotate({ description: 'Monthly refresh schedule.' }),
  ),
  nextRun: Schema.optionalKey(
    IntervalSchema.annotate({
      description: 'Output only. The time interval of the next run.',
      readOnly: true,
    }),
  ),
  refreshScope: Schema.optionalKey(
    Schema.Literals(['DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED', 'ALL_DATA_SOURCES']).annotate({
      description: 'The scope of the refresh. Must be ALL_DATA_SOURCES.',
    }),
  ),
  weeklySchedule: Schema.optionalKey(
    DataSourceRefreshWeeklyScheduleSchema.annotate({ description: 'Weekly refresh schedule.' }),
  ),
}).annotate({
  description:
    'Schedule for refreshing the data source. Data sources in the spreadsheet are refreshed within a time interval. You can specify the start time by clicking the Scheduled Refresh button in the Sheets editor, but the interval is fixed at 4 hours. For example, if you specify a start time of 8 AM , the refresh will take place between 8 AM and 12 PM every day.',
})

export type DataSourceRefreshSchedule = Schema.Schema.Type<typeof DataSourceRefreshScheduleSchema>

export const GridDataSchema = Schema.Struct({
  columnMetadata: Schema.optionalKey(
    Schema.Array(DimensionPropertiesSchema).annotate({
      description:
        'Metadata about the requested columns in the grid, starting with the column in start_column.',
    }),
  ),
  rowData: Schema.optionalKey(
    Schema.Array(RowDataSchema).annotate({
      description:
        'The data in the grid, one entry per row, starting with the row in startRow. The values in RowData will correspond to columns starting at start_column.',
    }),
  ),
  rowMetadata: Schema.optionalKey(
    Schema.Array(DimensionPropertiesSchema).annotate({
      description:
        'Metadata about the requested rows in the grid, starting with the row in start_row.',
    }),
  ),
  startColumn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The first column this GridData refers to, zero-based.',
    }),
  ),
  startRow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The first row this GridData refers to, zero-based.',
    }),
  ),
}).annotate({ description: 'Data in the grid, as well as metadata about the dimensions.' })

export type GridData = Schema.Schema.Type<typeof GridDataSchema>

export const SheetSchema = Schema.Struct({
  bandedRanges: Schema.optionalKey(
    Schema.Array(BandedRangeSchema).annotate({
      description: 'The banded (alternating colors) ranges on this sheet.',
    }),
  ),
  basicFilter: Schema.optionalKey(
    BasicFilterSchema.annotate({ description: 'The filter on this sheet, if any.' }),
  ),
  charts: Schema.optionalKey(
    Schema.Array(EmbeddedChartSchema).annotate({
      description: 'The specifications of every chart on this sheet.',
    }),
  ),
  columnGroups: Schema.optionalKey(
    Schema.Array(DimensionGroupSchema).annotate({
      description:
        'All column groups on this sheet, ordered by increasing range start index, then by group depth.',
    }),
  ),
  conditionalFormats: Schema.optionalKey(
    Schema.Array(ConditionalFormatRuleSchema).annotate({
      description: 'The conditional format rules in this sheet.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(GridDataSchema).annotate({
      description:
        'Data in the grid, if this is a grid sheet. The number of GridData objects returned is dependent on the number of ranges requested on this sheet. For example, if this is representing `Sheet1`, and the spreadsheet was requested with ranges `Sheet1!A1:C10` and `Sheet1!D15:E20`, then the first GridData will have a startRow/startColumn of `0`, while the second one will have `startRow 14` (zero-based row 15), and `startColumn 3` (zero-based column D). For a DATA_SOURCE sheet, you can not request a specific range, the GridData contains all the values.',
    }),
  ),
  developerMetadata: Schema.optionalKey(
    Schema.Array(DeveloperMetadataSchema).annotate({
      description: 'The developer metadata associated with a sheet.',
    }),
  ),
  filterViews: Schema.optionalKey(
    Schema.Array(FilterViewSchema).annotate({ description: 'The filter views in this sheet.' }),
  ),
  merges: Schema.optionalKey(
    Schema.Array(GridRangeSchema).annotate({ description: 'The ranges that are merged together.' }),
  ),
  properties: Schema.optionalKey(
    SheetPropertiesSchema.annotate({ description: 'The properties of the sheet.' }),
  ),
  protectedRanges: Schema.optionalKey(
    Schema.Array(ProtectedRangeSchema).annotate({
      description: 'The protected ranges in this sheet.',
    }),
  ),
  rowGroups: Schema.optionalKey(
    Schema.Array(DimensionGroupSchema).annotate({
      description:
        'All row groups on this sheet, ordered by increasing range start index, then by group depth.',
    }),
  ),
  slicers: Schema.optionalKey(
    Schema.Array(SlicerSchema).annotate({ description: 'The slicers on this sheet.' }),
  ),
}).annotate({ description: 'A sheet in a spreadsheet.' })

export type Sheet = Schema.Schema.Type<typeof SheetSchema>

export const SpreadsheetSchema = Schema.Struct({
  dataSourceSchedules: Schema.optionalKey(
    Schema.Array(DataSourceRefreshScheduleSchema).annotate({
      description: 'Output only. A list of data source refresh schedules.',
      readOnly: true,
    }),
  ),
  dataSources: Schema.optionalKey(
    Schema.Array(DataSourceSchema).annotate({
      description: 'A list of external data sources connected with the spreadsheet.',
    }),
  ),
  developerMetadata: Schema.optionalKey(
    Schema.Array(DeveloperMetadataSchema).annotate({
      description: 'The developer metadata associated with a spreadsheet.',
    }),
  ),
  namedRanges: Schema.optionalKey(
    Schema.Array(NamedRangeSchema).annotate({
      description: 'The named ranges defined in a spreadsheet.',
    }),
  ),
  properties: Schema.optionalKey(
    SpreadsheetPropertiesSchema.annotate({ description: 'Overall properties of a spreadsheet.' }),
  ),
  sheets: Schema.optionalKey(
    Schema.Array(SheetSchema).annotate({
      description: 'The sheets that are part of a spreadsheet.',
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the spreadsheet. This field is read-only.' }),
  ),
  spreadsheetUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url of the spreadsheet. This field is read-only.' }),
  ),
}).annotate({ description: 'Resource that represents a spreadsheet.' })

export type Spreadsheet = Schema.Schema.Type<typeof SpreadsheetSchema>

export const BatchUpdateSpreadsheetResponseSchema = Schema.Struct({
  replies: Schema.optionalKey(
    Schema.Array(ResponseSchema).annotate({
      description:
        'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
  updatedSpreadsheet: Schema.optionalKey(
    SpreadsheetSchema.annotate({
      description:
        'The spreadsheet after updates were applied. This is only set if BatchUpdateSpreadsheetRequest.include_spreadsheet_in_response is `true`.',
    }),
  ),
}).annotate({ description: 'The reply for batch updating a spreadsheet.' })

export type BatchUpdateSpreadsheetResponse = Schema.Schema.Type<
  typeof BatchUpdateSpreadsheetResponseSchema
>

export const DataFilterValueRangeSchema = Schema.Struct({
  dataFilter: Schema.optionalKey(
    DataFilterSchema.annotate({
      description: 'The data filter describing the location of the values in the spreadsheet.',
    }),
  ),
  majorDimension: Schema.optionalKey(
    Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']).annotate({
      description: 'The major dimension of the values.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Unknown)).annotate({
      description:
        'The data to be written. If the provided values exceed any of the ranges matched by the data filter then the request fails. If the provided values are less than the matched ranges only the specified values are written, existing values in the matched ranges remain unaffected.',
    }),
  ),
}).annotate({ description: 'A range of values whose location is specified by a DataFilter.' })

export type DataFilterValueRange = Schema.Schema.Type<typeof DataFilterValueRangeSchema>

export const BatchUpdateValuesByDataFilterRequestSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(DataFilterValueRangeSchema).annotate({
      description:
        'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
    }),
  ),
  includeValuesInResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
    }),
  ),
  responseDateTimeRenderOption: Schema.optionalKey(
    Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
      description:
        'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
    }),
  ),
  responseValueRenderOption: Schema.optionalKey(
    Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
      description:
        'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
    }),
  ),
  valueInputOption: Schema.optionalKey(
    Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']).annotate({
      description: 'How the input data should be interpreted.',
    }),
  ),
}).annotate({
  description: 'The request for updating more than one range of values in a spreadsheet.',
})

export type BatchUpdateValuesByDataFilterRequest = Schema.Schema.Type<
  typeof BatchUpdateValuesByDataFilterRequestSchema
>

export const UpdateValuesByDataFilterResponseSchema = Schema.Struct({
  dataFilter: Schema.optionalKey(
    DataFilterSchema.annotate({
      description: 'The data filter that selected the range that was updated.',
    }),
  ),
  updatedCells: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of cells updated.' }),
  ),
  updatedColumns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns where at least one cell in the column was updated.',
    }),
  ),
  updatedData: Schema.optionalKey(
    ValueRangeSchema.annotate({
      description:
        "The values of the cells in the range matched by the dataFilter after all updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
    }),
  ),
  updatedRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The range (in [A1 notation](/sheets/api/guides/concepts#cell)) that updates were applied to.',
    }),
  ),
  updatedRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows where at least one cell in the row was updated.',
    }),
  ),
}).annotate({
  description: 'The response when updating a range of values by a data filter in a spreadsheet.',
})

export type UpdateValuesByDataFilterResponse = Schema.Schema.Type<
  typeof UpdateValuesByDataFilterResponseSchema
>

export const BatchUpdateValuesByDataFilterResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(UpdateValuesByDataFilterResponseSchema).annotate({
      description: 'The response for each range updated.',
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
  totalUpdatedCells: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of cells updated.',
    }),
  ),
  totalUpdatedColumns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of columns where at least one cell in the column was updated.',
    }),
  ),
  totalUpdatedRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of rows where at least one cell in the row was updated.',
    }),
  ),
  totalUpdatedSheets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of sheets where at least one cell in the sheet was updated.',
    }),
  ),
}).annotate({ description: 'The response when updating a range of values in a spreadsheet.' })

export type BatchUpdateValuesByDataFilterResponse = Schema.Schema.Type<
  typeof BatchUpdateValuesByDataFilterResponseSchema
>

export const BatchUpdateValuesRequestSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ValueRangeSchema).annotate({
      description: 'The new values to apply to the spreadsheet.',
    }),
  ),
  includeValuesInResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
    }),
  ),
  responseDateTimeRenderOption: Schema.optionalKey(
    Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']).annotate({
      description:
        'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
    }),
  ),
  responseValueRenderOption: Schema.optionalKey(
    Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']).annotate({
      description:
        'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
    }),
  ),
  valueInputOption: Schema.optionalKey(
    Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']).annotate({
      description: 'How the input data should be interpreted.',
    }),
  ),
}).annotate({
  description: 'The request for updating more than one range of values in a spreadsheet.',
})

export type BatchUpdateValuesRequest = Schema.Schema.Type<typeof BatchUpdateValuesRequestSchema>

export const BatchUpdateValuesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(UpdateValuesResponseSchema).annotate({
      description:
        'One UpdateValuesResponse per requested range, in the same order as the requests appeared.',
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
  totalUpdatedCells: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of cells updated.',
    }),
  ),
  totalUpdatedColumns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of columns where at least one cell in the column was updated.',
    }),
  ),
  totalUpdatedRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of rows where at least one cell in the row was updated.',
    }),
  ),
  totalUpdatedSheets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of sheets where at least one cell in the sheet was updated.',
    }),
  ),
}).annotate({ description: 'The response when updating a range of values in a spreadsheet.' })

export type BatchUpdateValuesResponse = Schema.Schema.Type<typeof BatchUpdateValuesResponseSchema>

export const ClearValuesRequestSchema = Schema.Struct({}).annotate({
  description: 'The request for clearing a range of values in a spreadsheet.',
})

export type ClearValuesRequest = Schema.Schema.Type<typeof ClearValuesRequestSchema>

export const ClearValuesResponseSchema = Schema.Struct({
  clearedRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The range (in A1 notation) that was cleared. (If the request was for an unbounded range or a ranger larger than the bounds of the sheet, this will be the actual range that was cleared, bounded to the sheet's limits.)",
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The spreadsheet the updates were applied to.' }),
  ),
}).annotate({ description: 'The response when clearing a range of values in a spreadsheet.' })

export type ClearValuesResponse = Schema.Schema.Type<typeof ClearValuesResponseSchema>

export const CopySheetToAnotherSpreadsheetRequestSchema = Schema.Struct({
  destinationSpreadsheetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the spreadsheet to copy the sheet to.' }),
  ),
}).annotate({ description: 'The request to copy a sheet across spreadsheets.' })

export type CopySheetToAnotherSpreadsheetRequest = Schema.Schema.Type<
  typeof CopySheetToAnotherSpreadsheetRequestSchema
>

export const GetSpreadsheetByDataFilterRequestSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description: 'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
    }),
  ),
  includeGridData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
    }),
  ),
}).annotate({ description: 'The request for retrieving a Spreadsheet.' })

export type GetSpreadsheetByDataFilterRequest = Schema.Schema.Type<
  typeof GetSpreadsheetByDataFilterRequestSchema
>

export const MatchedDeveloperMetadataSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description: 'All filters matching the returned developer metadata.',
    }),
  ),
  developerMetadata: Schema.optionalKey(
    DeveloperMetadataSchema.annotate({
      description: 'The developer metadata matching the specified filters.',
    }),
  ),
}).annotate({
  description:
    'A developer metadata entry and the data filters specified in the original request that matched it.',
})

export type MatchedDeveloperMetadata = Schema.Schema.Type<typeof MatchedDeveloperMetadataSchema>

export const SearchDeveloperMetadataRequestSchema = Schema.Struct({
  dataFilters: Schema.optionalKey(
    Schema.Array(DataFilterSchema).annotate({
      description:
        'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
    }),
  ),
}).annotate({
  description:
    'A request to retrieve all developer metadata matching the set of specified criteria.',
})

export type SearchDeveloperMetadataRequest = Schema.Schema.Type<
  typeof SearchDeveloperMetadataRequestSchema
>

export const SearchDeveloperMetadataResponseSchema = Schema.Struct({
  matchedDeveloperMetadata: Schema.optionalKey(
    Schema.Array(MatchedDeveloperMetadataSchema).annotate({
      description: 'The metadata matching the criteria of the search request.',
    }),
  ),
}).annotate({ description: 'A reply to a developer metadata search request.' })

export type SearchDeveloperMetadataResponse = Schema.Schema.Type<
  typeof SearchDeveloperMetadataResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SpreadsheetSchema),
  response: Schema.toStandardSchemaV1(SpreadsheetSchema),
})

export const getV4SpreadsheetsSpreadsheetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeGridData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ranges: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpreadsheetSchema),
})

export const getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spreadsheetId: Schema.String,
      metadataId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeveloperMetadataSchema),
})

export const postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchDeveloperMetadataRequestSchema),
  response: Schema.toStandardSchemaV1(SearchDeveloperMetadataResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spreadsheetId: Schema.String,
      sheetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CopySheetToAnotherSpreadsheetRequestSchema),
  response: Schema.toStandardSchemaV1(SheetPropertiesSchema),
})

export const getV4SpreadsheetsSpreadsheetIdValuesRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spreadsheetId: Schema.String, range: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dateTimeRenderOption: Schema.optionalKey(
        Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
      ),
      majorDimension: Schema.optionalKey(
        Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
      ),
      valueRenderOption: Schema.optionalKey(
        Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValueRangeSchema),
})

export const putV4SpreadsheetsSpreadsheetIdValuesRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spreadsheetId: Schema.String, range: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeValuesInResponse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      responseDateTimeRenderOption: Schema.optionalKey(
        Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
      ),
      responseValueRenderOption: Schema.optionalKey(
        Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
      ),
      valueInputOption: Schema.optionalKey(
        Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ValueRangeSchema),
  response: Schema.toStandardSchemaV1(UpdateValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesRangeAppendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spreadsheetId: Schema.String, range: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeValuesInResponse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      insertDataOption: Schema.optionalKey(Schema.Literals(['OVERWRITE', 'INSERT_ROWS'])),
      responseDateTimeRenderOption: Schema.optionalKey(
        Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
      ),
      responseValueRenderOption: Schema.optionalKey(
        Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
      ),
      valueInputOption: Schema.optionalKey(
        Schema.Literals(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ValueRangeSchema),
  response: Schema.toStandardSchemaV1(AppendValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesRangeClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spreadsheetId: Schema.String, range: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClearValuesRequestSchema),
  response: Schema.toStandardSchemaV1(ClearValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchClearValuesRequestSchema),
  response: Schema.toStandardSchemaV1(BatchClearValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchClearValuesByDataFilterRequestSchema),
  response: Schema.toStandardSchemaV1(BatchClearValuesByDataFilterResponseSchema),
})

export const getV4SpreadsheetsSpreadsheetIdValuesBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dateTimeRenderOption: Schema.optionalKey(
        Schema.Literals(['SERIAL_NUMBER', 'FORMATTED_STRING']),
      ),
      majorDimension: Schema.optionalKey(
        Schema.Literals(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
      ),
      ranges: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      valueRenderOption: Schema.optionalKey(
        Schema.Literals(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchGetValuesByDataFilterRequestSchema),
  response: Schema.toStandardSchemaV1(BatchGetValuesByDataFilterResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateValuesRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateValuesResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateValuesByDataFilterRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateValuesByDataFilterResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateSpreadsheetRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateSpreadsheetResponseSchema),
})

export const postV4SpreadsheetsSpreadsheetIdGetByDataFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spreadsheetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetSpreadsheetByDataFilterRequestSchema),
  response: Schema.toStandardSchemaV1(SpreadsheetSchema),
})
