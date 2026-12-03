import { Effect, Schema } from 'effect'

export const AudioElementSchema = Schema.StructWithRest(
  Schema.Struct({
    muted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Mutes the audio',
    }),
    volume: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['muted', 'volume'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AudioElement' })

export type AudioElement = Schema.Schema.Type<typeof AudioElementSchema>

export const BaseElementSchema = Schema.StructWithRest(
  Schema.Struct({
    cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description:
        "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
      jsonSchemaExamples: [false],
    }),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Used for adding your comments' }),
    ),
    duration: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
      .annotate({
        description:
          "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
        jsonSchemaExamples: [7.3],
      }),
    'extra-time': Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description: "Element's time span added after the playback.",
        jsonSchemaExamples: [0.5],
      }),
    'fade-in': Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({ description: 'Adds a fade in effect to the element. Value in seconds.' }),
    ),
    'fade-out': Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({ description: 'Adds a fade out effect to the element. Value in seconds.' }),
    ),
    start: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
      }),
    'z-index': Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description:
        "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
      jsonSchemaExamples: [3],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cache',
          'comment',
          'duration',
          'extra-time',
          'fade-in',
          'fade-out',
          'start',
          'z-index',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BaseElement' })

export type BaseElement = Schema.Schema.Type<typeof BaseElementSchema>

export const CapturePropertySchema = Schema.StructWithRest(
  Schema.Struct({
    capture: Schema.StructWithRest(
      Schema.Struct({
        duration: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(10),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description: 'Screen recording duration in seconds. Use 0 to take a screenshot',
          }),
        height: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(50),
          Schema.isLessThanOrEqualTo(1080),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(360)))
          .annotate({ description: 'Viewport height' }),
        width: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(50),
          Schema.isLessThanOrEqualTo(1920),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(640)))
          .annotate({ description: 'Viewport width' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['duration', 'height', 'width'].includes(key)),
        ),
      )
      .annotate({ description: 'Browser capture settings' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['capture'].includes(key))))
  .annotate({ identifier: 'CaptureProperty' })

export type CaptureProperty = Schema.Schema.Type<typeof CapturePropertySchema>

export const VisualElementSchema = Schema.StructWithRest(
  Schema.Struct({
    'chroma-key': Schema.Struct({
      color: Schema.String.annotate({
        description: 'Set the color for which alpha will be set to 0 (full transparency)',
        jsonSchemaExamples: ['#00b140'],
      }),
      tolerance: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({
          description:
            'Makes the selection more or less sensitive to changes in color. A value of 1 will select only the provided color. A value of 100 will select all colors, so the full canvas',
        }),
    }).annotate({
      description:
        'Allows to define a color (or a range of colors) that will be converted to transparent',
    }),
    crop: Schema.StructWithRest(
      Schema.Struct({
        height: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Sets the height of the croping',
        }),
        width: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Sets the width of the croping',
        }),
        x: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Sets the left point of croping' }),
        y: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Sets the top point of croping' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['height', 'width', 'x', 'y'].includes(key)),
        ),
      )
      .annotate({ description: 'Crops the element' }),
    pan: Schema.optionalKey(
      Schema.Literals([
        'left',
        'top',
        'right',
        'bottom',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ]).annotate({
        description:
          'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
      }),
    ),
    position: Schema.Literals([
      'top-left',
      'top-right',
      'bottom-right',
      'bottom-left',
      'center-center',
      'custom',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('custom')))
      .annotate({
        description:
          "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
      }),
    rotate: Schema.StructWithRest(
      Schema.Struct({
        angle: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(-360),
          Schema.isLessThanOrEqualTo(360),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Sets the angle of rotation' }),
        speed: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description:
              'Sets the time it takes to rotate the provided angle. A zero value means no movement',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['angle', 'speed'].includes(key)),
      ),
    ),
    scale: Schema.StructWithRest(
      Schema.Struct({
        height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))
          .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
          .annotate({ description: 'Sets the height for scaling the element' }),
        width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))
          .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
          .annotate({ description: 'Sets the width for scaling the element' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['height', 'width'].includes(key)),
      ),
    ),
    x: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description:
        'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
    }),
    y: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description:
        'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
    }),
    zoom: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-100),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['chroma-key', 'crop', 'pan', 'position', 'rotate', 'scale', 'x', 'y', 'zoom'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'VisualElement' })

export type VisualElement = Schema.Schema.Type<typeof VisualElementSchema>

export const AudioSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      src: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      type: Schema.optionalKey(Schema.Literal('audio')),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['src', 'type'].includes(key))),
  )
  const M1 = BaseElementSchema
  const M2 = AudioElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'audio' })

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const ComponentSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      component: Schema.String.annotate({
        description:
          "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
        jsonSchemaExamples: ['basic/001'],
      }),
      height: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1080),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
        }),
      settings: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Settings to be passed to the component' }),
      ),
      type: Schema.Literal('component'),
      width: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1920),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['component', 'height', 'settings', 'type', 'width'].includes(key),
      ),
    ),
  )
  const M1 = BaseElementSchema
  const M2 = VisualElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Creates an element based on the specified feature' })
  .annotate({ identifier: 'component' })

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const HtmlSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      height: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1080),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
        }),
      html: Schema.String.annotate({
        description: 'HTML snippet to render. Compatible with HTML5, CSS3 and Javascript',
        jsonSchemaExamples: ['&lt;h1&gt;Hello world&lt;/h1&gt;'],
      }),
      tailwindcss: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Enables usage of TailwindCSS for the HTML snippet',
        jsonSchemaExamples: [true],
      }),
      type: Schema.Literal('html'),
      width: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1920),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element width. A value of <code>-1</code> means inherits scenes or movie width',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['height', 'html', 'tailwindcss', 'type', 'width'].includes(key),
      ),
    ),
  )
  const M1 = BaseElementSchema
  const M2 = VisualElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Creates a video recording or a screenshot of the provided HTML snippet',
  })
  .annotate({ identifier: 'html' })

export type Html = Schema.Schema.Type<typeof HtmlSchema>

export const ImageSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      src: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      type: Schema.optionalKey(Schema.Literal('image')),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['src', 'type'].includes(key))),
  )
  const M1 = VisualElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const VideoSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      src: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
        }),
      ),
      type: Schema.Literal('video'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['src', 'type'].includes(key))),
  )
  const M1 = BaseElementSchema
  const M2 = VisualElementSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      loop: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
          description:
            'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
          jsonSchemaExamples: [-1],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['loop'].includes(key))))
  const M4 = AudioElementSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type & typeof M4.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const TextSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      height: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1080),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
        }),
      settings: Schema.Struct({})
        .pipe(Schema.withDecodingDefault(Effect.succeed({})))
        .annotate({
          description:
            'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
          jsonSchemaExamples: [{ color: '#FF0000', 'font-size': '60px' }],
        }),
      style: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('001'))).annotate({
        description:
          "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
        jsonSchemaExamples: ['003'],
      }),
      text: Schema.String.annotate({
        description: 'Text to be printed. The text string does not accept HTML formatting.',
        jsonSchemaExamples: ['Lorem ipsum dolor sit amet'],
      }),
      type: Schema.Literal('text'),
      width: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1920),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element width, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie width',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['height', 'settings', 'style', 'text', 'type', 'width'].includes(key),
      ),
    ),
  )
  const M1 = BaseElementSchema
  const M2 = VisualElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Creates a text element of a given style' })
  .annotate({ identifier: 'text' })

export type Text = Schema.Schema.Type<typeof TextSchema>

export const TemplateSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      height: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1080),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
        }),
      settings: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Settings to be passed to the component' }),
      ),
      template: Schema.String.annotate({
        description:
          "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
        jsonSchemaExamples: ['basic/001'],
      }),
      type: Schema.Literal('template'),
      width: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1920),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
        .annotate({
          description:
            'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['height', 'settings', 'template', 'type', 'width'].includes(key),
      ),
    ),
  )
  const M1 = BaseElementSchema
  const M2 = VisualElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Creates an element based on the specified feature' })
  .annotate({ identifier: 'template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const VoiceSchema = (() => {
  const M0 = Schema.StructWithRest(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'The sentence or sentences to be converted to voice audio',
      }),
      type: Schema.Literal('voice'),
      voice: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('en-GB-LibbyNeural')),
      ).annotate({
        description:
          'The voice name to be used. Check <a href="/docs/tutorial/voice-elements/">available voices</a>.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['text', 'type', 'voice'].includes(key)),
    ),
  )
  const M1 = BaseElementSchema
  const M2 = AudioElementSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Creates a voice audio element from the provided text' })
  .annotate({ identifier: 'voice' })

export type Voice = Schema.Schema.Type<typeof VoiceSchema>

export const SceneSchema = Schema.StructWithRest(
  Schema.Struct({
    'background-color': Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('#000000')),
    ).annotate({
      description: "A hexadecimal representation of a color or 'transparent'",
      jsonSchemaExamples: ['#FF0000'],
    }),
    cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Used for adding your comments' }),
    ),
    duration: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
    elements: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = VideoSchema
            const M1 = Schema.Struct({ type: Schema.Literal('video') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ImageSchema
            const M1 = Schema.Struct({ type: Schema.Literal('image') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = TextSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = HtmlSchema
            const M1 = Schema.Struct({ type: Schema.Literal('html') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ComponentSchema
            const M1 = Schema.Struct({ type: Schema.Literal('component') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AudioSchema
            const M1 = Schema.Struct({ type: Schema.Literal('audio') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = VoiceSchema
            const M1 = Schema.Struct({ type: Schema.Literal('voice') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    transition: Schema.StructWithRest(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Duration of the transition in seconds',
            jsonSchemaExamples: [1.5],
          }),
        ),
        style: Schema.Literals([
          'fade',
          'wipeleft',
          'wiperight',
          'wipeup',
          'wipedown',
          'slideleft',
          'slideright',
          'slideup',
          'slidedown',
          'circlecrop',
          'rectcrop',
          'distance',
          'fadeblack',
          'fadewhite',
          'radial',
          'smoothleft',
          'smoothright',
          'smoothup',
          'smoothdown',
          'circleopen',
          'circleclose',
          'vertopen',
          'vertclose',
          'horzopen',
          'horzclose',
          'dissolve',
          'pixelize',
          'diagtl',
          'diagtr',
          'diagbl',
          'diagbr',
          'hlslice',
          'hrslice',
          'vuslice',
          'vdslice',
          'hblur',
          'fadegrays',
          'wipetl',
          'wipetr',
          'wipebl',
          'wipebr',
          'squeezeh',
          'squeezev',
          'zoomin',
        ])
          .pipe(Schema.withDecodingDefault(Effect.succeed('fade')))
          .annotate({ jsonSchemaExamples: ['circleopen'] }),
        type: Schema.Literal('xfade').pipe(Schema.withDecodingDefault(Effect.succeed('xfade'))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['duration', 'style', 'type'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['background-color', 'cache', 'comment', 'duration', 'elements', 'transition'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'scene' })

export type Scene = Schema.Schema.Type<typeof SceneSchema>

export const MovieSchema = Schema.StructWithRest(
  Schema.Struct({
    cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Used for adding your comments' }),
    ),
    draft: Schema.Literals([true, false])
      .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
      .annotate({
        description:
          'Draft movies include a watermark. Check your plan how many draft and final movies you have',
      }),
    elements: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = VideoSchema
            const M1 = Schema.Struct({ type: Schema.Literal('video') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ImageSchema
            const M1 = Schema.Struct({ type: Schema.Literal('image') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = TextSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = HtmlSchema
            const M1 = Schema.Struct({ type: Schema.Literal('html') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ComponentSchema
            const M1 = Schema.Struct({ type: Schema.Literal('component') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = TemplateSchema
            const M1 = Schema.Struct({ type: Schema.Literal('template') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AudioSchema
            const M1 = Schema.Struct({ type: Schema.Literal('audio') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = VoiceSchema
            const M1 = Schema.Struct({ type: Schema.Literal('voice') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    fps: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
      .annotate({ description: 'Frames per second' }),
    height: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(50),
      Schema.isLessThanOrEqualTo(1080),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(360)))
      .annotate({ jsonSchemaExamples: [360] }),
    quality: Schema.Literals(['low', 'medium', 'high']).pipe(
      Schema.withDecodingDefault(Effect.succeed('high')),
    ),
    resolution: Schema.optionalKey(
      Schema.Literals([
        'sd',
        'hd',
        'full-hd',
        'squared',
        'instagram-story',
        'instagram-feed',
        'twitter-landscape',
        'twitter-portrait',
      ]),
    ),
    scenes: Schema.Array(SceneSchema),
    settings: Schema.Struct({})
      .pipe(Schema.withDecodingDefault(Effect.succeed({})))
      .annotate({ description: 'Movie advanced settings' }),
    width: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(50),
      Schema.isLessThanOrEqualTo(1920),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(640)))
      .annotate({ jsonSchemaExamples: [640] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cache',
          'comment',
          'draft',
          'elements',
          'fps',
          'height',
          'quality',
          'resolution',
          'scenes',
          'settings',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Object defining the movie to be rendered',
    jsonSchemaExamples: [
      {
        comment: 'MyProject',
        resolution: '640x360',
        scenes: [
          { elements: [{ src: 'https://example.com/path/to/my/video.mp4', type: 'video' }] },
        ],
      },
    ],
  })
  .annotate({ identifier: 'movie' })

export type Movie = Schema.Schema.Type<typeof MovieSchema>
