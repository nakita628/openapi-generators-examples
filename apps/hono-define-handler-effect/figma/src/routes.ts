import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const VariableAliasSchema = Schema.Struct({
  type: Schema.Literal('VARIABLE_ALIAS'),
  id: Schema.String.annotate({
    description:
      'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
  }),
}).annotate({ description: 'Contains a variable alias' })

export type VariableAlias = Schema.Schema.Type<typeof VariableAliasSchema>

export const IsLayerTraitSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A string uniquely identifying this node within the document.',
  }),
  name: Schema.String.annotate({
    description: 'The name given to the node by the user in the tool.',
  }),
  type: Schema.String.annotate({ description: 'The type of the node' }),
  visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether or not the node is visible on the canvas.',
  }),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, layer is locked and cannot be edited',
  }),
  isFixed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the layer is fixed while the parent is scrolling',
    jsonSchemaDeprecated: true,
  }),
  scrollBehavior: Schema.Literals(['SCROLLS', 'FIXED', 'STICKY_SCROLLS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('SCROLLS')))
    .annotate({ description: 'How layer should be treated when the frame is resized' }),
  rotation: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The rotation of the node, if not 0.',
  }),
  componentPropertyReferences: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
    }),
  ),
  pluginData: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
    }),
  ),
  sharedPluginData: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
    }),
  ),
  boundVariables: Schema.optionalKey(
    Schema.Struct({
      size: Schema.optionalKey(
        Schema.Struct({
          x: Schema.optionalKey(VariableAliasSchema),
          y: Schema.optionalKey(VariableAliasSchema),
        }),
      ),
      individualStrokeWeights: Schema.optionalKey(
        Schema.Struct({
          top: Schema.optionalKey(VariableAliasSchema),
          bottom: Schema.optionalKey(VariableAliasSchema),
          left: Schema.optionalKey(VariableAliasSchema),
          right: Schema.optionalKey(VariableAliasSchema),
        }),
      ),
      characters: Schema.optionalKey(VariableAliasSchema),
      itemSpacing: Schema.optionalKey(VariableAliasSchema),
      paddingLeft: Schema.optionalKey(VariableAliasSchema),
      paddingRight: Schema.optionalKey(VariableAliasSchema),
      paddingTop: Schema.optionalKey(VariableAliasSchema),
      paddingBottom: Schema.optionalKey(VariableAliasSchema),
      visible: Schema.optionalKey(VariableAliasSchema),
      topLeftRadius: Schema.optionalKey(VariableAliasSchema),
      topRightRadius: Schema.optionalKey(VariableAliasSchema),
      bottomLeftRadius: Schema.optionalKey(VariableAliasSchema),
      bottomRightRadius: Schema.optionalKey(VariableAliasSchema),
      minWidth: Schema.optionalKey(VariableAliasSchema),
      maxWidth: Schema.optionalKey(VariableAliasSchema),
      minHeight: Schema.optionalKey(VariableAliasSchema),
      maxHeight: Schema.optionalKey(VariableAliasSchema),
      counterAxisSpacing: Schema.optionalKey(VariableAliasSchema),
      opacity: Schema.optionalKey(VariableAliasSchema),
      fontFamily: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      fontSize: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      fontStyle: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      fontWeight: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      letterSpacing: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      lineHeight: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      paragraphSpacing: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      paragraphIndent: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      fills: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      strokes: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      componentProperties: Schema.optionalKey(Schema.Record(Schema.String, VariableAliasSchema)),
      textRangeFills: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      effects: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      layoutGrids: Schema.optionalKey(Schema.Array(VariableAliasSchema)),
      rectangleCornerRadii: Schema.optionalKey(
        Schema.Struct({
          RECTANGLE_TOP_LEFT_CORNER_RADIUS: Schema.optionalKey(VariableAliasSchema),
          RECTANGLE_TOP_RIGHT_CORNER_RADIUS: Schema.optionalKey(VariableAliasSchema),
          RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS: Schema.optionalKey(VariableAliasSchema),
          RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS: Schema.optionalKey(VariableAliasSchema),
        }),
      ),
    }).annotate({
      description:
        'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
    }),
  ),
  explicitVariableModes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
    }),
  ),
})

export type IsLayerTrait = Schema.Schema.Type<typeof IsLayerTraitSchema>

export const BlendModeSchema = Schema.Literals([
  'PASS_THROUGH',
  'NORMAL',
  'DARKEN',
  'MULTIPLY',
  'LINEAR_BURN',
  'COLOR_BURN',
  'LIGHTEN',
  'SCREEN',
  'LINEAR_DODGE',
  'COLOR_DODGE',
  'OVERLAY',
  'SOFT_LIGHT',
  'HARD_LIGHT',
  'DIFFERENCE',
  'EXCLUSION',
  'HUE',
  'SATURATION',
  'COLOR',
  'LUMINOSITY',
]).annotate({
  description:
    'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
})

export type BlendMode = Schema.Schema.Type<typeof BlendModeSchema>

export const HasBlendModeAndOpacityTraitSchema = Schema.Struct({
  blendMode: BlendModeSchema.annotate({
    description:
      'How this node blends with nodes behind it in the scene (see blend mode section for more details)',
  }),
  opacity: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Opacity of the node' }),
})

export type HasBlendModeAndOpacityTrait = Schema.Schema.Type<
  typeof HasBlendModeAndOpacityTraitSchema
>

export const RectangleSchema = Schema.Struct({
  x: Schema.Number.annotate({ description: 'X coordinate of top left corner of the rectangle.' }),
  y: Schema.Number.annotate({ description: 'Y coordinate of top left corner of the rectangle.' }),
  width: Schema.Number.annotate({ description: 'Width of the rectangle.' }),
  height: Schema.Number.annotate({ description: 'Height of the rectangle.' }),
}).annotate({ description: 'A rectangle that expresses a bounding box in absolute coordinates.' })

export type Rectangle = Schema.Schema.Type<typeof RectangleSchema>

export const LayoutConstraintSchema = Schema.Struct({
  vertical: Schema.Literals(['TOP', 'BOTTOM', 'CENTER', 'TOP_BOTTOM', 'SCALE']).annotate({
    description:
      'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
  }),
  horizontal: Schema.Literals(['LEFT', 'RIGHT', 'CENTER', 'LEFT_RIGHT', 'SCALE']).annotate({
    description:
      'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
  }),
}).annotate({ description: 'Layout constraint relative to containing Frame' })

export type LayoutConstraint = Schema.Schema.Type<typeof LayoutConstraintSchema>

export const TransformSchema = Schema.Array(
  Schema.Array(Schema.Number).check(Schema.isBetweenLength(3, 3)),
)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({
    description:
      'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
  })

export type Transform = Schema.Schema.Type<typeof TransformSchema>

export const VectorSchema = Schema.Struct({
  x: Schema.Number.annotate({ description: 'X coordinate of the vector.' }),
  y: Schema.Number.annotate({ description: 'Y coordinate of the vector.' }),
}).annotate({ description: 'A 2d vector.' })

export type Vector = Schema.Schema.Type<typeof VectorSchema>

export const HasLayoutTraitSchema = Schema.Struct({
  absoluteBoundingBox: Schema.Union([RectangleSchema, Schema.Null]).annotate({
    description: 'Bounding box of the node in absolute space coordinates.',
  }),
  absoluteRenderBounds: Schema.Union([RectangleSchema, Schema.Null]).annotate({
    description:
      "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
  }),
  preserveRatio: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Keep height and width constrained to same ratio.',
  }),
  constraints: Schema.optionalKey(
    LayoutConstraintSchema.annotate({
      description: 'Horizontal and vertical layout constraints for node.',
    }),
  ),
  relativeTransform: Schema.optionalKey(
    TransformSchema.annotate({
      description:
        'The top two rows of a matrix that represents the 2D transform of this node relative to its parent. The bottom row of the matrix is implicitly always (0, 0, 1). Use to transform coordinates in geometry. Only present if `geometry=paths` is passed.',
    }),
  ),
  size: Schema.optionalKey(
    VectorSchema.annotate({
      description:
        'Width and height of element. This is different from the width and height of the bounding box in that the absolute bounding box represents the element after scaling and rotation. Only present if `geometry=paths` is passed.',
    }),
  ),
  layoutAlign: Schema.optionalKey(
    Schema.Literals(['INHERIT', 'STRETCH', 'MIN', 'CENTER', 'MAX']).annotate({
      description:
        '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
    }),
  ),
  layoutGrow: Schema.Literals([0, 1])
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
    }),
  layoutPositioning: Schema.Literals(['AUTO', 'ABSOLUTE'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
    }),
  minWidth: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  }),
  maxWidth: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  }),
  minHeight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  }),
  maxHeight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  }),
  layoutSizingHorizontal: Schema.optionalKey(
    Schema.Literals(['FIXED', 'HUG', 'FILL']).annotate({
      description:
        'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
    }),
  ),
  layoutSizingVertical: Schema.optionalKey(
    Schema.Literals(['FIXED', 'HUG', 'FILL']).annotate({
      description:
        'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
    }),
  ),
  gridRowCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridColumnCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridRowGap: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  }),
  gridColumnGap: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  }),
  gridColumnsSizing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridRowsSizing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridChildHorizontalAlign: Schema.optionalKey(
    Schema.Literals(['AUTO', 'MIN', 'CENTER', 'MAX']).annotate({
      description:
        'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridChildVerticalAlign: Schema.optionalKey(
    Schema.Literals(['AUTO', 'MIN', 'CENTER', 'MAX']).annotate({
      description:
        'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridRowSpan: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  }),
  gridColumnSpan: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  }),
  gridRowAnchorIndex: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  }),
  gridColumnAnchorIndex: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate(
    {
      description:
        'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    },
  ),
})

export type HasLayoutTrait = Schema.Schema.Type<typeof HasLayoutTraitSchema>

export const RGBASchema = Schema.Struct({
  r: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Red channel value, between 0 and 1.',
  }),
  g: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Green channel value, between 0 and 1.',
  }),
  b: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Blue channel value, between 0 and 1.',
  }),
  a: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Alpha channel value, between 0 and 1.',
  }),
}).annotate({ description: 'An RGBA color' })

export type RGBA = Schema.Schema.Type<typeof RGBASchema>

export const BasePaintSchema = Schema.Struct({
  visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is the paint enabled?',
  }),
  opacity: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
    }),
  blendMode: BlendModeSchema.annotate({
    description: 'How this node blends with nodes behind it in the scene',
  }),
})

export type BasePaint = Schema.Schema.Type<typeof BasePaintSchema>

export const SolidPaintSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('SOLID').annotate({
      description:
        'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
    }),
    color: RGBASchema.annotate({ description: 'Solid color of the paint' }),
    boundVariables: Schema.optionalKey(
      Schema.Struct({ color: Schema.optionalKey(VariableAliasSchema) }).annotate({
        description: 'The variables bound to a particular field on this paint',
      }),
    ),
  }).annotate({ description: 'A solid color' })
  const M1 = BasePaintSchema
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
})()

export type SolidPaint = Schema.Schema.Type<typeof SolidPaintSchema>

export const ColorStopSchema = Schema.Struct({
  position: Schema.Number.annotate({
    description: 'Value between 0 and 1 representing position along gradient axis.',
  }),
  color: RGBASchema.annotate({ description: 'Color attached to corresponding position.' }),
  boundVariables: Schema.optionalKey(
    Schema.Struct({ color: Schema.optionalKey(VariableAliasSchema) }).annotate({
      description: 'The variables bound to a particular gradient stop',
    }),
  ),
}).annotate({
  description:
    'A single color stop with its position along the gradient axis, color, and bound variables if any',
})

export type ColorStop = Schema.Schema.Type<typeof ColorStopSchema>

export const GradientPaintSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literals([
      'GRADIENT_LINEAR',
      'GRADIENT_RADIAL',
      'GRADIENT_ANGULAR',
      'GRADIENT_DIAMOND',
    ]).annotate({
      description:
        "The string literal representing the paint's type. Always check the `type` before reading other properties.",
    }),
    gradientHandlePositions: Schema.Array(VectorSchema).annotate({
      description:
        'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
    }),
    gradientStops: Schema.Array(ColorStopSchema).annotate({
      description:
        'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
    }),
  }).annotate({ description: 'A gradient' })
  const M1 = BasePaintSchema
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
})()

export type GradientPaint = Schema.Schema.Type<typeof GradientPaintSchema>

export const ImageFiltersSchema = Schema.Struct({
  exposure: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  contrast: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  saturation: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  temperature: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  tint: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  highlights: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  shadows: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
}).annotate({ description: 'Image filters to apply to the node.' })

export type ImageFilters = Schema.Schema.Type<typeof ImageFiltersSchema>

export const ImagePaintSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('IMAGE').annotate({
      description:
        'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
    }),
    scaleMode: Schema.Literals(['FILL', 'FIT', 'TILE', 'STRETCH']).annotate({
      description: 'Image scaling mode.',
    }),
    imageRef: Schema.String.annotate({
      description:
        'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
    }),
    imageTransform: Schema.optionalKey(
      TransformSchema.annotate({
        description:
          'Affine transform applied to the image, only present if `scaleMode` is `STRETCH`',
      }),
    ),
    scalingFactor: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
      }),
    ),
    filters: Schema.optionalKey(
      ImageFiltersSchema.annotate({
        description:
          'Defines what image filters have been applied to this paint, if any. If this property is not defined, no filters have been applied.',
      }),
    ),
    rotation: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'Image rotation, in degrees.',
    }),
    gifRef: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
      }),
    ),
  }).annotate({ description: 'An image' })
  const M1 = BasePaintSchema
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
})()

export type ImagePaint = Schema.Schema.Type<typeof ImagePaintSchema>

export const PatternPaintSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('PATTERN').annotate({
      description:
        'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
    }),
    sourceNodeId: Schema.String.annotate({
      description: 'The node id of the source node for the pattern',
    }),
    tileType: Schema.Literals([
      'RECTANGULAR',
      'HORIZONTAL_HEXAGONAL',
      'VERTICAL_HEXAGONAL',
    ]).annotate({ description: 'The tile type for the pattern' }),
    scalingFactor: Schema.Number.annotate({ description: 'The scaling factor for the pattern' }),
    spacing: VectorSchema.annotate({ description: 'The spacing for the pattern' }),
    horizontalAlignment: Schema.Literals(['START', 'CENTER', 'END']).annotate({
      description: 'The horizontal alignment for the pattern',
    }),
    verticalAlignment: Schema.Literals(['START', 'CENTER', 'END']).annotate({
      description: 'The vertical alignment for the pattern',
    }),
  }).annotate({ description: 'A pattern' })
  const M1 = BasePaintSchema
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
})()

export type PatternPaint = Schema.Schema.Type<typeof PatternPaintSchema>

export const PaintSchema = Schema.Union([
  SolidPaintSchema,
  GradientPaintSchema,
  ImagePaintSchema,
  PatternPaintSchema,
])

export type Paint = Schema.Schema.Type<typeof PaintSchema>

export const MinimalFillsTraitSchema = Schema.Struct({
  fills: Schema.Array(PaintSchema).annotate({
    description: 'An array of fill paints applied to the node.',
  }),
  styles: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
    }),
  ),
})

export type MinimalFillsTrait = Schema.Schema.Type<typeof MinimalFillsTraitSchema>

export const MinimalStrokesTraitSchema = Schema.Struct({
  strokes: Schema.optionalKey(
    Schema.Array(PaintSchema).annotate({
      description: 'An array of stroke paints applied to the node.',
    }),
  ),
  strokeWeight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: 'The weight of strokes on the node.',
  }),
  strokeAlign: Schema.optionalKey(
    Schema.Literals(['INSIDE', 'OUTSIDE', 'CENTER']).annotate({
      description:
        'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
    }),
  ),
  strokeJoin: Schema.Literals(['MITER', 'BEVEL', 'ROUND'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('MITER')))
    .annotate({
      description:
        'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
    }),
  strokeDashes: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
    }),
  ),
})

export type MinimalStrokesTrait = Schema.Schema.Type<typeof MinimalStrokesTraitSchema>

export const PaintOverrideSchema = Schema.Struct({
  fills: Schema.optionalKey(
    Schema.Array(PaintSchema).annotate({ description: 'Paints applied to characters.' }),
  ),
  inheritFillStyleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of style node, if any, that this inherits fill data from.',
    }),
  ),
}).annotate({ description: 'Paint metadata to override default paints.' })

export type PaintOverride = Schema.Schema.Type<typeof PaintOverrideSchema>

export const PathSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'A series of path commands that encodes how to draw the path.',
  }),
  windingRule: Schema.Literals(['NONZERO', 'EVENODD']).annotate({
    description:
      'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
  }),
  overrideID: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
    }),
  ),
}).annotate({ description: 'Defines a single path' })

export type Path = Schema.Schema.Type<typeof PathSchema>

export const HasGeometryTraitSchema = (() => {
  const M0 = MinimalFillsTraitSchema
  const M1 = MinimalStrokesTraitSchema
  const M2 = Schema.Struct({
    fillOverrideTable: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Union([PaintOverrideSchema, Schema.Null])).annotate({
        description:
          'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
      }),
    ),
    fillGeometry: Schema.optionalKey(
      Schema.Array(PathSchema).annotate({
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
      }),
    ),
    strokeGeometry: Schema.optionalKey(
      Schema.Array(PathSchema).annotate({
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
      }),
    ),
    strokeCap: Schema.Literals([
      'NONE',
      'ROUND',
      'SQUARE',
      'LINE_ARROW',
      'TRIANGLE_ARROW',
      'DIAMOND_FILLED',
      'CIRCLE_FILLED',
      'TRIANGLE_FILLED',
      'WASHI_TAPE_1',
      'WASHI_TAPE_2',
      'WASHI_TAPE_3',
      'WASHI_TAPE_4',
      'WASHI_TAPE_5',
      'WASHI_TAPE_6',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
      .annotate({ description: 'A string enum describing the end caps of vector paths.' }),
    strokeMiterAngle: Schema.Number.pipe(
      Schema.withDecodingDefault(Effect.succeed(28.96)),
    ).annotate({
      description:
        'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
    }),
  })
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

export type HasGeometryTrait = Schema.Schema.Type<typeof HasGeometryTraitSchema>

export const ConstraintSchema = Schema.Struct({
  type: Schema.Literals(['SCALE', 'WIDTH', 'HEIGHT']).annotate({
    description:
      'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
  }),
  value: Schema.Number.annotate({ description: 'See type property for effect of this field.' }),
}).annotate({ description: 'Sizing constraint for exports.' })

export type Constraint = Schema.Schema.Type<typeof ConstraintSchema>

export const ExportSettingSchema = Schema.Struct({
  suffix: Schema.String,
  format: Schema.Literals(['JPG', 'PNG', 'SVG', 'PDF']),
  constraint: ConstraintSchema,
}).annotate({ description: 'An export setting.' })

export type ExportSetting = Schema.Schema.Type<typeof ExportSettingSchema>

export const HasExportSettingsTraitSchema = Schema.Struct({
  exportSettings: Schema.optionalKey(
    Schema.Array(ExportSettingSchema).annotate({
      description: 'An array of export settings representing images to export from the node.',
    }),
  ),
})

export type HasExportSettingsTrait = Schema.Schema.Type<typeof HasExportSettingsTraitSchema>

export const BaseShadowEffectSchema = Schema.Struct({
  color: RGBASchema.annotate({ description: 'The color of the shadow' }),
  blendMode: BlendModeSchema.annotate({ description: 'Blend mode of the shadow' }),
  offset: VectorSchema.annotate({
    description: 'How far the shadow is projected in the x and y directions',
  }),
  radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Radius of the blur effect (applies to shadows as well)',
  }),
  spread: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
  }),
  visible: Schema.Boolean.annotate({ description: 'Whether this shadow is visible.' }),
  boundVariables: Schema.optionalKey(
    Schema.Struct({
      radius: Schema.optionalKey(VariableAliasSchema),
      spread: Schema.optionalKey(VariableAliasSchema),
      color: Schema.optionalKey(VariableAliasSchema),
      offsetX: Schema.optionalKey(VariableAliasSchema),
      offsetY: Schema.optionalKey(VariableAliasSchema),
    }).annotate({ description: 'The variables bound to a particular field on this shadow effect' }),
  ),
}).annotate({ description: 'Base properties shared by all shadow effects' })

export type BaseShadowEffect = Schema.Schema.Type<typeof BaseShadowEffectSchema>

export const DropShadowEffectSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('DROP_SHADOW').annotate({
      description:
        "A string literal representing the effect's type. Always check the type before reading other properties.",
    }),
    showShadowBehindNode: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Whether to show the shadow behind translucent or transparent pixels',
    }),
  }).annotate({ description: 'A drop shadow effect' })
  const M1 = BaseShadowEffectSchema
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
})()

export type DropShadowEffect = Schema.Schema.Type<typeof DropShadowEffectSchema>

export const InnerShadowEffectSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('INNER_SHADOW').annotate({
        description:
          "A string literal representing the effect's type. Always check the type before reading other properties.",
      }),
    ),
  }).annotate({ description: 'An inner shadow effect' })
  const M1 = BaseShadowEffectSchema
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
})()

export type InnerShadowEffect = Schema.Schema.Type<typeof InnerShadowEffectSchema>

export const BaseBlurEffectSchema = Schema.Struct({
  type: Schema.Literals(['LAYER_BLUR', 'BACKGROUND_BLUR']).annotate({
    description:
      "A string literal representing the effect's type. Always check the type before reading other properties.",
  }),
  visible: Schema.Boolean.annotate({ description: 'Whether this blur is active.' }),
  radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Radius of the blur effect',
  }),
  boundVariables: Schema.optionalKey(
    Schema.Struct({ radius: Schema.optionalKey(VariableAliasSchema) }).annotate({
      description: 'The variables bound to a particular field on this blur effect',
    }),
  ),
}).annotate({ description: 'Base properties shared by all blur effects' })

export type BaseBlurEffect = Schema.Schema.Type<typeof BaseBlurEffectSchema>

export const NormalBlurEffectSchema = (() => {
  const M0 = Schema.Struct({
    blurType: Schema.optionalKey(
      Schema.Literal('NORMAL').annotate({
        description:
          "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
      }),
    ),
  }).annotate({ description: 'A normal blur effect' })
  const M1 = BaseBlurEffectSchema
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
})()

export type NormalBlurEffect = Schema.Schema.Type<typeof NormalBlurEffectSchema>

export const ProgressiveBlurEffectSchema = (() => {
  const M0 = Schema.Struct({
    blurType: Schema.Literal('PROGRESSIVE').annotate({
      description:
        "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
    }),
    startRadius: Schema.Number.annotate({
      description: 'The starting radius of the progressive blur',
    }),
    startOffset: VectorSchema.annotate({
      description: 'The starting offset of the progressive blur',
    }),
    endOffset: VectorSchema.annotate({ description: 'The ending offset of the progressive blur' }),
  }).annotate({ description: 'A progressive blur effect' })
  const M1 = BaseBlurEffectSchema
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
})()

export type ProgressiveBlurEffect = Schema.Schema.Type<typeof ProgressiveBlurEffectSchema>

export const BlurEffectSchema = Schema.Union([NormalBlurEffectSchema, ProgressiveBlurEffectSchema])

export type BlurEffect = Schema.Schema.Type<typeof BlurEffectSchema>

export const TextureEffectSchema = Schema.Struct({
  type: Schema.Literal('TEXTURE').annotate({
    description:
      "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
  }),
  visible: Schema.Boolean.annotate({ description: 'Whether the texture effect is visible.' }),
  noiseSize: Schema.Number.annotate({ description: 'The size of the texture effect' }),
  radius: Schema.Number.annotate({ description: 'The radius of the texture effect' }),
  clipToShape: Schema.Boolean.annotate({
    description: 'Whether the texture is clipped to the shape',
  }),
}).annotate({ description: 'A texture effect' })

export type TextureEffect = Schema.Schema.Type<typeof TextureEffectSchema>

export const BaseNoiseEffectSchema = Schema.Struct({
  type: Schema.Literal('NOISE').annotate({
    description:
      "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
  }),
  color: RGBASchema.annotate({ description: 'The color of the noise effect' }),
  visible: Schema.Boolean.annotate({ description: 'Whether the noise effect is visible.' }),
  blendMode: BlendModeSchema.annotate({ description: 'Blend mode of the noise effect' }),
  noiseSize: Schema.Number.annotate({ description: 'The size of the noise effect' }),
  density: Schema.Number.annotate({ description: 'The density of the noise effect' }),
}).annotate({ description: 'A noise effect' })

export type BaseNoiseEffect = Schema.Schema.Type<typeof BaseNoiseEffectSchema>

export const MonotoneNoiseEffectSchema = (() => {
  const M0 = Schema.Struct({
    noiseType: Schema.Literal('MONOTONE').annotate({
      description: "The string literal 'MONOTONE' representing the noise type.",
    }),
  }).annotate({ description: 'A monotone noise effect' })
  const M1 = BaseNoiseEffectSchema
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
})()

export type MonotoneNoiseEffect = Schema.Schema.Type<typeof MonotoneNoiseEffectSchema>

export const MultitoneNoiseEffectSchema = (() => {
  const M0 = Schema.Struct({
    noiseType: Schema.Literal('MULTITONE').annotate({
      description: "The string literal 'MULTITONE' representing the noise type.",
    }),
    opacity: Schema.Number.annotate({ description: 'The opacity of the noise effect' }),
  }).annotate({ description: 'A multitone noise effect' })
  const M1 = BaseNoiseEffectSchema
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
})()

export type MultitoneNoiseEffect = Schema.Schema.Type<typeof MultitoneNoiseEffectSchema>

export const DuotoneNoiseEffectSchema = (() => {
  const M0 = Schema.Struct({
    noiseType: Schema.Literal('DUOTONE').annotate({
      description: "The string literal 'DUOTONE' representing the noise type.",
    }),
    secondaryColor: RGBASchema.annotate({ description: 'The secondary color of the noise effect' }),
  }).annotate({ description: 'A duotone noise effect' })
  const M1 = BaseNoiseEffectSchema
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
})()

export type DuotoneNoiseEffect = Schema.Schema.Type<typeof DuotoneNoiseEffectSchema>

export const NoiseEffectSchema = Schema.Union([
  MonotoneNoiseEffectSchema,
  MultitoneNoiseEffectSchema,
  DuotoneNoiseEffectSchema,
])

export type NoiseEffect = Schema.Schema.Type<typeof NoiseEffectSchema>

export const EffectSchema = Schema.Union([
  (() => {
    const M0 = DropShadowEffectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('DROP_SHADOW') })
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
  })(),
  (() => {
    const M0 = InnerShadowEffectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('INNER_SHADOW') })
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
  })(),
  (() => {
    const M0 = BlurEffectSchema
    const M1 = Schema.Struct({ type: Schema.Literals(['LAYER_BLUR', 'BACKGROUND_BLUR']) })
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
  })(),
  (() => {
    const M0 = TextureEffectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TEXTURE') })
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
  })(),
  (() => {
    const M0 = NoiseEffectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('NOISE') })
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
  })(),
])

export type EffectType = Schema.Schema.Type<typeof EffectSchema>

export const HasEffectsTraitSchema = Schema.Struct({
  effects: Schema.Array(EffectSchema).annotate({
    description: 'An array of effects attached to this node (see effects section for more details)',
  }),
})

export type HasEffectsTrait = Schema.Schema.Type<typeof HasEffectsTraitSchema>

export const HasMaskTraitSchema = Schema.Struct({
  isMask: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Does this node mask sibling nodes in front of it?',
  }),
  maskType: Schema.optionalKey(
    Schema.Literals(['ALPHA', 'VECTOR', 'LUMINANCE']).annotate({
      description:
        "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
    }),
  ),
  isMaskOutline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
    jsonSchemaDeprecated: true,
  }),
})

export type HasMaskTrait = Schema.Schema.Type<typeof HasMaskTraitSchema>

export const EasingTypeSchema = Schema.Literals([
  'EASE_IN',
  'EASE_OUT',
  'EASE_IN_AND_OUT',
  'LINEAR',
  'EASE_IN_BACK',
  'EASE_OUT_BACK',
  'EASE_IN_AND_OUT_BACK',
  'CUSTOM_CUBIC_BEZIER',
  'GENTLE',
  'QUICK',
  'BOUNCY',
  'SLOW',
  'CUSTOM_SPRING',
]).annotate({
  description:
    "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
})

export type EasingType = Schema.Schema.Type<typeof EasingTypeSchema>

export const AfterTimeoutTriggerSchema = Schema.Struct({
  type: Schema.Literal('AFTER_TIMEOUT'),
  timeout: Schema.Number,
})

export type AfterTimeoutTrigger = Schema.Schema.Type<typeof AfterTimeoutTriggerSchema>

export const OnKeyDownTriggerSchema = Schema.Struct({
  type: Schema.Literal('ON_KEY_DOWN'),
  device: Schema.Literals(['KEYBOARD', 'XBOX_ONE', 'PS4', 'SWITCH_PRO', 'UNKNOWN_CONTROLLER']),
  keyCodes: Schema.Array(Schema.Number),
})

export type OnKeyDownTrigger = Schema.Schema.Type<typeof OnKeyDownTriggerSchema>

export const OnMediaHitTriggerSchema = Schema.Struct({
  type: Schema.Literal('ON_MEDIA_HIT'),
  mediaHitTime: Schema.Number,
})

export type OnMediaHitTrigger = Schema.Schema.Type<typeof OnMediaHitTriggerSchema>

export const TriggerSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literals(['ON_CLICK', 'ON_HOVER', 'ON_PRESS', 'ON_DRAG']) }),
  AfterTimeoutTriggerSchema,
  Schema.Struct({
    type: Schema.Literals(['MOUSE_ENTER', 'MOUSE_LEAVE', 'MOUSE_UP', 'MOUSE_DOWN']),
    delay: Schema.Number,
    deprecatedVersion: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
      }),
    ),
  }),
  OnKeyDownTriggerSchema,
  OnMediaHitTriggerSchema,
  Schema.Struct({ type: Schema.Literal('ON_MEDIA_END') }),
]).annotate({
  description:
    'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
})

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const OpenURLActionSchema = Schema.Struct({
  type: Schema.Literal('URL'),
  url: Schema.String,
}).annotate({ description: 'An action that opens a URL.' })

export type OpenURLAction = Schema.Schema.Type<typeof OpenURLActionSchema>

export const UpdateMediaRuntimeActionSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('UPDATE_MEDIA_RUNTIME'),
    destinationId: Schema.NullOr(Schema.String),
    mediaAction: Schema.Literals([
      'PLAY',
      'PAUSE',
      'TOGGLE_PLAY_PAUSE',
      'MUTE',
      'UNMUTE',
      'TOGGLE_MUTE_UNMUTE',
    ]),
  }).annotate({
    description:
      'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
  }),
  Schema.Struct({
    type: Schema.Literal('UPDATE_MEDIA_RUNTIME'),
    destinationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mediaAction: Schema.Literals(['SKIP_FORWARD', 'SKIP_BACKWARD']),
    amountToSkip: Schema.Number,
  }).annotate({
    description:
      'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
  }),
  Schema.Struct({
    type: Schema.Literal('UPDATE_MEDIA_RUNTIME'),
    destinationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mediaAction: Schema.Literal('SKIP_TO'),
    newTimestamp: Schema.Number,
  }).annotate({
    description:
      'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
  }),
]).annotate({
  description:
    'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
})

export type UpdateMediaRuntimeAction = Schema.Schema.Type<typeof UpdateMediaRuntimeActionSchema>

export const VariableDataTypeSchema = Schema.Literals([
  'BOOLEAN',
  'FLOAT',
  'STRING',
  'COLOR',
  'VARIABLE_ALIAS',
  'EXPRESSION',
]).annotate({ description: 'Defines the types of data a VariableData object can hold' })

export type VariableDataType = Schema.Schema.Type<typeof VariableDataTypeSchema>

export const VariableResolvedDataTypeSchema = Schema.Literals([
  'BOOLEAN',
  'FLOAT',
  'STRING',
  'COLOR',
]).annotate({ description: 'Defines the types of data a VariableData object can eventually equal' })

export type VariableResolvedDataType = Schema.Schema.Type<typeof VariableResolvedDataTypeSchema>

export const RGBSchema = Schema.Struct({
  r: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Red channel value, between 0 and 1.',
  }),
  g: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Green channel value, between 0 and 1.',
  }),
  b: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
    description: 'Blue channel value, between 0 and 1.',
  }),
}).annotate({ description: 'An RGB color' })

export type RGB = Schema.Schema.Type<typeof RGBSchema>

export const ExpressionFunctionSchema = Schema.Literals([
  'ADDITION',
  'SUBTRACTION',
  'MULTIPLICATION',
  'DIVISION',
  'EQUALS',
  'NOT_EQUAL',
  'LESS_THAN',
  'LESS_THAN_OR_EQUAL',
  'GREATER_THAN',
  'GREATER_THAN_OR_EQUAL',
  'AND',
  'OR',
  'VAR_MODE_LOOKUP',
  'NEGATE',
  'NOT',
]).annotate({ description: 'Defines the list of operators available to use in an Expression.' })

export type ExpressionFunction = Schema.Schema.Type<typeof ExpressionFunctionSchema>

type VariableDataType2 = {
  type?: Schema.Schema.Type<typeof VariableDataTypeSchema>
  resolvedType?: Schema.Schema.Type<typeof VariableResolvedDataTypeSchema>
  value?:
    | boolean
    | number
    | string
    | Schema.Schema.Type<typeof RGBSchema>
    | Schema.Schema.Type<typeof RGBASchema>
    | Schema.Schema.Type<typeof VariableAliasSchema>
    | Schema.Schema.Type<typeof ExpressionSchema>
}

export const VariableDataSchema: Schema.Codec<VariableDataType2, unknown> = Schema.Struct({
  type: Schema.optionalKey(VariableDataTypeSchema),
  resolvedType: Schema.optionalKey(VariableResolvedDataTypeSchema),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean,
      Schema.Number,
      Schema.String,
      RGBSchema,
      RGBASchema,
      VariableAliasSchema,
      Schema.suspend(() => ExpressionSchema),
    ]),
  ),
}).annotate({ description: 'A value to set a variable to during prototyping.' })

export type VariableData = Schema.Schema.Type<typeof VariableDataSchema>

type ExpressionType = {
  expressionFunction: Schema.Schema.Type<typeof ExpressionFunctionSchema>
  expressionArguments: readonly Schema.Schema.Type<typeof VariableDataSchema>[]
}

export const ExpressionSchema: Schema.Codec<ExpressionType, unknown> = Schema.Struct({
  expressionFunction: ExpressionFunctionSchema,
  expressionArguments: Schema.Array(Schema.suspend(() => VariableDataSchema)),
}).annotate({
  description:
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
})

export type Expression = Schema.Schema.Type<typeof ExpressionSchema>

export const SetVariableActionSchema = Schema.Struct({
  type: Schema.Literal('SET_VARIABLE'),
  variableId: Schema.NullOr(Schema.String),
  variableValue: Schema.optionalKey(VariableDataSchema),
}).annotate({ description: 'Sets a variable to a specific value.' })

export type SetVariableAction = Schema.Schema.Type<typeof SetVariableActionSchema>

export const SetVariableModeActionSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('SET_VARIABLE_MODE'),
    variableCollectionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    variableModeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      ['variableId', 'variableMode'].every((key) => Object.hasOwn(input, key)),
    ),
  )
  .annotate({ description: 'Sets a variable to a specific mode.' })

export type SetVariableModeAction = Schema.Schema.Type<typeof SetVariableModeActionSchema>

export const NavigationSchema = Schema.Literals([
  'NAVIGATE',
  'SWAP',
  'OVERLAY',
  'SCROLL_TO',
  'CHANGE_TO',
]).annotate({
  description:
    'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
})

export type Navigation = Schema.Schema.Type<typeof NavigationSchema>

export const EasingSchema = Schema.Struct({
  type: EasingTypeSchema.annotate({ description: 'The type of easing curve.' }),
  easingFunctionCubicBezier: Schema.optionalKey(
    Schema.Struct({
      x1: Schema.Number.annotate({ description: 'The x component of the first control point.' }),
      y1: Schema.Number.annotate({ description: 'The y component of the first control point.' }),
      x2: Schema.Number.annotate({ description: 'The x component of the second control point.' }),
      y2: Schema.Number.annotate({ description: 'The y component of the second control point.' }),
    }).annotate({ description: 'A cubic bezier curve that defines the easing.' }),
  ),
  easingFunctionSpring: Schema.optionalKey(
    Schema.Struct({
      mass: Schema.Number,
      stiffness: Schema.Number,
      damping: Schema.Number,
    }).annotate({ description: 'A spring function that defines the easing.' }),
  ),
}).annotate({ description: 'Describes an easing curve.' })

export type Easing = Schema.Schema.Type<typeof EasingSchema>

export const SimpleTransitionSchema = Schema.Struct({
  type: Schema.Literals(['DISSOLVE', 'SMART_ANIMATE', 'SCROLL_ANIMATE']),
  duration: Schema.Number.annotate({
    description: 'The duration of the transition in milliseconds.',
  }),
  easing: EasingSchema.annotate({ description: 'The easing curve of the transition.' }),
}).annotate({ description: 'Describes an animation used when navigating in a prototype.' })

export type SimpleTransition = Schema.Schema.Type<typeof SimpleTransitionSchema>

export const DirectionalTransitionSchema = Schema.Struct({
  type: Schema.Literals(['MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT']),
  direction: Schema.Literals(['LEFT', 'RIGHT', 'TOP', 'BOTTOM']),
  duration: Schema.Number.annotate({
    description: 'The duration of the transition in milliseconds.',
  }),
  easing: EasingSchema.annotate({ description: 'The easing curve of the transition.' }),
  matchLayers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
    }),
  ),
}).annotate({ description: 'Describes an animation used when navigating in a prototype.' })

export type DirectionalTransition = Schema.Schema.Type<typeof DirectionalTransitionSchema>

export const TransitionSchema = Schema.Union([SimpleTransitionSchema, DirectionalTransitionSchema])

export type Transition = Schema.Schema.Type<typeof TransitionSchema>

export const NodeActionSchema = Schema.Struct({
  type: Schema.Literal('NODE'),
  destinationId: Schema.NullOr(Schema.String),
  navigation: NavigationSchema,
  transition: Schema.Union([TransitionSchema, Schema.Null]),
  preserveScrollPosition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
    }),
  ),
  overlayRelativePosition: Schema.optionalKey(
    VectorSchema.annotate({
      description:
        'Applicable only when `navigation` is `"OVERLAY"` and the destination is a frame with `overlayPosition` equal to `"MANUAL"`. This value represents the offset by which the overlay is opened relative to this node.',
    }),
  ),
  resetVideoPosition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
    }),
  ),
  resetScrollPosition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
    }),
  ),
  resetInteractiveComponents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
    }),
  ),
}).annotate({ description: 'An action that navigates to a specific node in the Figma viewer.' })

export type NodeAction = Schema.Schema.Type<typeof NodeActionSchema>

type ActionType =
  | { type: 'BACK' | 'CLOSE' }
  | Schema.Schema.Type<typeof OpenURLActionSchema>
  | Schema.Schema.Type<typeof UpdateMediaRuntimeActionSchema>
  | Schema.Schema.Type<typeof SetVariableActionSchema>
  | Schema.Schema.Type<typeof SetVariableModeActionSchema>
  | Schema.Schema.Type<typeof ConditionalActionSchema>
  | Schema.Schema.Type<typeof NodeActionSchema>

export const ActionSchema: Schema.Codec<ActionType, unknown> = Schema.Union([
  Schema.Struct({ type: Schema.Literals(['BACK', 'CLOSE']) }),
  OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema,
  SetVariableModeActionSchema,
  Schema.suspend(() => ConditionalActionSchema),
  NodeActionSchema,
]).annotate({ description: 'An action that is performed when a trigger is activated.' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

type ConditionalActionType = {
  type: 'CONDITIONAL'
  conditionalBlocks: readonly Schema.Schema.Type<typeof ConditionalBlockSchema>[]
}

export const ConditionalActionSchema: Schema.Codec<ConditionalActionType, unknown> = Schema.Struct({
  type: Schema.Literal('CONDITIONAL'),
  conditionalBlocks: Schema.Array(Schema.suspend(() => ConditionalBlockSchema)),
}).annotate({
  description:
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
})

export type ConditionalAction = Schema.Schema.Type<typeof ConditionalActionSchema>

type ConditionalBlockType = {
  condition?: Schema.Schema.Type<typeof VariableDataSchema>
  actions: readonly Schema.Schema.Type<typeof ActionSchema>[]
}

export const ConditionalBlockSchema: Schema.Codec<ConditionalBlockType, unknown> = Schema.Struct({
  condition: Schema.optionalKey(VariableDataSchema),
  actions: Schema.Array(Schema.suspend(() => ActionSchema)),
}).annotate({
  description:
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
})

export type ConditionalBlock = Schema.Schema.Type<typeof ConditionalBlockSchema>

export const InteractionSchema = Schema.Struct({
  trigger: Schema.Union([TriggerSchema, Schema.Null]).annotate({
    description: 'The user event that initiates the interaction.',
  }),
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description: 'The actions that are performed when the trigger is activated.',
    }),
  ),
}).annotate({
  description: 'An interaction in the Figma viewer, containing a trigger and one or more actions.',
})

export type Interaction = Schema.Schema.Type<typeof InteractionSchema>

export const TransitionSourceTraitSchema = Schema.Struct({
  transitionNodeID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Node ID of node to transition to in prototyping' }),
  ),
  transitionDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
    }),
  ),
  transitionEasing: Schema.optionalKey(
    EasingTypeSchema.annotate({
      description: 'The easing curve used in the prototyping transition on this node.',
    }),
  ),
  interactions: Schema.optionalKey(
    Schema.Array(
      InteractionSchema.annotate({
        description:
          'An array of the interactions on this node, each containing a trigger and one or more actions.',
      }),
    ),
  ),
})

export type TransitionSourceTrait = Schema.Schema.Type<typeof TransitionSourceTraitSchema>

export const LayoutGridSchema = Schema.Struct({
  pattern: Schema.Literals(['COLUMNS', 'ROWS', 'GRID']).annotate({
    description:
      'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
  }),
  sectionSize: Schema.Number.annotate({
    description: 'Width of column grid or height of row grid or square grid spacing.',
  }),
  visible: Schema.Boolean.annotate({ description: 'Is the grid currently visible?' }),
  color: RGBASchema.annotate({ description: 'Color of the grid' }),
  alignment: Schema.Literals(['MIN', 'MAX', 'STRETCH', 'CENTER']).annotate({
    description:
      'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
  }),
  gutterSize: Schema.Number.annotate({ description: 'Spacing in between columns and rows' }),
  offset: Schema.Number.annotate({ description: 'Spacing before the first column or row' }),
  count: Schema.Number.annotate({ description: 'Number of columns or rows' }),
  boundVariables: Schema.optionalKey(
    Schema.Struct({
      gutterSize: Schema.optionalKey(VariableAliasSchema),
      numSections: Schema.optionalKey(VariableAliasSchema),
      sectionSize: Schema.optionalKey(VariableAliasSchema),
      offset: Schema.optionalKey(VariableAliasSchema),
    }).annotate({ description: 'The variables bound to a particular field on this layout grid' }),
  ),
}).annotate({ description: 'Guides to align and place objects within a frames.' })

export type LayoutGrid = Schema.Schema.Type<typeof LayoutGridSchema>

export const HasFramePropertiesTraitSchema = Schema.Struct({
  clipsContent: Schema.Boolean.annotate({
    description: 'Whether or not this node clip content outside of its bounds',
  }),
  background: Schema.optionalKey(
    Schema.Array(PaintSchema).annotate({
      description:
        'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  backgroundColor: Schema.optionalKey(
    RGBASchema.annotate({
      description:
        'Background color of the node. This is deprecated, as frames now support more than a solid color as a background. Please use the `fills` field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  layoutGrids: Schema.optionalKey(
    Schema.Array(LayoutGridSchema).annotate({
      description:
        'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
    }),
  ),
  overflowDirection: Schema.Literals([
    'HORIZONTAL_SCROLLING',
    'VERTICAL_SCROLLING',
    'HORIZONTAL_AND_VERTICAL_SCROLLING',
    'NONE',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
    .annotate({
      description: 'Whether a node has primary axis scrolling, horizontal or vertical.',
    }),
  layoutMode: Schema.Literals(['NONE', 'HORIZONTAL', 'VERTICAL', 'GRID'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
    .annotate({ description: 'Whether this layer uses auto-layout to position its children.' }),
  primaryAxisSizingMode: Schema.Literals(['FIXED', 'AUTO'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    }),
  counterAxisSizingMode: Schema.Literals(['FIXED', 'AUTO'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    }),
  primaryAxisAlignItems: Schema.Literals(['MIN', 'CENTER', 'MAX', 'SPACE_BETWEEN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('MIN')))
    .annotate({
      description:
        "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
    }),
  counterAxisAlignItems: Schema.Literals(['MIN', 'CENTER', 'MAX', 'BASELINE'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('MIN')))
    .annotate({
      description:
        "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
    }),
  paddingLeft: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
  }),
  paddingRight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
  }),
  paddingTop: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
  }),
  paddingBottom: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
  }),
  itemSpacing: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
  }),
  itemReverseZIndex: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
  }),
  strokesIncludedInLayout: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
  }),
  layoutWrap: Schema.optionalKey(
    Schema.Literals(['NO_WRAP', 'WRAP']).annotate({
      description: 'Whether this auto-layout frame has wrapping enabled.',
    }),
  ),
  counterAxisSpacing: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
    }),
  ),
  counterAxisAlignContent: Schema.Literals(['AUTO', 'SPACE_BETWEEN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
    }),
})

export type HasFramePropertiesTrait = Schema.Schema.Type<typeof HasFramePropertiesTraitSchema>

export const CornerTraitSchema = Schema.Struct({
  cornerRadius: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Radius of each corner if a single radius is set for all corners',
  }),
  cornerSmoothing: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
    }),
  ),
  rectangleCornerRadii: Schema.optionalKey(
    Schema.Array(Schema.Number)
      .check(Schema.isBetweenLength(4, 4))
      .annotate({
        description:
          'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
      }),
  ),
})

export type CornerTrait = Schema.Schema.Type<typeof CornerTraitSchema>

export const StrokeWeightsSchema = Schema.Struct({
  top: Schema.Number.annotate({ description: 'The top stroke weight.' }),
  right: Schema.Number.annotate({ description: 'The right stroke weight.' }),
  bottom: Schema.Number.annotate({ description: 'The bottom stroke weight.' }),
  left: Schema.Number.annotate({ description: 'The left stroke weight.' }),
}).annotate({ description: 'Individual stroke weights' })

export type StrokeWeights = Schema.Schema.Type<typeof StrokeWeightsSchema>

export const IndividualStrokesTraitSchema = Schema.Struct({
  individualStrokeWeights: Schema.optionalKey(
    StrokeWeightsSchema.annotate({
      description:
        'An object including the top, bottom, left, and right stroke weights. Only returned if individual stroke weights are used.',
    }),
  ),
})

export type IndividualStrokesTrait = Schema.Schema.Type<typeof IndividualStrokesTraitSchema>

export const VariableWidthStrokesTraitSchema = Schema.Struct({})

export type VariableWidthStrokesTrait = Schema.Schema.Type<typeof VariableWidthStrokesTraitSchema>

export const ComplexStrokesTraitSchema = Schema.Struct({})

export type ComplexStrokesTrait = Schema.Schema.Type<typeof ComplexStrokesTraitSchema>

export const DevStatusTraitSchema = Schema.Struct({
  devStatus: Schema.optionalKey(
    Schema.Struct({
      type: Schema.Literals(['NONE', 'READY_FOR_DEV', 'COMPLETED']),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional field where the designer can add more information about the design and what has changed.',
        }),
      ),
    }).annotate({
      description:
        'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
    }),
  ),
})

export type DevStatusTrait = Schema.Schema.Type<typeof DevStatusTraitSchema>

export const AnnotationsTraitSchema = Schema.Struct({})

export type AnnotationsTrait = Schema.Schema.Type<typeof AnnotationsTraitSchema>

export const ComponentPropertyTypeSchema = Schema.Literals([
  'BOOLEAN',
  'INSTANCE_SWAP',
  'TEXT',
  'VARIANT',
  'SLOT',
]).annotate({ description: 'Component property type.' })

export type ComponentPropertyType = Schema.Schema.Type<typeof ComponentPropertyTypeSchema>

export const SlotContentIdSchema = Schema.Struct({
  guid: Schema.Struct({
    sessionID: Schema.Number.check(Schema.isInt()),
    localID: Schema.Number.check(Schema.isInt()),
  }).annotate({ description: 'Identifier for the slot content.' }),
}).annotate({ description: 'Identifier for the content of a slot component property.' })

export type SlotContentId = Schema.Schema.Type<typeof SlotContentIdSchema>

export const InstanceSwapPreferredValueSchema = Schema.Struct({
  type: Schema.Literals(['COMPONENT', 'COMPONENT_SET']).annotate({
    description: 'Type of node for this preferred value.',
  }),
  key: Schema.String.annotate({ description: 'Key of this component or component set.' }),
}).annotate({ description: 'Instance swap preferred value.' })

export type InstanceSwapPreferredValue = Schema.Schema.Type<typeof InstanceSwapPreferredValueSchema>

export const SlotSettingsSchema = Schema.Struct({
  stretchChildOnInsert: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether layers inserted into the slot fill its counter axis.',
    }),
  ),
  displayEmptyByDefault: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether an empty slot is shown by default.' }),
  ),
  minChildren: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Minimum number of children allowed in the slot. null means no minimum.',
    }),
  ),
  maxChildren: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Maximum number of children allowed in the slot. null means no maximum.',
    }),
  ),
  allowPreferredValuesOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether slot contents are limited to preferred values.',
    }),
  ),
}).annotate({ description: 'Slot-specific configuration for a SLOT component property.' })

export type SlotSettings = Schema.Schema.Type<typeof SlotSettingsSchema>

export const ComponentPropertyDefinitionSchema = Schema.Struct({
  type: ComponentPropertyTypeSchema.annotate({ description: 'Type of this component property.' }),
  defaultValue: Schema.Union([Schema.Boolean, Schema.String, SlotContentIdSchema]).annotate({
    description: 'Initial value of this property for instances.',
  }),
  variantOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All possible values for this property. Only exists on VARIANT properties.',
    }),
  ),
  preferredValues: Schema.optionalKey(
    Schema.Array(InstanceSwapPreferredValueSchema).annotate({
      description:
        'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    }),
  ),
  slotSettings: Schema.optionalKey(
    SlotSettingsSchema.annotate({ description: 'Settings for a SLOT property.' }),
  ),
}).annotate({ description: 'A property of a component.' })

export type ComponentPropertyDefinition = Schema.Schema.Type<
  typeof ComponentPropertyDefinitionSchema
>

export const ComponentPropertiesTraitSchema = Schema.Struct({
  componentPropertyDefinitions: Schema.optionalKey(
    Schema.Record(Schema.String, ComponentPropertyDefinitionSchema).annotate({
      description:
        'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
    }),
  ),
})

export type ComponentPropertiesTrait = Schema.Schema.Type<typeof ComponentPropertiesTraitSchema>

export const ConnectorEndpointSchema = Schema.Union([
  Schema.Struct({
    endpointNodeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Node ID that this endpoint attaches to.' }),
    ),
    position: Schema.optionalKey(
      VectorSchema.annotate({ description: 'The position of the endpoint relative to the node.' }),
    ),
  }),
  Schema.Struct({
    endpointNodeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Node ID that this endpoint attaches to.' }),
    ),
    magnet: Schema.optionalKey(
      Schema.Literals(['AUTO', 'TOP', 'BOTTOM', 'LEFT', 'RIGHT', 'CENTER']).annotate({
        description: 'The magnet type is a string enum.',
      }),
    ),
  }),
]).annotate({ description: 'Stores canvas location for a connector start/end point.' })

export type ConnectorEndpoint = Schema.Schema.Type<typeof ConnectorEndpointSchema>

export const ConnectorLineTypeSchema = Schema.Literals(['STRAIGHT', 'ELBOWED', 'CURVED']).annotate({
  description: 'Connector line type.',
})

export type ConnectorLineType = Schema.Schema.Type<typeof ConnectorLineTypeSchema>

export const ConnectorTextBackgroundSchema = (() => {
  const M0 = CornerTraitSchema
  const M1 = MinimalFillsTraitSchema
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
})()

export type ConnectorTextBackground = Schema.Schema.Type<typeof ConnectorTextBackgroundSchema>

export const HasTextSublayerTraitSchema = Schema.Struct({
  characters: Schema.String.annotate({ description: 'Text contained within a text box.' }),
})

export type HasTextSublayerTrait = Schema.Schema.Type<typeof HasTextSublayerTraitSchema>

export const ConnectorNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('CONNECTOR').annotate({
      description: 'The type of this node, represented by the string literal "CONNECTOR"',
    }),
    connectorStart: ConnectorEndpointSchema.annotate({
      description: 'The starting point of the connector.',
    }),
    connectorEnd: ConnectorEndpointSchema.annotate({
      description: 'The ending point of the connector.',
    }),
    connectorStartStrokeCap: Schema.Literals([
      'NONE',
      'LINE_ARROW',
      'TRIANGLE_ARROW',
      'DIAMOND_FILLED',
      'CIRCLE_FILLED',
      'TRIANGLE_FILLED',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
      .annotate({
        description: 'A string enum describing the end cap of the start of the connector.',
      }),
    connectorEndStrokeCap: Schema.Literals([
      'NONE',
      'LINE_ARROW',
      'TRIANGLE_ARROW',
      'DIAMOND_FILLED',
      'CIRCLE_FILLED',
      'TRIANGLE_FILLED',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
      .annotate({
        description: 'A string enum describing the end cap of the end of the connector.',
      }),
    connectorLineType: ConnectorLineTypeSchema.annotate({ description: 'Connector line type.' }),
    textBackground: Schema.optionalKey(
      ConnectorTextBackgroundSchema.annotate({ description: 'Connector text background.' }),
    ),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasLayoutTraitSchema
  const M3 = HasBlendModeAndOpacityTraitSchema
  const M4 = HasEffectsTraitSchema
  const M5 = HasExportSettingsTraitSchema
  const M6 = HasTextSublayerTraitSchema
  const M7 = MinimalStrokesTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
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

export type ConnectorNode = Schema.Schema.Type<typeof ConnectorNodeSchema>

export const ArcDataSchema = Schema.Struct({
  startingAngle: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Start of the sweep in radians.',
  }),
  endingAngle: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'End of the sweep in radians.',
  }),
  innerRadius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Inner radius value between 0 and 1' }),
}).annotate({
  description:
    'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
})

export type ArcData = Schema.Schema.Type<typeof ArcDataSchema>

export const DefaultShapeTraitsSchema = (() => {
  const M0 = IsLayerTraitSchema
  const M1 = HasBlendModeAndOpacityTraitSchema
  const M2 = HasLayoutTraitSchema
  const M3 = HasGeometryTraitSchema
  const M4 = HasExportSettingsTraitSchema
  const M5 = HasEffectsTraitSchema
  const M6 = HasMaskTraitSchema
  const M7 = TransitionSourceTraitSchema
  const M8 = VariableWidthStrokesTraitSchema
  const M9 = ComplexStrokesTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type &
    typeof M9.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input) &&
    Schema.is(M9)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
          Schema.decodeUnknownEffect(M9)(input),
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

export type DefaultShapeTraits = Schema.Schema.Type<typeof DefaultShapeTraitsSchema>

export const EllipseNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('ELLIPSE').annotate({
      description: 'The type of this node, represented by the string literal "ELLIPSE"',
    }),
    arcData: ArcDataSchema,
  })
  const M1 = DefaultShapeTraitsSchema
  const M2 = AnnotationsTraitSchema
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

export type EllipseNode = Schema.Schema.Type<typeof EllipseNodeSchema>

export const EmbedNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('EMBED').annotate({
      description: 'The type of this node, represented by the string literal "EMBED"',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasExportSettingsTraitSchema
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

export type EmbedNode = Schema.Schema.Type<typeof EmbedNodeSchema>

export const ComponentPropertySchema = Schema.Struct({
  type: ComponentPropertyTypeSchema.annotate({ description: 'Type of this component property.' }),
  value: Schema.Union([Schema.Boolean, Schema.String, SlotContentIdSchema]).annotate({
    description: 'Value of the property for this component instance.',
  }),
  preferredValues: Schema.optionalKey(
    Schema.Array(InstanceSwapPreferredValueSchema).annotate({
      description:
        'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    }),
  ),
  boundVariables: Schema.optionalKey(
    Schema.Struct({ value: Schema.optionalKey(VariableAliasSchema) }).annotate({
      description: 'The variables bound to a particular field on this component property',
    }),
  ),
}).annotate({ description: 'A property of a component.' })

export type ComponentProperty = Schema.Schema.Type<typeof ComponentPropertySchema>

export const OverridesSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'A unique ID for a node.' }),
  overriddenFields: Schema.Array(Schema.String).annotate({
    description: 'An array of properties.',
  }),
}).annotate({
  description: 'Fields directly overridden on an instance. Inherited overrides are not included.',
})

export type Overrides = Schema.Schema.Type<typeof OverridesSchema>

export const LineNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('LINE').annotate({
      description: 'The type of this node, represented by the string literal "LINE"',
    }),
  })
  const M1 = DefaultShapeTraitsSchema
  const M2 = AnnotationsTraitSchema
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

export type LineNode = Schema.Schema.Type<typeof LineNodeSchema>

export const LinkUnfurlNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('LINK_UNFURL').annotate({
      description: 'The type of this node, represented by the string literal "LINK_UNFURL"',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasExportSettingsTraitSchema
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

export type LinkUnfurlNode = Schema.Schema.Type<typeof LinkUnfurlNodeSchema>

export const RectangularShapeTraitsSchema = (() => {
  const M0 = DefaultShapeTraitsSchema
  const M1 = CornerTraitSchema
  const M2 = IndividualStrokesTraitSchema
  const M3 = AnnotationsTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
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

export type RectangularShapeTraits = Schema.Schema.Type<typeof RectangularShapeTraitsSchema>

export const RectangleNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('RECTANGLE').annotate({
      description: 'The type of this node, represented by the string literal "RECTANGLE"',
    }),
  })
  const M1 = RectangularShapeTraitsSchema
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
})()

export type RectangleNode = Schema.Schema.Type<typeof RectangleNodeSchema>

export const CornerRadiusShapeTraitsSchema = (() => {
  const M0 = DefaultShapeTraitsSchema
  const M1 = CornerTraitSchema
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
})()

export type CornerRadiusShapeTraits = Schema.Schema.Type<typeof CornerRadiusShapeTraitsSchema>

export const RegularPolygonNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('REGULAR_POLYGON').annotate({
      description: 'The type of this node, represented by the string literal "REGULAR_POLYGON"',
    }),
  })
  const M1 = CornerRadiusShapeTraitsSchema
  const M2 = AnnotationsTraitSchema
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

export type RegularPolygonNode = Schema.Schema.Type<typeof RegularPolygonNodeSchema>

export const ShapeTypeSchema = Schema.Literals([
  'SQUARE',
  'ELLIPSE',
  'ROUNDED_RECTANGLE',
  'DIAMOND',
  'TRIANGLE_UP',
  'TRIANGLE_DOWN',
  'PARALLELOGRAM_RIGHT',
  'PARALLELOGRAM_LEFT',
  'ENG_DATABASE',
  'ENG_QUEUE',
  'ENG_FILE',
  'ENG_FOLDER',
  'TRAPEZOID',
  'PREDEFINED_PROCESS',
  'SHIELD',
  'DOCUMENT_SINGLE',
  'DOCUMENT_MULTIPLE',
  'MANUAL_INPUT',
  'HEXAGON',
  'CHEVRON',
  'PENTAGON',
  'OCTAGON',
  'STAR',
  'PLUS',
  'ARROW_LEFT',
  'ARROW_RIGHT',
  'SUMMING_JUNCTION',
  'OR',
  'SPEECH_BUBBLE',
  'INTERNAL_STORAGE',
]).annotate({ description: 'Geometric shape type.' })

export type ShapeType = Schema.Schema.Type<typeof ShapeTypeSchema>

export const ShapeWithTextNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('SHAPE_WITH_TEXT').annotate({
      description: 'The type of this node, represented by the string literal "SHAPE_WITH_TEXT"',
    }),
    shapeType: ShapeTypeSchema.annotate({
      description:
        'Geometric shape type. Most shape types have the same name as their tooltip but there are a few exceptions. ENG_DATABASE: Cylinder, ENG_QUEUE: Horizontal cylinder, ENG_FILE: File, ENG_FOLDER: Folder.',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasLayoutTraitSchema
  const M3 = HasBlendModeAndOpacityTraitSchema
  const M4 = MinimalFillsTraitSchema
  const M5 = HasMaskTraitSchema
  const M6 = HasEffectsTraitSchema
  const M7 = HasExportSettingsTraitSchema
  const M8 = HasTextSublayerTraitSchema
  const M9 = CornerTraitSchema
  const M10 = MinimalStrokesTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type &
    typeof M9.Type &
    typeof M10.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input) &&
    Schema.is(M9)(input) &&
    Schema.is(M10)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
          Schema.decodeUnknownEffect(M9)(input),
          Schema.decodeUnknownEffect(M10)(input),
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

export type ShapeWithTextNode = Schema.Schema.Type<typeof ShapeWithTextNodeSchema>

export const SliceNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('SLICE').annotate({
      description: 'The type of this node, represented by the string literal "SLICE"',
    }),
  })
  const M1 = IsLayerTraitSchema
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
})()

export type SliceNode = Schema.Schema.Type<typeof SliceNodeSchema>

export const StarNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('STAR').annotate({
      description: 'The type of this node, represented by the string literal "STAR"',
    }),
  })
  const M1 = CornerRadiusShapeTraitsSchema
  const M2 = AnnotationsTraitSchema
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

export type StarNode = Schema.Schema.Type<typeof StarNodeSchema>

export const StickyNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('STICKY').annotate({
      description: 'The type of this node, represented by the string literal "STICKY"',
    }),
    authorVisible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'If true, author name is visible.',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasLayoutTraitSchema
  const M3 = HasBlendModeAndOpacityTraitSchema
  const M4 = MinimalFillsTraitSchema
  const M5 = HasMaskTraitSchema
  const M6 = HasEffectsTraitSchema
  const M7 = HasExportSettingsTraitSchema
  const M8 = HasTextSublayerTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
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

export type StickyNode = Schema.Schema.Type<typeof StickyNodeSchema>

export const TableCellNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('TABLE_CELL').annotate({
      description: 'The type of this node, represented by the string literal "TABLE_CELL"',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = MinimalFillsTraitSchema
  const M3 = HasLayoutTraitSchema
  const M4 = HasTextSublayerTraitSchema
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
})()

export type TableCellNode = Schema.Schema.Type<typeof TableCellNodeSchema>

export const HyperlinkSchema = Schema.Struct({
  type: Schema.Literals(['URL', 'NODE']).annotate({
    description: 'The type of hyperlink. Can be either `URL` or `NODE`.',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL that the hyperlink points to, if `type` is `URL`.',
    }),
  ),
  nodeID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
    }),
  ),
}).annotate({ description: 'A link to either a URL or another frame (node) in the document.' })

export type Hyperlink = Schema.Schema.Type<typeof HyperlinkSchema>

export const BaseTypeStyleSchema = Schema.Struct({
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({ description: 'Font family of text (standard name).' }),
  ),
  fontPostScriptName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'PostScript font name.' }),
  ),
  fontStyle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes visual weight or emphasis, such as Bold or Italic.',
    }),
  ),
  italic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether or not text is italicized.',
  }),
  fontWeight: Schema.optionalKey(Schema.Number.annotate({ description: 'Numeric font weight.' })),
  fontSize: Schema.optionalKey(Schema.Number.annotate({ description: 'Font size in px.' })),
  textCase: Schema.optionalKey(
    Schema.Literals([
      'ORIGINAL',
      'UPPER',
      'LOWER',
      'TITLE',
      'SMALL_CAPS',
      'SMALL_CAPS_FORCED',
    ]).annotate({
      description: 'Text casing applied to the node, default is the original casing.',
    }),
  ),
  textAlignHorizontal: Schema.optionalKey(
    Schema.Literals(['LEFT', 'RIGHT', 'CENTER', 'JUSTIFIED']).annotate({
      description: 'Horizontal text alignment as string enum.',
    }),
  ),
  textAlignVertical: Schema.optionalKey(
    Schema.Literals(['TOP', 'CENTER', 'BOTTOM']).annotate({
      description: 'Vertical text alignment as string enum.',
    }),
  ),
  letterSpacing: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Space between characters in px.' }),
  ),
  fills: Schema.optionalKey(
    Schema.Array(PaintSchema).annotate({
      description: 'An array of fill paints applied to the characters.',
    }),
  ),
  hyperlink: Schema.optionalKey(
    HyperlinkSchema.annotate({ description: 'Link to a URL or frame.' }),
  ),
  opentypeFlags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
    }),
  ),
  semanticWeight: Schema.optionalKey(
    Schema.Literals(['BOLD', 'NORMAL']).annotate({
      description:
        'Indicates how the font weight was overridden when there is a text style override.',
    }),
  ),
  semanticItalic: Schema.optionalKey(
    Schema.Literals(['ITALIC', 'NORMAL']).annotate({
      description:
        'Indicates how the font style was overridden when there is a text style override.',
    }),
  ),
})

export type BaseTypeStyle = Schema.Schema.Type<typeof BaseTypeStyleSchema>

export const TypeStyleSchema = (() => {
  const M0 = Schema.Struct({
    paragraphSpacing: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'Space between paragraphs in px, 0 if not present.',
    }),
    paragraphIndent: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'Paragraph indentation in px, 0 if not present.',
    }),
    listSpacing: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'Space between list items in px, 0 if not present.',
    }),
    textDecoration: Schema.Literals(['NONE', 'STRIKETHROUGH', 'UNDERLINE'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
      .annotate({ description: 'Text decoration applied to the node, default is none.' }),
    fontVariantPosition: Schema.Literals(['NORMAL', 'SUPER', 'SUB'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NORMAL')))
      .annotate({ description: 'Whether the text is formatted as superscript or subscript.' }),
    textAutoResize: Schema.Literals(['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
      .annotate({
        description:
          'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
      }),
    textTruncation: Schema.Literals(['DISABLED', 'ENDING'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('DISABLED')))
      .annotate({
        description:
          'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
      }),
    maxLines: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
      }),
    ),
    lineHeightPx: Schema.optionalKey(Schema.Number.annotate({ description: 'Line height in px.' })),
    lineHeightPercent: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))).annotate(
      {
        description:
          'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
      },
    ),
    lineHeightPercentFontSize: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
      }),
    ),
    lineHeightUnit: Schema.optionalKey(
      Schema.Literals(['PIXELS', 'FONT_SIZE_%', 'INTRINSIC_%']).annotate({
        description: 'The unit of the line height value specified by the user.',
      }),
    ),
    isOverrideOverTextStyle: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
      }),
    ),
    boundVariables: Schema.optionalKey(
      Schema.Struct({
        fontFamily: Schema.optionalKey(VariableAliasSchema),
        fontSize: Schema.optionalKey(VariableAliasSchema),
        fontStyle: Schema.optionalKey(VariableAliasSchema),
        fontWeight: Schema.optionalKey(VariableAliasSchema),
        letterSpacing: Schema.optionalKey(VariableAliasSchema),
        lineHeight: Schema.optionalKey(VariableAliasSchema),
        paragraphSpacing: Schema.optionalKey(VariableAliasSchema),
        paragraphIndent: Schema.optionalKey(VariableAliasSchema),
      }).annotate({ description: 'The variables bound to a particular field on this style' }),
    ),
  }).annotate({ description: 'Metadata for character formatting.' })
  const M1 = BaseTypeStyleSchema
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
})()

export type TypeStyle = Schema.Schema.Type<typeof TypeStyleSchema>

export const TypePropertiesTraitSchema = Schema.Struct({
  characters: Schema.String.annotate({ description: 'The raw characters in the text node.' }),
  style: TypeStyleSchema.annotate({
    description: 'Style of text including font family and weight.',
  }),
  characterStyleOverrides: Schema.Array(Schema.Number).annotate({
    description:
      "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  }),
  layoutVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Internal property, preserved for backward compatibility. Avoid using this value.',
    }),
  ),
  styleOverrideTable: Schema.Record(Schema.String, TypeStyleSchema).annotate({
    description: 'Map from ID to TypeStyle for looking up style overrides.',
  }),
  lineTypes: Schema.Array(Schema.Literals(['NONE', 'ORDERED', 'UNORDERED'])).annotate({
    description:
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
  }),
  lineIndentations: Schema.Array(Schema.Number).annotate({
    description:
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
  }),
})

export type TypePropertiesTrait = Schema.Schema.Type<typeof TypePropertiesTraitSchema>

export const TextNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('TEXT').annotate({
      description: 'The type of this node, represented by the string literal "TEXT"',
    }),
  })
  const M1 = DefaultShapeTraitsSchema
  const M2 = TypePropertiesTraitSchema
  const M3 = AnnotationsTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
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

export type TextNode = Schema.Schema.Type<typeof TextNodeSchema>

export const TextPathTypeStyleSchema = (() => {
  const M0 = Schema.Struct({
    isOverrideOverTextStyle: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
      }),
    ),
    boundVariables: Schema.optionalKey(
      Schema.Struct({
        fontFamily: Schema.optionalKey(VariableAliasSchema),
        fontSize: Schema.optionalKey(VariableAliasSchema),
        fontStyle: Schema.optionalKey(VariableAliasSchema),
        fontWeight: Schema.optionalKey(VariableAliasSchema),
        letterSpacing: Schema.optionalKey(VariableAliasSchema),
      }).annotate({ description: 'The variables bound to a particular field on this style' }),
    ),
  }).annotate({ description: 'Metadata for character formatting for styles used in text paths.' })
  const M1 = BaseTypeStyleSchema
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
})()

export type TextPathTypeStyle = Schema.Schema.Type<typeof TextPathTypeStyleSchema>

export const TextPathPropertiesTraitSchema = Schema.StructWithRest(
  Schema.Struct({
    characters: Schema.String.annotate({
      description: 'The raw characters in the text path node.',
    }),
    style: TextPathTypeStyleSchema.annotate({
      description: 'Style of text including font family and weight.',
    }),
    characterStyleOverrides: Schema.Array(Schema.Number).annotate({
      description:
        "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
    }),
    layoutVersion: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Internal property, preserved for backward compatibility. Avoid using this value.',
      }),
    ),
    styleOverrideTable: Schema.Record(Schema.String, TextPathTypeStyleSchema).annotate({
      description: 'Map from ID to TextPathTypeStyle for looking up style overrides.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => ['textPathStartData'].every((key) => Object.hasOwn(input, key))),
)

export type TextPathPropertiesTrait = Schema.Schema.Type<typeof TextPathPropertiesTraitSchema>

export const TextPathNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('TEXT_PATH').annotate({
      description: 'The type of this node, represented by the string literal "TEXT_PATH"',
    }),
  })
  const M1 = DefaultShapeTraitsSchema
  const M2 = TextPathPropertiesTraitSchema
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

export type TextPathNode = Schema.Schema.Type<typeof TextPathNodeSchema>

export const TransformModifiersTraitSchema = Schema.Struct({})

export type TransformModifiersTrait = Schema.Schema.Type<typeof TransformModifiersTraitSchema>

export const VectorNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('VECTOR').annotate({
      description: 'The type of this node, represented by the string literal "VECTOR"',
    }),
  })
  const M1 = CornerRadiusShapeTraitsSchema
  const M2 = AnnotationsTraitSchema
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

export type VectorNode = Schema.Schema.Type<typeof VectorNodeSchema>

export const WashiTapeNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('WASHI_TAPE').annotate({
      description: 'The type of this node, represented by the string literal "WASHI_TAPE"',
    }),
  })
  const M1 = DefaultShapeTraitsSchema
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
})()

export type WashiTapeNode = Schema.Schema.Type<typeof WashiTapeNodeSchema>

type HasChildrenTraitType = { children: readonly Schema.Schema.Type<typeof SubcanvasNodeSchema>[] }

export const HasChildrenTraitSchema: Schema.Codec<HasChildrenTraitType, unknown> = Schema.Struct({
  children: Schema.Array(Schema.suspend(() => SubcanvasNodeSchema)).annotate({
    description: 'An array of nodes that are direct children of this node',
  }),
})

export type HasChildrenTrait = Schema.Schema.Type<typeof HasChildrenTraitSchema>

type SubcanvasNodeType =
  | Schema.Schema.Type<typeof BooleanOperationNodeSchema>
  | Schema.Schema.Type<typeof ComponentNodeSchema>
  | Schema.Schema.Type<typeof ComponentSetNodeSchema>
  | Schema.Schema.Type<typeof ConnectorNodeSchema>
  | Schema.Schema.Type<typeof EllipseNodeSchema>
  | Schema.Schema.Type<typeof EmbedNodeSchema>
  | Schema.Schema.Type<typeof FrameNodeSchema>
  | Schema.Schema.Type<typeof GroupNodeSchema>
  | Schema.Schema.Type<typeof InstanceNodeSchema>
  | Schema.Schema.Type<typeof LineNodeSchema>
  | Schema.Schema.Type<typeof LinkUnfurlNodeSchema>
  | Schema.Schema.Type<typeof RectangleNodeSchema>
  | Schema.Schema.Type<typeof RegularPolygonNodeSchema>
  | Schema.Schema.Type<typeof SectionNodeSchema>
  | Schema.Schema.Type<typeof ShapeWithTextNodeSchema>
  | Schema.Schema.Type<typeof SliceNodeSchema>
  | Schema.Schema.Type<typeof StarNodeSchema>
  | Schema.Schema.Type<typeof StickyNodeSchema>
  | Schema.Schema.Type<typeof TableNodeSchema>
  | Schema.Schema.Type<typeof TableCellNodeSchema>
  | Schema.Schema.Type<typeof TextNodeSchema>
  | Schema.Schema.Type<typeof TextPathNodeSchema>
  | Schema.Schema.Type<typeof TransformGroupNodeSchema>
  | Schema.Schema.Type<typeof VectorNodeSchema>
  | Schema.Schema.Type<typeof WashiTapeNodeSchema>
  | Schema.Schema.Type<typeof WidgetNodeSchema>

export const SubcanvasNodeSchema: Schema.Codec<SubcanvasNodeType, unknown> = Schema.Union([
  (() => {
    const M0 = Schema.suspend(() => BooleanOperationNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('BOOLEAN_OPERATION') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => ComponentNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('COMPONENT') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => ComponentSetNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('COMPONENT_SET') })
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
  })(),
  (() => {
    const M0 = ConnectorNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CONNECTOR') })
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
  })(),
  (() => {
    const M0 = EllipseNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ELLIPSE') })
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
  })(),
  (() => {
    const M0 = EmbedNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('EMBED') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => FrameNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('FRAME') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => GroupNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('GROUP') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => InstanceNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('INSTANCE') })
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
  })(),
  (() => {
    const M0 = LineNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LINE') })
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
  })(),
  (() => {
    const M0 = LinkUnfurlNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LINK_UNFURL') })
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
  })(),
  (() => {
    const M0 = RectangleNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('RECTANGLE') })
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
  })(),
  (() => {
    const M0 = RegularPolygonNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('REGULAR_POLYGON') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => SectionNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('SECTION') })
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
  })(),
  (() => {
    const M0 = ShapeWithTextNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SHAPE_WITH_TEXT') })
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
  })(),
  (() => {
    const M0 = SliceNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SLICE') })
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
  })(),
  (() => {
    const M0 = StarNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STAR') })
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
  })(),
  (() => {
    const M0 = StickyNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STICKY') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => TableNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('TABLE') })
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
  })(),
  (() => {
    const M0 = TableCellNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TABLE_CELL') })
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
  })(),
  (() => {
    const M0 = TextNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TEXT') })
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
  })(),
  (() => {
    const M0 = TextPathNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TEXT_PATH') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => TransformGroupNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('TRANSFORM_GROUP') })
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
  })(),
  (() => {
    const M0 = VectorNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('VECTOR') })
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
  })(),
  (() => {
    const M0 = WashiTapeNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('WASHI_TAPE') })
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
  })(),
  (() => {
    const M0 = Schema.suspend(() => WidgetNodeSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('WIDGET') })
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
  })(),
])

export type SubcanvasNode = Schema.Schema.Type<typeof SubcanvasNodeSchema>

type BooleanOperationNodeType = {
  type: 'BOOLEAN_OPERATION'
  booleanOperation: 'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'
} & Schema.Schema.Type<typeof IsLayerTraitSchema> &
  Schema.Schema.Type<typeof HasBlendModeAndOpacityTraitSchema> &
  Schema.Schema.Type<typeof HasChildrenTraitSchema> &
  Schema.Schema.Type<typeof HasLayoutTraitSchema> &
  Schema.Schema.Type<typeof HasGeometryTraitSchema> &
  Schema.Schema.Type<typeof HasExportSettingsTraitSchema> &
  Schema.Schema.Type<typeof HasEffectsTraitSchema> &
  Schema.Schema.Type<typeof HasMaskTraitSchema> &
  Schema.Schema.Type<typeof TransitionSourceTraitSchema>

export const BooleanOperationNodeSchema: Schema.Codec<BooleanOperationNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('BOOLEAN_OPERATION').annotate({
      description: 'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
    }),
    booleanOperation: Schema.Literals(['UNION', 'INTERSECT', 'SUBTRACT', 'EXCLUDE']).annotate({
      description: 'A string enum indicating the type of boolean operation applied.',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasBlendModeAndOpacityTraitSchema
  const M3 = Schema.suspend(() => HasChildrenTraitSchema)
  const M4 = HasLayoutTraitSchema
  const M5 = HasGeometryTraitSchema
  const M6 = HasExportSettingsTraitSchema
  const M7 = HasEffectsTraitSchema
  const M8 = HasMaskTraitSchema
  const M9 = TransitionSourceTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type &
    typeof M9.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input) &&
    Schema.is(M9)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
          Schema.decodeUnknownEffect(M9)(input),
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

export type BooleanOperationNode = Schema.Schema.Type<typeof BooleanOperationNodeSchema>

type ComponentNodeType = { type: 'COMPONENT' } & Schema.Schema.Type<typeof FrameTraitsSchema> &
  Schema.Schema.Type<typeof ComponentPropertiesTraitSchema>

export const ComponentNodeSchema: Schema.Codec<ComponentNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('COMPONENT').annotate({
      description: 'The type of this node, represented by the string literal "COMPONENT"',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
  const M2 = ComponentPropertiesTraitSchema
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

export type ComponentNode = Schema.Schema.Type<typeof ComponentNodeSchema>

type FrameTraitsType = Schema.Schema.Type<typeof IsLayerTraitSchema> &
  Schema.Schema.Type<typeof HasBlendModeAndOpacityTraitSchema> &
  Schema.Schema.Type<typeof HasChildrenTraitSchema> &
  Schema.Schema.Type<typeof HasLayoutTraitSchema> &
  Schema.Schema.Type<typeof HasFramePropertiesTraitSchema> &
  Schema.Schema.Type<typeof CornerTraitSchema> &
  Schema.Schema.Type<typeof HasGeometryTraitSchema> &
  Schema.Schema.Type<typeof HasExportSettingsTraitSchema> &
  Schema.Schema.Type<typeof HasEffectsTraitSchema> &
  Schema.Schema.Type<typeof HasMaskTraitSchema> &
  Schema.Schema.Type<typeof TransitionSourceTraitSchema> &
  Schema.Schema.Type<typeof IndividualStrokesTraitSchema> &
  Schema.Schema.Type<typeof VariableWidthStrokesTraitSchema> &
  Schema.Schema.Type<typeof ComplexStrokesTraitSchema> &
  Schema.Schema.Type<typeof DevStatusTraitSchema> &
  Schema.Schema.Type<typeof AnnotationsTraitSchema>

export const FrameTraitsSchema: Schema.Codec<FrameTraitsType, unknown> = (() => {
  const M0 = IsLayerTraitSchema
  const M1 = HasBlendModeAndOpacityTraitSchema
  const M2 = Schema.suspend(() => HasChildrenTraitSchema)
  const M3 = HasLayoutTraitSchema
  const M4 = HasFramePropertiesTraitSchema
  const M5 = CornerTraitSchema
  const M6 = HasGeometryTraitSchema
  const M7 = HasExportSettingsTraitSchema
  const M8 = HasEffectsTraitSchema
  const M9 = HasMaskTraitSchema
  const M10 = TransitionSourceTraitSchema
  const M11 = IndividualStrokesTraitSchema
  const M12 = VariableWidthStrokesTraitSchema
  const M13 = ComplexStrokesTraitSchema
  const M14 = DevStatusTraitSchema
  const M15 = AnnotationsTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type &
    typeof M9.Type &
    typeof M10.Type &
    typeof M11.Type &
    typeof M12.Type &
    typeof M13.Type &
    typeof M14.Type &
    typeof M15.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input) &&
    Schema.is(M9)(input) &&
    Schema.is(M10)(input) &&
    Schema.is(M11)(input) &&
    Schema.is(M12)(input) &&
    Schema.is(M13)(input) &&
    Schema.is(M14)(input) &&
    Schema.is(M15)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
          Schema.decodeUnknownEffect(M9)(input),
          Schema.decodeUnknownEffect(M10)(input),
          Schema.decodeUnknownEffect(M11)(input),
          Schema.decodeUnknownEffect(M12)(input),
          Schema.decodeUnknownEffect(M13)(input),
          Schema.decodeUnknownEffect(M14)(input),
          Schema.decodeUnknownEffect(M15)(input),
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

export type FrameTraits = Schema.Schema.Type<typeof FrameTraitsSchema>

type ComponentSetNodeType = { type: 'COMPONENT_SET' } & Schema.Schema.Type<
  typeof FrameTraitsSchema
> &
  Schema.Schema.Type<typeof ComponentPropertiesTraitSchema>

export const ComponentSetNodeSchema: Schema.Codec<ComponentSetNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('COMPONENT_SET').annotate({
      description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
  const M2 = ComponentPropertiesTraitSchema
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

export type ComponentSetNode = Schema.Schema.Type<typeof ComponentSetNodeSchema>

type FrameNodeType = { type: 'FRAME' } & Schema.Schema.Type<typeof FrameTraitsSchema>

export const FrameNodeSchema: Schema.Codec<FrameNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('FRAME').annotate({
      description: 'The type of this node, represented by the string literal "FRAME"',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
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
})()

export type FrameNode = Schema.Schema.Type<typeof FrameNodeSchema>

type GroupNodeType = { type: 'GROUP' } & Schema.Schema.Type<typeof FrameTraitsSchema>

export const GroupNodeSchema: Schema.Codec<GroupNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('GROUP').annotate({
      description: 'The type of this node, represented by the string literal "GROUP"',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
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
})()

export type GroupNode = Schema.Schema.Type<typeof GroupNodeSchema>

type InstanceNodeType = {
  type: 'INSTANCE'
  componentId: string
  isExposedInstance?: boolean
  exposedInstances?: readonly string[]
  componentProperties?: { [key: string]: Schema.Schema.Type<typeof ComponentPropertySchema> }
  overrides: readonly Schema.Schema.Type<typeof OverridesSchema>[]
} & Schema.Schema.Type<typeof FrameTraitsSchema>

export const InstanceNodeSchema: Schema.Codec<InstanceNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('INSTANCE').annotate({
      description: 'The type of this node, represented by the string literal "INSTANCE"',
    }),
    componentId: Schema.String.annotate({
      description: 'ID of component that this instance came from.',
    }),
    isExposedInstance: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'If true, this node has been marked as exposed to its containing component or component set.',
    }),
    exposedInstances: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "IDs of instances that have been exposed to this node's level.",
      }),
    ),
    componentProperties: Schema.optionalKey(
      Schema.Record(Schema.String, ComponentPropertySchema).annotate({
        description:
          'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      }),
    ),
    overrides: Schema.Array(OverridesSchema).annotate({
      description:
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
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
})()

export type InstanceNode = Schema.Schema.Type<typeof InstanceNodeSchema>

type SectionNodeType = { type: 'SECTION'; sectionContentsHidden: boolean } & Schema.Schema.Type<
  typeof IsLayerTraitSchema
> &
  Schema.Schema.Type<typeof HasGeometryTraitSchema> &
  Schema.Schema.Type<typeof HasChildrenTraitSchema> &
  Schema.Schema.Type<typeof HasLayoutTraitSchema> &
  Schema.Schema.Type<typeof DevStatusTraitSchema>

export const SectionNodeSchema: Schema.Codec<SectionNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('SECTION').annotate({
      description: 'The type of this node, represented by the string literal "SECTION"',
    }),
    sectionContentsHidden: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Whether the contents of the section are visible' }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasGeometryTraitSchema
  const M3 = Schema.suspend(() => HasChildrenTraitSchema)
  const M4 = HasLayoutTraitSchema
  const M5 = DevStatusTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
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

export type SectionNode = Schema.Schema.Type<typeof SectionNodeSchema>

type TableNodeType = { type: 'TABLE' } & Schema.Schema.Type<typeof IsLayerTraitSchema> &
  Schema.Schema.Type<typeof HasChildrenTraitSchema> &
  Schema.Schema.Type<typeof HasLayoutTraitSchema> &
  Schema.Schema.Type<typeof MinimalStrokesTraitSchema> &
  Schema.Schema.Type<typeof HasEffectsTraitSchema> &
  Schema.Schema.Type<typeof HasBlendModeAndOpacityTraitSchema> &
  Schema.Schema.Type<typeof HasExportSettingsTraitSchema>

export const TableNodeSchema: Schema.Codec<TableNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('TABLE').annotate({
      description: 'The type of this node, represented by the string literal "TABLE"',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = Schema.suspend(() => HasChildrenTraitSchema)
  const M3 = HasLayoutTraitSchema
  const M4 = MinimalStrokesTraitSchema
  const M5 = HasEffectsTraitSchema
  const M6 = HasBlendModeAndOpacityTraitSchema
  const M7 = HasExportSettingsTraitSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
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

export type TableNode = Schema.Schema.Type<typeof TableNodeSchema>

type TransformGroupNodeType = { type: 'TRANSFORM_GROUP' } & Schema.Schema.Type<
  typeof FrameTraitsSchema
> &
  Schema.Schema.Type<typeof TransformModifiersTraitSchema>

export const TransformGroupNodeSchema: Schema.Codec<TransformGroupNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('TRANSFORM_GROUP').annotate({
      description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
    }),
  })
  const M1 = Schema.suspend(() => FrameTraitsSchema)
  const M2 = TransformModifiersTraitSchema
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

export type TransformGroupNode = Schema.Schema.Type<typeof TransformGroupNodeSchema>

type WidgetNodeType = { type: 'WIDGET' } & Schema.Schema.Type<typeof IsLayerTraitSchema> &
  Schema.Schema.Type<typeof HasExportSettingsTraitSchema> &
  Schema.Schema.Type<typeof HasChildrenTraitSchema>

export const WidgetNodeSchema: Schema.Codec<WidgetNodeType, unknown> = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('WIDGET').annotate({
      description: 'The type of this node, represented by the string literal "WIDGET"',
    }),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasExportSettingsTraitSchema
  const M3 = Schema.suspend(() => HasChildrenTraitSchema)
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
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

export type WidgetNode = Schema.Schema.Type<typeof WidgetNodeSchema>

export const FlowStartingPointSchema = Schema.Struct({
  nodeId: Schema.String.annotate({ description: 'Unique identifier specifying the frame.' }),
  name: Schema.String.annotate({ description: 'Name of flow.' }),
}).annotate({
  description: 'A flow starting point used when launching a prototype to enter Presentation view.',
})

export type FlowStartingPoint = Schema.Schema.Type<typeof FlowStartingPointSchema>

export const SizeSchema = Schema.Struct({
  width: Schema.Number.annotate({ description: 'The width of a size.' }),
  height: Schema.Number.annotate({ description: 'the height of a size.' }),
}).annotate({ description: 'A width and a height.' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const PrototypeDeviceSchema = Schema.Struct({
  type: Schema.Literals(['NONE', 'PRESET', 'CUSTOM', 'PRESENTATION']),
  size: Schema.optionalKey(SizeSchema),
  presetIdentifier: Schema.optionalKey(Schema.String),
  rotation: Schema.Literals(['NONE', 'CCW_90']),
}).annotate({ description: 'The device used to view a prototype.' })

export type PrototypeDevice = Schema.Schema.Type<typeof PrototypeDeviceSchema>

export const MeasurementStartEndSchema = Schema.Struct({
  nodeId: Schema.String,
  side: Schema.Literals(['TOP', 'RIGHT', 'BOTTOM', 'LEFT']),
}).annotate({ description: 'The node and side a measurement is pinned to' })

export type MeasurementStartEnd = Schema.Schema.Type<typeof MeasurementStartEndSchema>

export const MeasurementOffsetInnerSchema = Schema.Struct({
  type: Schema.Literal('INNER'),
  relative: Schema.Number,
}).annotate({ description: 'Measurement offset relative to the inside of the start node' })

export type MeasurementOffsetInner = Schema.Schema.Type<typeof MeasurementOffsetInnerSchema>

export const MeasurementOffsetOuterSchema = Schema.Struct({
  type: Schema.Literal('OUTER'),
  fixed: Schema.Number,
}).annotate({ description: 'Measurement offset relative to the outside of the start node' })

export type MeasurementOffsetOuter = Schema.Schema.Type<typeof MeasurementOffsetOuterSchema>

export const MeasurementSchema = Schema.Struct({
  id: Schema.String,
  start: MeasurementStartEndSchema,
  end: MeasurementStartEndSchema,
  offset: Schema.Union([MeasurementOffsetInnerSchema, MeasurementOffsetOuterSchema]),
  freeText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When manually overridden, the displayed value of the measurement',
    }),
  ),
}).annotate({ description: 'A pinned distance between two nodes in Dev Mode' })

export type Measurement = Schema.Schema.Type<typeof MeasurementSchema>

export const CanvasNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('CANVAS'),
    children: Schema.Array(SubcanvasNodeSchema),
    backgroundColor: RGBASchema.annotate({ description: 'Background color of the canvas.' }),
    prototypeStartNodeID: Schema.NullOr(Schema.String).annotate({
      description:
        'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
      jsonSchemaDeprecated: true,
    }),
    flowStartingPoints: Schema.Array(FlowStartingPointSchema).annotate({
      description:
        'An array of flow starting points sorted by its position in the prototype settings panel.',
    }),
    prototypeDevice: PrototypeDeviceSchema.annotate({
      description: 'The device used to view a prototype.',
    }),
    prototypeBackgrounds: Schema.optionalKey(
      Schema.Array(RGBASchema).annotate({
        description:
          'The background color of the prototype (currently only supports a single solid color paint).',
      }),
    ),
    measurements: Schema.optionalKey(Schema.Array(MeasurementSchema)),
  })
  const M1 = IsLayerTraitSchema
  const M2 = HasExportSettingsTraitSchema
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

export type CanvasNode = Schema.Schema.Type<typeof CanvasNodeSchema>

export const DocumentNodeSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.Literal('DOCUMENT'),
    children: Schema.Array(CanvasNodeSchema),
  })
  const M1 = IsLayerTraitSchema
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
})()

export type DocumentNode = Schema.Schema.Type<typeof DocumentNodeSchema>

export const NodeSchema = Schema.Union([
  (() => {
    const M0 = BooleanOperationNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('BOOLEAN_OPERATION') })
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
  })(),
  (() => {
    const M0 = ComponentNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('COMPONENT') })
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
  })(),
  (() => {
    const M0 = ComponentSetNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('COMPONENT_SET') })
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
  })(),
  (() => {
    const M0 = ConnectorNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CONNECTOR') })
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
  })(),
  (() => {
    const M0 = EllipseNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ELLIPSE') })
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
  })(),
  (() => {
    const M0 = EmbedNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('EMBED') })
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
  })(),
  (() => {
    const M0 = FrameNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('FRAME') })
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
  })(),
  (() => {
    const M0 = GroupNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('GROUP') })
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
  })(),
  (() => {
    const M0 = InstanceNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('INSTANCE') })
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
  })(),
  (() => {
    const M0 = LineNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LINE') })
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
  })(),
  (() => {
    const M0 = LinkUnfurlNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LINK_UNFURL') })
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
  })(),
  (() => {
    const M0 = RectangleNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('RECTANGLE') })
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
  })(),
  (() => {
    const M0 = RegularPolygonNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('REGULAR_POLYGON') })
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
  })(),
  (() => {
    const M0 = SectionNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SECTION') })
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
  })(),
  (() => {
    const M0 = ShapeWithTextNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SHAPE_WITH_TEXT') })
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
  })(),
  (() => {
    const M0 = SliceNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SLICE') })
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
  })(),
  (() => {
    const M0 = StarNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STAR') })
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
  })(),
  (() => {
    const M0 = StickyNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STICKY') })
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
  })(),
  (() => {
    const M0 = TableNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TABLE') })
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
  })(),
  (() => {
    const M0 = TableCellNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TABLE_CELL') })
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
  })(),
  (() => {
    const M0 = TextNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TEXT') })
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
  })(),
  (() => {
    const M0 = TextPathNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TEXT_PATH') })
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
  })(),
  (() => {
    const M0 = TransformGroupNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TRANSFORM_GROUP') })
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
  })(),
  (() => {
    const M0 = VectorNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('VECTOR') })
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
  })(),
  (() => {
    const M0 = WashiTapeNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('WASHI_TAPE') })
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
  })(),
  (() => {
    const M0 = WidgetNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('WIDGET') })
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
  })(),
  (() => {
    const M0 = DocumentNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('DOCUMENT') })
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
  })(),
  (() => {
    const M0 = CanvasNodeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CANVAS') })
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
  })(),
])

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const StyleTypeSchema = Schema.Literals(['FILL', 'TEXT', 'EFFECT', 'GRID']).annotate({
  description: 'The type of style',
})

export type StyleType = Schema.Schema.Type<typeof StyleTypeSchema>

export const StyleSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The key of the style' }),
  name: Schema.String.annotate({ description: 'Name of the style' }),
  description: Schema.String.annotate({ description: 'Description of the style' }),
  remote: Schema.Boolean.annotate({
    description: "Whether this style is a remote style that doesn't live in this file",
  }),
  styleType: StyleTypeSchema,
}).annotate({
  description:
    "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
})

export type Style = Schema.Schema.Type<typeof StyleSchema>

export const DocumentationLinkSchema = Schema.Struct({
  uri: Schema.String.annotate({
    description: 'Should be a valid URI (e.g. https://www.figma.com).',
  }),
}).annotate({ description: 'Represents a link to documentation for a component or component set.' })

export type DocumentationLink = Schema.Schema.Type<typeof DocumentationLinkSchema>

export const ComponentSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The key of the component' }),
  name: Schema.String.annotate({ description: 'Name of the component' }),
  description: Schema.String.annotate({
    description: 'The description of the component as entered in the editor',
  }),
  componentSetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the component set if the component belongs to one',
    }),
  ),
  documentationLinks: Schema.Array(DocumentationLinkSchema).annotate({
    description: 'An array of documentation links attached to this component',
  }),
  remote: Schema.Boolean.annotate({
    description: "Whether this component is a remote component that doesn't live in this file",
  }),
}).annotate({
  description:
    'A description of a main component. Helps you identify which component instances are attached to.',
})

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const ComponentSetSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The key of the component set' }),
  name: Schema.String.annotate({ description: 'Name of the component set' }),
  description: Schema.String.annotate({
    description: 'The description of the component set as entered in the editor',
  }),
  documentationLinks: Schema.optionalKey(
    Schema.Array(DocumentationLinkSchema).annotate({
      description: 'An array of documentation links attached to this component set',
    }),
  ),
  remote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this component set is a remote component set that doesn't live in this file",
    }),
  ),
}).annotate({
  description:
    'A description of a component set, which is a node containing a set of variants of a component.',
})

export type ComponentSet = Schema.Schema.Type<typeof ComponentSetSchema>

export const FrameOffsetSchema = Schema.Struct({
  node_id: Schema.String.annotate({ description: 'Unique id specifying the frame.' }),
  node_offset: VectorSchema.annotate({
    description: '2D vector offset within the frame from the top-left corner.',
  }),
}).annotate({ description: 'Position of a comment relative to the frame to which it is attached.' })

export type FrameOffset = Schema.Schema.Type<typeof FrameOffsetSchema>

export const RegionSchema = Schema.Struct({
  x: Schema.Number.annotate({ description: 'X coordinate of the position.' }),
  y: Schema.Number.annotate({ description: 'Y coordinate of the position.' }),
  region_height: Schema.Number.annotate({
    description: 'The height of the comment region. Must be greater than 0.',
  }),
  region_width: Schema.Number.annotate({
    description: 'The width of the comment region. Must be greater than 0.',
  }),
  comment_pin_corner: Schema.Literals(['top-left', 'top-right', 'bottom-left', 'bottom-right'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('bottom-right')))
    .annotate({
      description: "The corner of the comment region to pin to the node's corner as a string enum.",
    }),
}).annotate({ description: 'Position of a region comment on the canvas.' })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const FrameOffsetRegionSchema = Schema.Struct({
  node_id: Schema.String.annotate({ description: 'Unique id specifying the frame.' }),
  node_offset: VectorSchema.annotate({
    description: '2D vector offset within the frame from the top-left corner.',
  }),
  region_height: Schema.Number.annotate({
    description: 'The height of the comment region. Must be greater than 0.',
  }),
  region_width: Schema.Number.annotate({
    description: 'The width of the comment region. Must be greater than 0.',
  }),
  comment_pin_corner: Schema.Literals(['top-left', 'top-right', 'bottom-left', 'bottom-right'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('bottom-right')))
    .annotate({
      description: "The corner of the comment region to pin to the node's corner as a string enum.",
    }),
}).annotate({
  description: 'Position of a region comment relative to the frame to which it is attached.',
})

export type FrameOffsetRegion = Schema.Schema.Type<typeof FrameOffsetRegionSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique stable id of the user.' }),
  handle: Schema.String.annotate({ description: 'Name of the user.' }),
  img_url: Schema.String.annotate({ description: "URL link to the user's profile image." }),
}).annotate({ description: 'A description of a user.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const EmojiSchema = Schema.String.annotate({
  description:
    'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
})

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const ReactionSchema = Schema.Struct({
  user: UserSchema.annotate({ description: 'The user who left the reaction.' }),
  emoji: EmojiSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time at which the reaction was left.' }),
}).annotate({ description: 'A reaction left by a user.' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const CommentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for comment.' }),
  client_meta: Schema.Union([
    VectorSchema,
    FrameOffsetSchema,
    RegionSchema,
    FrameOffsetRegionSchema,
  ]).annotate({
    description:
      'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
  }),
  file_key: Schema.String.annotate({ description: 'The file in which the comment lives' }),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If present, the id of the comment to which this is the reply',
    }),
  ),
  user: UserSchema.annotate({ description: 'The user who left the comment' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time at which the comment was left' }),
  resolved_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'If set, the UTC ISO 8601 time the comment was resolved' }),
  ),
  message: Schema.String.annotate({ description: 'The content of the comment' }),
  order_id: Schema.NullOr(Schema.String).annotate({
    description: 'Only set for top level comments. The number displayed with the comment in the UI',
  }),
  reactions: Schema.Array(ReactionSchema).annotate({
    description: 'An array of reactions to the comment',
  }),
}).annotate({ description: 'A comment or reply left by a user.' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const FrameInfoSchema = Schema.Struct({
  nodeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the frame node within the file.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the frame node.' })),
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The background color of the frame node.' }),
  ),
  pageId: Schema.String.annotate({ description: 'The ID of the page containing the frame node.' }),
  pageName: Schema.String.annotate({
    description: 'The name of the page containing the frame node.',
  }),
  containingStateGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        nodeId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the state group node.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the state group node.' }),
        ),
      }),
      Schema.Null,
    ]).annotate({
      description: 'Deprecated - Use containingComponentSet instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  containingComponentSet: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        nodeId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the component set node.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the component set node.' }),
        ),
      }),
      Schema.Null,
    ]).annotate({ description: 'The component set node that contains the frame node.' }),
  ),
}).annotate({ description: 'Data on the frame a component resides in.' })

export type FrameInfo = Schema.Schema.Type<typeof FrameInfoSchema>

export const PublishedComponentSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The unique identifier for the component.' }),
  file_key: Schema.String.annotate({
    description: 'The unique identifier of the Figma file that contains the component.',
  }),
  node_id: Schema.String.annotate({
    description: 'The unique identifier of the component node within the Figma file.',
  }),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to a thumbnail image of the component.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the component.' }),
  description: Schema.String.annotate({
    description: 'The description of the component as entered by the publisher.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the component was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the component was last updated.' }),
  user: UserSchema.annotate({ description: 'The user who last updated the component.' }),
  containing_frame: Schema.optionalKey(
    FrameInfoSchema.annotate({ description: 'The containing frame of the component.' }),
  ),
}).annotate({
  description:
    'An arrangement of published UI elements that can be instantiated across figma files.',
})

export type PublishedComponent = Schema.Schema.Type<typeof PublishedComponentSchema>

export const PublishedComponentSetSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The unique identifier for the component set.' }),
  file_key: Schema.String.annotate({
    description: 'The unique identifier of the Figma file that contains the component set.',
  }),
  node_id: Schema.String.annotate({
    description: 'The unique identifier of the component set node within the Figma file.',
  }),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to a thumbnail image of the component set.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the component set.' }),
  description: Schema.String.annotate({
    description: 'The description of the component set as entered by the publisher.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the component set was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the component set was last updated.' }),
  user: UserSchema.annotate({ description: 'The user who last updated the component set.' }),
  containing_frame: Schema.optionalKey(
    FrameInfoSchema.annotate({ description: 'The containing frame of the component set.' }),
  ),
}).annotate({ description: 'A node containing a set of variants of a component.' })

export type PublishedComponentSet = Schema.Schema.Type<typeof PublishedComponentSetSchema>

export const PublishedStyleSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The unique identifier for the style' }),
  file_key: Schema.String.annotate({
    description: 'The unique identifier of the Figma file that contains the style.',
  }),
  node_id: Schema.String.annotate({ description: 'ID of the style node within the figma file' }),
  style_type: StyleTypeSchema,
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to a thumbnail image of the style.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the style.' }),
  description: Schema.String.annotate({
    description: 'The description of the style as entered by the publisher.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the style was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time when the style was last updated.' }),
  user: UserSchema.annotate({ description: 'The user who last updated the style.' }),
  sort_position: Schema.String.annotate({
    description: 'A user specified order number by which the style can be sorted.',
  }),
}).annotate({ description: 'A set of published properties that can be applied to nodes.' })

export type PublishedStyle = Schema.Schema.Type<typeof PublishedStyleSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the project.' }),
  name: Schema.String.annotate({ description: 'The name of the project.' }),
}).annotate({
  description: 'A Project can be identified by both the Project name, and the Project ID.',
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const VersionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for version' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time at which the version was created' }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label given to the version in the editor',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the version as entered in the editor',
  }),
  user: UserSchema.annotate({ description: 'The user that created the version' }),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to a thumbnail image of the file version.' }),
  ),
}).annotate({ description: 'A version of a file' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const CreateFolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the folder.' }),
    sharing_audience_control: Schema.Literals([
      'plan_view',
      'plan_edit',
      'invite_only',
      'workspace_view',
      'workspace_edit',
    ]).annotate({
      description:
        'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'sharing_audience_control'].includes(key)),
    ),
  )
  .annotate({ description: 'Properties for the folder to create.' })

export type CreateFolderRequest = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const FolderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the folder.' }),
  name: Schema.String.annotate({ description: 'The name of the folder.' }),
  parent_folder_id: Schema.NullOr(Schema.String).annotate({
    description:
      "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
  }),
  sharing_audience_control: Schema.optionalKey(
    Schema.Literals([
      'plan_view',
      'plan_edit',
      'invite_only',
      'workspace_view',
      'workspace_edit',
    ]).annotate({ description: 'The audience that can access the folder.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the folder was created.' }),
  ),
}).annotate({
  description:
    'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
})

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const WebhookV2EventSchema = Schema.Literals([
  'PING',
  'FILE_UPDATE',
  'FILE_VERSION_UPDATE',
  'FILE_DELETE',
  'LIBRARY_PUBLISH',
  'FILE_COMMENT',
  'DEV_MODE_STATUS_UPDATE',
]).annotate({
  description: 'An enum representing the possible events that a webhook can subscribe to',
})

export type WebhookV2Event = Schema.Schema.Type<typeof WebhookV2EventSchema>

export const WebhookV2StatusSchema = Schema.Literals(['ACTIVE', 'PAUSED']).annotate({
  description:
    'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
})

export type WebhookV2Status = Schema.Schema.Type<typeof WebhookV2StatusSchema>

export const WebhookV2Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the webhook' }),
  event_type: WebhookV2EventSchema.annotate({ description: 'The event this webhook triggers on' }),
  team_id: Schema.String.annotate({
    description:
      'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
    jsonSchemaDeprecated: true,
  }),
  context: Schema.String.annotate({
    description:
      'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
  }),
  context_id: Schema.String.annotate({
    description: 'The ID of the context this webhook is attached to',
  }),
  plan_api_id: Schema.String.annotate({
    description: 'The plan API ID of the team or organization where this webhook was created',
  }),
  status: WebhookV2StatusSchema.annotate({ description: 'The current status of the webhook' }),
  client_id: Schema.NullOr(Schema.String).annotate({
    description: 'The client ID of the OAuth application that registered this webhook, if any',
  }),
  passcode: Schema.String.annotate({
    description:
      'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
  }),
  endpoint: Schema.String.annotate({
    description: 'The endpoint that will be hit when the webhook is triggered',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description:
      'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
  }),
}).annotate({
  description: 'A description of an HTTP webhook (from Figma back to your application)',
})

export type WebhookV2 = Schema.Schema.Type<typeof WebhookV2Schema>

export const WebhookV2RequestInfoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the webhook' }),
  endpoint: Schema.String.annotate({ description: 'The actual endpoint the request was sent to' }),
  payload: Schema.Struct({}).annotate({
    description: 'The contents of the request that was sent to the endpoint',
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'UTC ISO 8601 timestamp of when the request was sent' }),
}).annotate({ description: 'Information regarding the request sent to a webhook endpoint' })

export type WebhookV2RequestInfo = Schema.Schema.Type<typeof WebhookV2RequestInfoSchema>

export const WebhookV2ResponseInfoSchema = Schema.NullOr(
  Schema.Struct({
    status: Schema.String.annotate({ description: 'HTTP status code of the response' }),
    received_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC ISO 8601 timestamp of when the response was received' }),
  }),
).annotate({ description: 'Information regarding the reply sent back from a webhook endpoint' })

export type WebhookV2ResponseInfo = Schema.Schema.Type<typeof WebhookV2ResponseInfoSchema>

export const WebhookV2RequestSchema = Schema.Struct({
  webhook_id: Schema.String.annotate({
    description: 'The ID of the webhook the requests were sent to',
  }),
  request_info: WebhookV2RequestInfoSchema,
  response_info: WebhookV2ResponseInfoSchema,
  error_msg: Schema.NullOr(Schema.String).annotate({
    description: 'Error message for this request. NULL if no error occurred',
  }),
}).annotate({
  description: 'Information regarding the most recent interactions sent to a webhook endpoint',
})

export type WebhookV2Request = Schema.Schema.Type<typeof WebhookV2RequestSchema>

export const LibraryItemDataSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Unique identifier for the library item' }),
  name: Schema.String.annotate({ description: 'Name of the library item' }),
}).annotate({
  description:
    'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
})

export type LibraryItemData = Schema.Schema.Type<typeof LibraryItemDataSchema>

export const CommentFragmentSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment text that is set if a fragment is text based' }),
  ),
  mention: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User id that is set if a fragment refers to a user mention',
    }),
  ),
}).annotate({
  description:
    'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
})

export type CommentFragment = Schema.Schema.Type<typeof CommentFragmentSchema>

export const WebhookBasePayloadSchema = Schema.Struct({
  passcode: Schema.String.annotate({
    description:
      'The passcode specified when the webhook was created, should match what was initially provided',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'UTC ISO 8601 timestamp of when the event was triggered.' }),
  webhook_id: Schema.String.annotate({
    description: 'The id of the webhook that caused the callback',
  }),
})

export type WebhookBasePayload = Schema.Schema.Type<typeof WebhookBasePayloadSchema>

export const WebhookPingPayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({ event_type: Schema.Literal('PING') })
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
})()

export type WebhookPingPayload = Schema.Schema.Type<typeof WebhookPingPayloadSchema>

export const WebhookFileUpdatePayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('FILE_UPDATE'),
    file_key: Schema.String.annotate({ description: 'The key of the file that was updated' }),
    file_name: Schema.String.annotate({ description: 'The name of the file that was updated' }),
  })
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
})()

export type WebhookFileUpdatePayload = Schema.Schema.Type<typeof WebhookFileUpdatePayloadSchema>

export const WebhookFileDeletePayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('FILE_DELETE'),
    file_key: Schema.String.annotate({ description: 'The key of the file that was deleted' }),
    file_name: Schema.String.annotate({ description: 'The name of the file that was deleted' }),
    triggered_by: UserSchema.annotate({
      description: 'The user that deleted the file and triggered this event',
    }),
  })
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
})()

export type WebhookFileDeletePayload = Schema.Schema.Type<typeof WebhookFileDeletePayloadSchema>

export const WebhookFileVersionUpdatePayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('FILE_VERSION_UPDATE'),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC ISO 8601 timestamp of when the version was created' }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the version in the version history' }),
    ),
    file_key: Schema.String.annotate({ description: 'The key of the file that was updated' }),
    file_name: Schema.String.annotate({ description: 'The name of the file that was updated' }),
    triggered_by: UserSchema.annotate({
      description: 'The user that created the named version and triggered this event',
    }),
    version_id: Schema.String.annotate({ description: 'ID of the published version' }),
  })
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
})()

export type WebhookFileVersionUpdatePayload = Schema.Schema.Type<
  typeof WebhookFileVersionUpdatePayloadSchema
>

export const WebhookLibraryPublishPayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('LIBRARY_PUBLISH'),
    created_components: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Components that were created by the library publish',
    }),
    created_styles: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Styles that were created by the library publish',
    }),
    created_variables: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Variables that were created by the library publish',
    }),
    modified_components: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Components that were modified by the library publish',
    }),
    modified_styles: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Styles that were modified by the library publish',
    }),
    modified_variables: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Variables that were modified by the library publish',
    }),
    deleted_components: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Components that were deleted by the library publish',
    }),
    deleted_styles: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Styles that were deleted by the library publish',
    }),
    deleted_variables: Schema.Array(LibraryItemDataSchema).annotate({
      description: 'Variables that were deleted by the library publish',
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the library publish' }),
    ),
    file_key: Schema.String.annotate({ description: 'The key of the file that was published' }),
    file_name: Schema.String.annotate({ description: 'The name of the file that was published' }),
    library_item: LibraryItemDataSchema.annotate({
      description: 'The library item that was published',
    }),
    triggered_by: UserSchema.annotate({
      description: 'The user that published the library and triggered this event',
    }),
  })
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
})()

export type WebhookLibraryPublishPayload = Schema.Schema.Type<
  typeof WebhookLibraryPublishPayloadSchema
>

export const WebhookFileCommentPayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('FILE_COMMENT'),
    comment: Schema.Array(CommentFragmentSchema).annotate({
      description: 'Contents of the comment itself',
    }),
    comment_id: Schema.String.annotate({ description: 'Unique identifier for comment' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC ISO 8601 time at which the comment was left' }),
    file_key: Schema.String.annotate({ description: 'The key of the file that was commented on' }),
    file_name: Schema.String.annotate({
      description: 'The name of the file that was commented on',
    }),
    mentions: Schema.optionalKey(
      Schema.Array(UserSchema).annotate({
        description: 'Users that were mentioned in the comment',
      }),
    ),
    triggered_by: UserSchema.annotate({
      description: 'The user that made the comment and triggered this event',
    }),
  })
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
})()

export type WebhookFileCommentPayload = Schema.Schema.Type<typeof WebhookFileCommentPayloadSchema>

export const DevResourceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the dev resource' }),
  name: Schema.String.annotate({ description: 'The name of the dev resource.' }),
  url: Schema.String.annotate({ description: 'The URL of the dev resource.' }),
  file_key: Schema.String.annotate({ description: 'The file key where the dev resource belongs.' }),
  node_id: Schema.String.annotate({
    description: 'The target node to attach the dev resource to.',
  }),
}).annotate({ description: 'A dev resource in a file' })

export type DevResource = Schema.Schema.Type<typeof DevResourceSchema>

export const WebhookDevModeStatusUpdatePayloadSchema = (() => {
  const M0 = WebhookBasePayloadSchema
  const M1 = Schema.Struct({
    event_type: Schema.Literal('DEV_MODE_STATUS_UPDATE'),
    file_key: Schema.String.annotate({ description: 'The key of the file that was updated' }),
    file_name: Schema.String.annotate({ description: 'The name of the file that was updated' }),
    node_id: Schema.String.annotate({
      description: 'The id of the node where the Dev Mode status changed. For example, "43:2"',
    }),
    related_links: Schema.Array(DevResourceSchema).annotate({
      description: 'An array of related links that have been applied to the layer in the file',
    }),
    status: Schema.String.annotate({
      description: 'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"',
    }),
    triggered_by: UserSchema.annotate({
      description: 'The user that made the status change and triggered the event',
    }),
  })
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
})()

export type WebhookDevModeStatusUpdatePayload = Schema.Schema.Type<
  typeof WebhookDevModeStatusUpdatePayloadSchema
>

export const ActivityLogUserEntitySchema = Schema.Struct({
  type: Schema.Literal('user').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique stable id of the user.' }),
  name: Schema.String.annotate({ description: 'Name of the user.' }),
  email: Schema.String.annotate({ description: "Email associated with the user's account." }),
}).annotate({ description: 'A Figma user' })

export type ActivityLogUserEntity = Schema.Schema.Type<typeof ActivityLogUserEntitySchema>

export const LinkAccessSchema = Schema.Literals([
  'view',
  'edit',
  'org_view',
  'org_edit',
  'inherit',
]).annotate({ description: 'Access policy for users who have the link to the resource.' })

export type LinkAccess = Schema.Schema.Type<typeof LinkAccessSchema>

export const ActivityLogFileEntitySchema = Schema.Struct({
  type: Schema.Literal('file').annotate({ description: 'The type of entity.' }),
  key: Schema.String.annotate({ description: 'Unique identifier of the file.' }),
  name: Schema.String.annotate({ description: 'Name of the file.' }),
  editor_type: Schema.Literals(['figma', 'figjam']).annotate({
    description: 'Indicates if the object is a file on Figma Design or FigJam.',
  }),
  link_access: LinkAccessSchema.annotate({
    description: 'Access policy for users who have the link to the file.',
  }),
  proto_link_access: Schema.Literals(['view', 'org_view', 'inherit']).annotate({
    description: "Access policy for users who have the link to the file's prototype.",
  }),
}).annotate({ description: 'A Figma Design or FigJam file' })

export type ActivityLogFileEntity = Schema.Schema.Type<typeof ActivityLogFileEntitySchema>

export const ActivityLogFileRepoEntitySchema = Schema.Struct({
  type: Schema.Literal('file_repo').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the file branch.' }),
  name: Schema.String.annotate({ description: 'Name of the file.' }),
  main_file_key: Schema.String.annotate({ description: 'Key of the main file.' }),
}).annotate({
  description: 'A file branch that diverges from and can be merged back into the main file',
})

export type ActivityLogFileRepoEntity = Schema.Schema.Type<typeof ActivityLogFileRepoEntitySchema>

export const ActivityLogProjectEntitySchema = Schema.Struct({
  type: Schema.Literal('project').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the project.' }),
  name: Schema.String.annotate({ description: 'Name of the project.' }),
}).annotate({ description: 'A project that a collection of Figma files are grouped under' })

export type ActivityLogProjectEntity = Schema.Schema.Type<typeof ActivityLogProjectEntitySchema>

export const ActivityLogTeamEntitySchema = Schema.Struct({
  type: Schema.Literal('team').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the team.' }),
  name: Schema.String.annotate({ description: 'Name of the team.' }),
}).annotate({ description: 'A Figma team that contains multiple users and projects' })

export type ActivityLogTeamEntity = Schema.Schema.Type<typeof ActivityLogTeamEntitySchema>

export const ActivityLogWorkspaceEntitySchema = Schema.Struct({
  type: Schema.Literal('workspace').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the workspace.' }),
  name: Schema.String.annotate({ description: 'Name of the workspace.' }),
}).annotate({
  description:
    'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
})

export type ActivityLogWorkspaceEntity = Schema.Schema.Type<typeof ActivityLogWorkspaceEntitySchema>

export const ActivityLogOrgEntitySchema = Schema.Struct({
  type: Schema.Literal('org').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the organization.' }),
  name: Schema.String.annotate({ description: 'Name of the organization.' }),
}).annotate({ description: 'A Figma organization' })

export type ActivityLogOrgEntity = Schema.Schema.Type<typeof ActivityLogOrgEntitySchema>

export const ActivityLogPluginEntitySchema = Schema.Struct({
  type: Schema.Literal('plugin').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the plugin.' }),
  name: Schema.String.annotate({ description: 'Name of the plugin.' }),
  editor_type: Schema.Literals(['figma', 'figjam']).annotate({
    description: 'Indicates if the object is a plugin is available on Figma Design or FigJam.',
  }),
}).annotate({ description: 'A Figma plugin' })

export type ActivityLogPluginEntity = Schema.Schema.Type<typeof ActivityLogPluginEntitySchema>

export const ActivityLogWidgetEntitySchema = Schema.Struct({
  type: Schema.Literal('widget').annotate({ description: 'The type of entity.' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the widget.' }),
  name: Schema.String.annotate({ description: 'Name of the widget.' }),
  editor_type: Schema.Literals(['figma', 'figjam']).annotate({
    description: 'Indicates if the object is a widget available on Figma Design or FigJam.',
  }),
}).annotate({ description: 'A Figma widget' })

export type ActivityLogWidgetEntity = Schema.Schema.Type<typeof ActivityLogWidgetEntitySchema>

export const ActivityLogSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the event.' }),
  timestamp: Schema.Number.annotate({
    description: 'The timestamp of the event in seconds since the Unix epoch.',
  }),
  actor: Schema.NullOr(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('user').annotate({ description: 'The type of the user.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user.' })),
      name: Schema.String.annotate({
        description:
          'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
      }),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the user.' })),
    }),
  ).annotate({ description: 'The user who performed the action.' }),
  action: Schema.Struct({
    type: Schema.String.annotate({ description: 'The type of the action.' }),
    details: Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'Metadata of the action. Each action type supports its own metadata attributes.',
    }),
  }).annotate({ description: 'The task or activity the actor performed.' }),
  entity: Schema.Union([
    (() => {
      const M0 = ActivityLogUserEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('user') })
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
    })(),
    (() => {
      const M0 = ActivityLogFileEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
    })(),
    (() => {
      const M0 = ActivityLogFileRepoEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('file_repo') })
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
    })(),
    (() => {
      const M0 = ActivityLogProjectEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('project') })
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
    })(),
    (() => {
      const M0 = ActivityLogTeamEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('team') })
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
    })(),
    (() => {
      const M0 = ActivityLogWorkspaceEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('workspace') })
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
    })(),
    (() => {
      const M0 = ActivityLogOrgEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('org') })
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
    })(),
    (() => {
      const M0 = ActivityLogPluginEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('plugin') })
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
    })(),
    (() => {
      const M0 = ActivityLogWidgetEntitySchema
      const M1 = Schema.Struct({ type: Schema.Literal('widget') })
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
    })(),
  ]).annotate({
    description:
      'The resource the actor took the action on. It can be a user, file, project or other resource types.',
  }),
  context: Schema.Struct({
    client_name: Schema.NullOr(Schema.String).annotate({
      description: 'The third-party application that triggered the event, if applicable.',
    }),
    ip_address: Schema.String.annotate({
      description: 'The IP address from of the client that sent the event request.',
    }),
    is_figma_support_team_action: Schema.Boolean.annotate({
      description: "If Figma's Support team triggered the event. This is either true or false.",
    }),
    org_id: Schema.String.annotate({
      description: 'The id of the organization where the event took place.',
    }),
    team_id: Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the team where the event took place -- if this took place in a specific team.',
    }),
  }).annotate({ description: 'Contextual information about the event.' }),
}).annotate({ description: 'An event returned by the Activity Logs API.' })

export type ActivityLog = Schema.Schema.Type<typeof ActivityLogSchema>

export const DeveloperLogActionSchema = Schema.Struct({
  event_name: Schema.String.annotate({
    description: 'The route path (for REST API requests) or tool name (for MCP server calls).',
  }),
  event_source: Schema.Literals(['rest_api', 'mcp_server']).annotate({
    description: 'The source of the event.',
  }),
}).annotate({ description: 'The API endpoint or tool that was called.' })

export type DeveloperLogAction = Schema.Schema.Type<typeof DeveloperLogActionSchema>

export const DeveloperLogActorSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
    }),
  ),
  user_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
    }),
  ),
  user_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
    }),
  ),
  token_name: Schema.String.annotate({
    description: 'The name of the token, or the OAuth app name for OAuth tokens.',
  }),
  token_type: Schema.Literals(['developer_token', 'plan_access_token', 'oauth_token']).annotate({
    description: 'The type of token used for authentication.',
  }),
}).annotate({ description: 'The token used and associated user for the request.' })

export type DeveloperLogActor = Schema.Schema.Type<typeof DeveloperLogActorSchema>

export const DeveloperLogResourceSchema = Schema.Struct({
  id_or_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['file', 'team', 'project'])).annotate({
      description:
        'The type of resource; null for requests without an associated resource (e.g. activity logs).',
    }),
  ),
  org_id: Schema.String.annotate({
    description:
      'The ID of the organization associated with the request (e.g. that owns the resource).',
  }),
}).annotate({ description: 'The resource accessed by the request.' })

export type DeveloperLogResource = Schema.Schema.Type<typeof DeveloperLogResourceSchema>

export const DeveloperLogContextSchema = Schema.Struct({
  ip_address: Schema.String.annotate({
    description: 'The IP address of the client that made the request.',
  }),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The city of the client, if available.' }),
  ),
  country_region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The region of the client, if available.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The country of the client, if available.',
    }),
  ),
}).annotate({ description: 'Context about the request.' })

export type DeveloperLogContext = Schema.Schema.Type<typeof DeveloperLogContextSchema>

export const DeveloperLogSchema = Schema.Struct({
  uuid: Schema.String.annotate({ description: 'The unique identifier of the log entry.' }),
  timestamp: Schema.String.annotate({
    description: 'The ISO 8601 timestamp of when the request was made.',
  }),
  action: DeveloperLogActionSchema,
  actor: DeveloperLogActorSchema,
  resource: DeveloperLogResourceSchema,
  context: DeveloperLogContextSchema,
}).annotate({
  description: 'A log entry from the Developer Log, representing a REST API or MCP server request.',
})

export type DeveloperLog = Schema.Schema.Type<typeof DeveloperLogSchema>

export const AiUsageDailyRowSchema = Schema.Struct({
  plan_id: Schema.String.annotate({ description: 'The id of the plan the usage belongs to.' }),
  user_id: Schema.String.annotate({
    description: 'The id of the Figma user that consumed the credits.',
  }),
  user_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
    }),
  ),
  day: Schema.String.annotate({
    description: 'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
  }),
  editor_type: Schema.Literals([
    'design',
    'figjam',
    'slides',
    'sites',
    'buzz',
    'make',
    'not_applicable',
  ]).annotate({
    description:
      'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
  }),
  seat_credits_sum: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
  }),
  plan_credits_sum: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
  }),
  workspace_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
    }),
  ),
  workspace_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
    }),
  ),
  license_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
    }),
  ),
  license_group_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
    }),
  ),
  metering_period_start: Schema.String.annotate({
    description:
      'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
  }),
  metering_period_end: Schema.String.annotate({
    description:
      'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
  }),
}).annotate({ description: 'A single per-user, per-day AI credit usage aggregate for the plan.' })

export type AiUsageDailyRow = Schema.Schema.Type<typeof AiUsageDailyRowSchema>

export const PaymentStatusSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['UNPAID', 'PAID', 'TRIAL']).annotate({
      description:
        'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
    }),
  ),
}).annotate({ description: "An object describing the user's payment status." })

export type PaymentStatus = Schema.Schema.Type<typeof PaymentStatusSchema>

export const PaymentInformationSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description:
      'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
  }),
  resource_id: Schema.String.annotate({
    description:
      'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
  }),
  resource_type: Schema.Literals(['PLUGIN', 'WIDGET', 'COMMUNITY_FILE']).annotate({
    description: 'The type of the resource.',
  }),
  payment_status: PaymentStatusSchema,
  date_of_purchase: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
    }),
  ),
}).annotate({
  description:
    "An object describing a user's payment information for a plugin, widget, or Community file.",
})

export type PaymentInformation = Schema.Schema.Type<typeof PaymentInformationSchema>

export const VariableScopeSchema = Schema.Literals([
  'ALL_SCOPES',
  'TEXT_CONTENT',
  'CORNER_RADIUS',
  'WIDTH_HEIGHT',
  'GAP',
  'ALL_FILLS',
  'FRAME_FILL',
  'SHAPE_FILL',
  'TEXT_FILL',
  'STROKE_COLOR',
  'STROKE_FLOAT',
  'EFFECT_FLOAT',
  'EFFECT_COLOR',
  'OPACITY',
  'COLOR_OPACITY',
  'FONT_FAMILY',
  'FONT_STYLE',
  'FONT_WEIGHT',
  'FONT_SIZE',
  'LINE_HEIGHT',
  'LETTER_SPACING',
  'PARAGRAPH_SPACING',
  'PARAGRAPH_INDENT',
  'FONT_VARIATIONS',
]).annotate({
  description:
    'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
})

export type VariableScope = Schema.Schema.Type<typeof VariableScopeSchema>

export const VariableCodeSyntaxSchema = Schema.Struct({
  WEB: Schema.optionalKey(Schema.String),
  ANDROID: Schema.optionalKey(Schema.String),
  iOS: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
})

export type VariableCodeSyntax = Schema.Schema.Type<typeof VariableCodeSyntaxSchema>

export const VariableComposedColorSchema = Schema.Union([
  Schema.Struct({ color: Schema.Union([RGBSchema, RGBASchema]), opacity: VariableAliasSchema }),
  Schema.Struct({
    color: VariableAliasSchema,
    opacity: Schema.Union([Schema.Number, VariableAliasSchema]),
  }),
]).annotate({ description: 'A color with an independently authored opacity.' })

export type VariableComposedColor = Schema.Schema.Type<typeof VariableComposedColorSchema>

export const VariableValueSchema = Schema.Union([
  Schema.Boolean,
  Schema.Number,
  Schema.String,
  RGBSchema,
  RGBASchema,
  VariableAliasSchema,
  VariableComposedColorSchema,
  Schema.Null,
]).annotate({
  description:
    "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
})

export type VariableValue = Schema.Schema.Type<typeof VariableValueSchema>

export const LocalVariableCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of this variable collection.' }),
  name: Schema.String.annotate({ description: 'The name of this variable collection.' }),
  key: Schema.String.annotate({ description: 'The key of this variable collection.' }),
  modes: Schema.Array(
    Schema.Struct({
      modeId: Schema.String.annotate({ description: 'The unique identifier of this mode.' }),
      parentModeId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of this mode.' }),
    }),
  ).annotate({ description: 'The modes of this variable collection.' }),
  defaultModeId: Schema.String.annotate({ description: 'The id of the default mode.' }),
  remote: Schema.Boolean.annotate({ description: 'Whether this variable collection is remote.' }),
  isExtension: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this variable collection is an extension of another variable collection.',
    }),
  ),
  parentVariableCollectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
    }),
  ),
  rootVariableCollectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
    }),
  ),
  variableOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, VariableValueSchema)).annotate({
      description:
        'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
    }),
  ),
  hiddenFromPublishing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this variable collection is hidden when publishing the current file as a library.',
  }),
  variableIds: Schema.Array(Schema.String).annotate({
    description:
      'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
  }),
}).annotate({ description: 'A grouping of related Variable objects each with the same modes.' })

export type LocalVariableCollection = Schema.Schema.Type<typeof LocalVariableCollectionSchema>

export const LocalVariableSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of this variable.' }),
  name: Schema.String.annotate({ description: 'The name of this variable.' }),
  key: Schema.String.annotate({ description: 'The key of this variable.' }),
  variableCollectionId: Schema.String.annotate({
    description: 'The id of the variable collection that contains this variable.',
  }),
  resolvedType: VariableResolvedDataTypeSchema.annotate({
    description: 'The resolved type of the variable.',
  }),
  valuesByMode: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.Boolean,
      Schema.Number,
      Schema.String,
      RGBASchema,
      VariableAliasSchema,
      VariableComposedColorSchema,
    ]),
  ).annotate({ description: 'The values for each mode of this variable.' }),
  remote: Schema.Boolean.annotate({ description: 'Whether this variable is remote.' }),
  description: Schema.String.annotate({ description: 'The description of this variable.' }),
  hiddenFromPublishing: Schema.Boolean.annotate({
    description:
      'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
  }),
  scopes: Schema.Array(VariableScopeSchema).annotate({
    description:
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
  }),
  codeSyntax: VariableCodeSyntaxSchema,
  deletedButReferenced: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
  }),
}).annotate({
  description:
    'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
})

export type LocalVariable = Schema.Schema.Type<typeof LocalVariableSchema>

export const PublishedVariableCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of this variable collection.' }),
  subscribed_id: Schema.String.annotate({
    description:
      'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
  }),
  name: Schema.String.annotate({ description: 'The name of this variable collection.' }),
  key: Schema.String.annotate({ description: 'The key of this variable collection.' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
  }),
}).annotate({ description: 'A grouping of related Variable objects each with the same modes.' })

export type PublishedVariableCollection = Schema.Schema.Type<
  typeof PublishedVariableCollectionSchema
>

export const PublishedVariableSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of this variable.' }),
  subscribed_id: Schema.String.annotate({
    description:
      'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
  }),
  name: Schema.String.annotate({ description: 'The name of this variable.' }),
  key: Schema.String.annotate({ description: 'The key of this variable.' }),
  variableCollectionId: Schema.String.annotate({
    description: 'The id of the variable collection that contains this variable.',
  }),
  resolvedDataType: VariableResolvedDataTypeSchema.annotate({
    description: 'The resolved type of the variable.',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC ISO 8601 time at which the variable was last updated.' }),
}).annotate({
  description:
    'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
})

export type PublishedVariable = Schema.Schema.Type<typeof PublishedVariableSchema>

export const VariableCollectionCreateSchema = Schema.Struct({
  action: Schema.Literal('CREATE').annotate({
    description: 'The action to perform for the variable collection.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A temporary id for this variable collection.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of this variable collection.' }),
  initialModeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
    }),
  ),
  hiddenFromPublishing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this variable collection is hidden when publishing the current file as a library.',
  }),
  parentVariableCollectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the parent variable collection that this variable collection is extending from.',
    }),
  ),
  initialModeIdToParentModeIdMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
    }),
  ),
}).annotate({
  description: 'An object that contains details about creating a `VariableCollection`.',
})

export type VariableCollectionCreate = Schema.Schema.Type<typeof VariableCollectionCreateSchema>

export const VariableCollectionUpdateSchema = Schema.Struct({
  action: Schema.Literal('UPDATE').annotate({
    description: 'The action to perform for the variable collection.',
  }),
  id: Schema.String.annotate({ description: 'The id of the variable collection to update.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this variable collection.' }),
  ),
  hiddenFromPublishing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this variable collection is hidden when publishing the current file as a library.',
  }),
}).annotate({
  description: 'An object that contains details about updating a `VariableCollection`.',
})

export type VariableCollectionUpdate = Schema.Schema.Type<typeof VariableCollectionUpdateSchema>

export const VariableCollectionDeleteSchema = Schema.Struct({
  action: Schema.Literal('DELETE').annotate({
    description: 'The action to perform for the variable collection.',
  }),
  id: Schema.String.annotate({ description: 'The id of the variable collection to delete.' }),
}).annotate({
  description: 'An object that contains details about deleting a `VariableCollection`.',
})

export type VariableCollectionDelete = Schema.Schema.Type<typeof VariableCollectionDeleteSchema>

export const VariableCollectionChangeSchema = Schema.Union([
  (() => {
    const M0 = VariableCollectionCreateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('CREATE') })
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
  })(),
  (() => {
    const M0 = VariableCollectionUpdateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('UPDATE') })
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
  })(),
  (() => {
    const M0 = VariableCollectionDeleteSchema
    const M1 = Schema.Struct({ action: Schema.Literal('DELETE') })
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
  })(),
])

export type VariableCollectionChange = Schema.Schema.Type<typeof VariableCollectionChangeSchema>

export const VariableModeCreateSchema = Schema.Struct({
  action: Schema.Literal('CREATE').annotate({
    description: 'The action to perform for the variable mode.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A temporary id for this variable mode.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of this variable mode.' }),
  variableCollectionId: Schema.String.annotate({
    description:
      'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
  }),
}).annotate({ description: 'An object that contains details about creating a `VariableMode`.' })

export type VariableModeCreate = Schema.Schema.Type<typeof VariableModeCreateSchema>

export const VariableModeUpdateSchema = Schema.Struct({
  action: Schema.Literal('UPDATE').annotate({
    description: 'The action to perform for the variable mode.',
  }),
  id: Schema.String.annotate({ description: 'The id of the variable mode to update.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this variable mode.' }),
  ),
  variableCollectionId: Schema.String.annotate({
    description:
      'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
  }),
}).annotate({ description: 'An object that contains details about updating a `VariableMode`.' })

export type VariableModeUpdate = Schema.Schema.Type<typeof VariableModeUpdateSchema>

export const VariableModeDeleteSchema = Schema.Struct({
  action: Schema.Literal('DELETE').annotate({
    description: 'The action to perform for the variable mode.',
  }),
  id: Schema.String.annotate({
    description:
      'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
  }),
}).annotate({ description: 'An object that contains details about deleting a `VariableMode`.' })

export type VariableModeDelete = Schema.Schema.Type<typeof VariableModeDeleteSchema>

export const VariableModeChangeSchema = Schema.Union([
  (() => {
    const M0 = VariableModeCreateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('CREATE') })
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
  })(),
  (() => {
    const M0 = VariableModeUpdateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('UPDATE') })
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
  })(),
  (() => {
    const M0 = VariableModeDeleteSchema
    const M1 = Schema.Struct({ action: Schema.Literal('DELETE') })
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
  })(),
])

export type VariableModeChange = Schema.Schema.Type<typeof VariableModeChangeSchema>

export const VariableCreateSchema = Schema.Struct({
  action: Schema.Literal('CREATE').annotate({
    description: 'The action to perform for the variable.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A temporary id for this variable.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of this variable.' }),
  variableCollectionId: Schema.String.annotate({
    description:
      'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
  }),
  resolvedType: VariableResolvedDataTypeSchema.annotate({
    description: 'The resolved type of the variable.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this variable.' }),
  ),
  hiddenFromPublishing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Whether this variable is hidden when publishing the current file as a library.',
  }),
  scopes: Schema.optionalKey(
    Schema.Array(VariableScopeSchema).annotate({
      description:
        'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    }),
  ),
  codeSyntax: Schema.optionalKey(VariableCodeSyntaxSchema),
}).annotate({ description: 'An object that contains details about creating a `Variable`.' })

export type VariableCreate = Schema.Schema.Type<typeof VariableCreateSchema>

export const VariableUpdateSchema = Schema.Struct({
  action: Schema.Literal('UPDATE').annotate({
    description: 'The action to perform for the variable.',
  }),
  id: Schema.String.annotate({ description: 'The id of the variable to update.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of this variable.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this variable.' }),
  ),
  hiddenFromPublishing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Whether this variable is hidden when publishing the current file as a library.',
  }),
  scopes: Schema.optionalKey(
    Schema.Array(VariableScopeSchema).annotate({
      description:
        'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    }),
  ),
  codeSyntax: Schema.optionalKey(VariableCodeSyntaxSchema),
}).annotate({ description: 'An object that contains details about updating a `Variable`.' })

export type VariableUpdate = Schema.Schema.Type<typeof VariableUpdateSchema>

export const VariableDeleteSchema = Schema.Struct({
  action: Schema.Literal('DELETE').annotate({
    description: 'The action to perform for the variable.',
  }),
  id: Schema.String.annotate({ description: 'The id of the variable to delete.' }),
}).annotate({ description: 'An object that contains details about deleting a `Variable`.' })

export type VariableDelete = Schema.Schema.Type<typeof VariableDeleteSchema>

export const VariableChangeSchema = Schema.Union([
  (() => {
    const M0 = VariableCreateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('CREATE') })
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
  })(),
  (() => {
    const M0 = VariableUpdateSchema
    const M1 = Schema.Struct({ action: Schema.Literal('UPDATE') })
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
  })(),
  (() => {
    const M0 = VariableDeleteSchema
    const M1 = Schema.Struct({ action: Schema.Literal('DELETE') })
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
  })(),
])

export type VariableChange = Schema.Schema.Type<typeof VariableChangeSchema>

export const VariableModeValueSchema = Schema.Struct({
  variableId: Schema.String.annotate({
    description: 'The target variable. You can use the temporary id of a variable.',
  }),
  modeId: Schema.String.annotate({
    description:
      'Must correspond to a mode in the variable collection that contains the target variable.',
  }),
  value: VariableValueSchema,
}).annotate({
  description:
    'An object that represents a value for a given mode of a variable. All properties are required.',
})

export type VariableModeValue = Schema.Schema.Type<typeof VariableModeValueSchema>

export const LibraryAnalyticsComponentActionsByAssetSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  component_key: Schema.String.annotate({ description: 'Unique, stable id of the component.' }),
  component_name: Schema.String.annotate({ description: 'Name of the component.' }),
  component_set_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique, stable id of the component set that this component belongs to.',
    }),
  ),
  component_set_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the component set that this component belongs to.',
    }),
  ),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics component actions data broken down by asset.' })

export type LibraryAnalyticsComponentActionsByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsComponentActionsByAssetSchema
>

export const LibraryAnalyticsComponentActionsByTeamSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  team_name: Schema.String.annotate({ description: 'The name of the team using the library.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the team belongs to.' }),
  ),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics action data broken down by team.' })

export type LibraryAnalyticsComponentActionsByTeam = Schema.Schema.Type<
  typeof LibraryAnalyticsComponentActionsByTeamSchema
>

export const LibraryAnalyticsComponentUsagesByAssetSchema = Schema.Struct({
  component_key: Schema.String.annotate({ description: 'Unique, stable id of the component.' }),
  component_name: Schema.String.annotate({ description: 'Name of the component.' }),
  component_set_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique, stable id of the component set that this component belongs to.',
    }),
  ),
  component_set_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the component set that this component belongs to.',
    }),
  ),
  usages: Schema.Number.annotate({
    description: 'The number of instances of the component within the organization.',
  }),
  teams_using: Schema.Number.annotate({
    description: 'The number of teams using the component within the organization.',
  }),
  files_using: Schema.Number.annotate({
    description: 'The number of files using the component within the organization.',
  }),
}).annotate({ description: 'Library analytics component usage data broken down by component.' })

export type LibraryAnalyticsComponentUsagesByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsComponentUsagesByAssetSchema
>

export const LibraryAnalyticsComponentUsagesByFileSchema = Schema.Struct({
  file_name: Schema.String.annotate({ description: 'The name of the file using the library.' }),
  team_name: Schema.String.annotate({ description: 'The name of the team the file belongs to.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the file belongs to.' }),
  ),
  usages: Schema.Number.annotate({
    description: 'The number of component instances from the library used within the file.',
  }),
}).annotate({ description: 'Library analytics component usage data broken down by file.' })

export type LibraryAnalyticsComponentUsagesByFile = Schema.Schema.Type<
  typeof LibraryAnalyticsComponentUsagesByFileSchema
>

export const LibraryAnalyticsStyleActionsByAssetSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  style_key: Schema.String.annotate({ description: 'Unique, stable id of the style.' }),
  style_name: Schema.String.annotate({ description: 'The name of the style.' }),
  style_type: Schema.String.annotate({ description: 'The type of the style.' }),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics style actions data broken down by asset.' })

export type LibraryAnalyticsStyleActionsByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsStyleActionsByAssetSchema
>

export const LibraryAnalyticsStyleActionsByTeamSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  team_name: Schema.String.annotate({ description: 'The name of the team using the library.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the team belongs to.' }),
  ),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics style action data broken down by team.' })

export type LibraryAnalyticsStyleActionsByTeam = Schema.Schema.Type<
  typeof LibraryAnalyticsStyleActionsByTeamSchema
>

export const LibraryAnalyticsStyleUsagesByAssetSchema = Schema.Struct({
  style_key: Schema.String.annotate({ description: 'Unique, stable id of the style.' }),
  style_name: Schema.String.annotate({ description: 'The name of the style.' }),
  style_type: Schema.String.annotate({ description: 'The type of the style.' }),
  usages: Schema.Number.annotate({
    description: 'The number of usages of the style within the organization.',
  }),
  teams_using: Schema.Number.annotate({
    description: 'The number of teams using the style within the organization.',
  }),
  files_using: Schema.Number.annotate({
    description: 'The number of files using the style within the organization.',
  }),
}).annotate({ description: 'Library analytics style usage data broken down by component.' })

export type LibraryAnalyticsStyleUsagesByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsStyleUsagesByAssetSchema
>

export const LibraryAnalyticsStyleUsagesByFileSchema = Schema.Struct({
  file_name: Schema.String.annotate({ description: 'The name of the file using the library.' }),
  team_name: Schema.String.annotate({ description: 'The name of the team the file belongs to.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the file belongs to.' }),
  ),
  usages: Schema.Number.annotate({
    description: 'The number of times styles from this library are used within the file.',
  }),
}).annotate({ description: 'Library analytics style usage data broken down by file.' })

export type LibraryAnalyticsStyleUsagesByFile = Schema.Schema.Type<
  typeof LibraryAnalyticsStyleUsagesByFileSchema
>

export const LibraryAnalyticsVariableActionsByAssetSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  variable_key: Schema.String.annotate({ description: 'Unique, stable id of the variable.' }),
  variable_name: Schema.String.annotate({ description: 'The name of the variable.' }),
  variable_type: Schema.String.annotate({ description: 'The type of the variable.' }),
  collection_key: Schema.String.annotate({
    description: 'Unique, stable id of the collection the variable belongs to.',
  }),
  collection_name: Schema.String.annotate({
    description: 'The name of the collection the variable belongs to.',
  }),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics variable actions data broken down by asset.' })

export type LibraryAnalyticsVariableActionsByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsVariableActionsByAssetSchema
>

export const LibraryAnalyticsVariableActionsByTeamSchema = Schema.Struct({
  week: Schema.String.annotate({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
  team_name: Schema.String.annotate({ description: 'The name of the team using the library.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the team belongs to.' }),
  ),
  detachments: Schema.Number.annotate({
    description: 'The number of detach events for this period.',
  }),
  insertions: Schema.Number.annotate({
    description: 'The number of insertion events for this period.',
  }),
}).annotate({ description: 'Library analytics variable action data broken down by team.' })

export type LibraryAnalyticsVariableActionsByTeam = Schema.Schema.Type<
  typeof LibraryAnalyticsVariableActionsByTeamSchema
>

export const LibraryAnalyticsVariableUsagesByAssetSchema = Schema.Struct({
  variable_key: Schema.String.annotate({ description: 'Unique, stable id of the variable.' }),
  variable_name: Schema.String.annotate({ description: 'The name of the variable.' }),
  variable_type: Schema.String.annotate({ description: 'The type of the variable.' }),
  collection_key: Schema.String.annotate({
    description: 'Unique, stable id of the collection the variable belongs to.',
  }),
  collection_name: Schema.String.annotate({
    description: 'The name of the collection the variable belongs to.',
  }),
  usages: Schema.Number.annotate({
    description: 'The number of usages of the variable within the organization.',
  }),
  teams_using: Schema.Number.annotate({
    description: 'The number of teams using the variable within the organization.',
  }),
  files_using: Schema.Number.annotate({
    description: 'The number of files using the variable within the organization.',
  }),
}).annotate({ description: 'Library analytics variable usage data broken down by component.' })

export type LibraryAnalyticsVariableUsagesByAsset = Schema.Schema.Type<
  typeof LibraryAnalyticsVariableUsagesByAssetSchema
>

export const LibraryAnalyticsVariableUsagesByFileSchema = Schema.Struct({
  file_name: Schema.String.annotate({ description: 'The name of the file using the library.' }),
  team_name: Schema.String.annotate({ description: 'The name of the team the file belongs to.' }),
  workspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the workspace that the file belongs to.' }),
  ),
  usages: Schema.Number.annotate({
    description: 'The number of times variables from this library are used within the file.',
  }),
}).annotate({ description: 'Library analytics variable usage data broken down by file.' })

export type LibraryAnalyticsVariableUsagesByFile = Schema.Schema.Type<
  typeof LibraryAnalyticsVariableUsagesByFileSchema
>

export const ResponsePaginationSchema = Schema.Struct({
  prev_page: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL that calls the previous page of the response.' }),
  ),
  next_page: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL that calls the next page of the response.' }),
  ),
}).annotate({
  description:
    'If pagination is needed due to the length of the response, identifies the next and previous pages.',
})

export type ResponsePagination = Schema.Schema.Type<typeof ResponsePaginationSchema>

export const ResponseCursorSchema = Schema.Struct({
  before: Schema.optionalKey(Schema.Number),
  after: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'Pagination cursor' })

export type ResponseCursor = Schema.Schema.Type<typeof ResponseCursorSchema>

export const ErrorResponsePayloadWithErrMessageSchema = Schema.Struct({
  status: Schema.Number.annotate({ description: 'Status code' }),
  err: Schema.String.annotate({ description: 'A string describing the error' }),
}).annotate({ description: 'A response indicating an error occurred.' })

export type ErrorResponsePayloadWithErrMessage = Schema.Schema.Type<
  typeof ErrorResponsePayloadWithErrMessageSchema
>

export const ErrorResponsePayloadWithErrorBooleanSchema = Schema.Struct({
  error: Schema.Literal(true).annotate({
    description: 'For erroneous requests, this value is always `true`.',
  }),
  status: Schema.Number.annotate({ description: 'Status code' }),
  message: Schema.String.annotate({ description: 'A string describing the error' }),
}).annotate({ description: 'A response indicating an error occurred.' })

export type ErrorResponsePayloadWithErrorBoolean = Schema.Schema.Type<
  typeof ErrorResponsePayloadWithErrorBooleanSchema
>

export const RoleSchema = Schema.Literals(['owner', 'editor', 'viewer']).annotate({
  description: 'The role of the user making the API request in relation to the resource.',
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const CreateTeamRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the team.' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'A description of the team.' }),
    ),
    sharing_audience_control: Schema.Literals([
      'org_view',
      'org_edit',
      'invite_only',
      'workspace_view',
      'workspace_edit',
    ]).annotate({
      description:
        'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
    }),
    org_discoverability: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['hidden', 'discoverable'])).annotate({
        description:
          'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
      }),
    ),
    workspace_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The workspace in which to create the team. Required for workspace audiences.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'description',
          'sharing_audience_control',
          'org_discoverability',
          'workspace_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Properties for the team to create.' })

export type CreateTeamRequest = Schema.Schema.Type<typeof CreateTeamRequestSchema>

export const InviteTeamMembersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    emails: Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(99))
      .annotate({ description: 'The email addresses to invite.' }),
    role: Schema.Literals(['viewer', 'editor', 'admin']).annotate({
      description: 'The role to grant each invited member. Existing roles are never downgraded.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['emails', 'role'].includes(key)),
    ),
  )
  .annotate({ description: 'Members to invite to a team and the role to assign them.' })

export type InviteTeamMembersRequest = Schema.Schema.Type<typeof InviteTeamMembersRequestSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the team.' }),
  name: Schema.String.annotate({ description: 'The name of the team.' }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'A description of the team.' }),
  sharing_audience_control: Schema.Literals([
    'org_view',
    'org_edit',
    'invite_only',
    'workspace_view',
    'workspace_edit',
  ]).annotate({ description: 'The audience that can discover and join the team.' }),
  org_discoverability: Schema.NullOr(Schema.Literals(['hidden', 'discoverable'])).annotate({
    description: 'Whether organization members can discover an invite-only team.',
  }),
  workspace_id: Schema.NullOr(Schema.String).annotate({
    description: 'The workspace containing the team.',
  }),
  owner_user_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID of the user who owns the team.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time at which the team was created.' }),
}).annotate({ description: 'A Figma team.' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const PersonalAccessTokenSecurityScheme = {
  type: 'apiKey',
  name: 'X-Figma-Token',
  in: 'header',
}
export const PlanAccessTokenSecurityScheme = { type: 'apiKey', name: 'X-Figma-Token', in: 'header' }
export const OAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.figma.com/oauth',
      tokenUrl: 'https://api.figma.com/v1/oauth/token',
      refreshUrl: 'https://api.figma.com/v1/oauth/refresh',
      scopes: {
        'current_user:read': 'Read your name, email, and profile image.',
        'file_comments:read': 'Read the comments for files.',
        'file_comments:write': 'Post and delete comments and comment reactions in files.',
        'file_content:read': 'Read the contents of files, such as nodes and the editor type.',
        'file_duplicate:write':
          'Duplicate files into folders. Available only to private OAuth apps in an Enterprise plan.',
        'file_dev_resources:read': 'Read dev resources in files.',
        'file_dev_resources:write': 'Write to dev resources in files.',
        'file_metadata:read': 'Read metadata of files.',
        'file_variables:read':
          'Read variables in Figma file. Note: this is only available to members in Enterprise organizations.',
        'file_variables:write':
          'Write to variables in Figma file. Note: this is only available to members in Enterprise organizations.',
        'file_versions:read': 'Read the version history for files you can access.',
        'files:read':
          'Deprecated. Read files, projects, users, versions, comments, components & styles, and webhooks.',
        'library_analytics:read': 'Read library analytics data.',
        'library_assets:read': 'Read data of individual published components and styles.',
        'library_content:read': 'Read published components and styles of files.',
        'project_metadata:read': 'Read metadata of projects.',
        'projects:read': 'List projects and files in projects.',
        'folder_metadata:read': 'Read metadata of folders.',
        'folders:read': 'List folders and files in folders.',
        'folders:write':
          'Create folders. Available only to private OAuth apps in an Enterprise plan.',
        'team_library_content:read': 'Read published components and styles of teams.',
        'team_members:write':
          'Invite members to teams. Available only to private OAuth apps in an Enterprise plan.',
        'teams:read':
          'Read team metadata. Available to private OAuth apps in Professional, Organization, and Enterprise plans, and to plan access tokens in Organization and Enterprise plans.',
        'teams:write': 'Create teams. Available only to private OAuth apps in an Enterprise plan.',
        'webhooks:read': 'Read metadata of webhooks.',
        'webhooks:write': 'Create and manage webhooks.',
      },
    },
  },
}
export const OrgOAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.figma.com/oauth',
      tokenUrl: 'https://api.figma.com/v1/oauth/token',
      refreshUrl: 'https://api.figma.com/v1/oauth/refresh',
      scopes: { 'org:activity_log_read': 'Read activity logs in the organization.' },
    },
  },
}

export const GetFileResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the file as it appears in the editor.',
        }),
        role: RoleSchema.annotate({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: Schema.Literals(['figma', 'figjam']).annotate({
          description: 'The type of editor associated with this file.',
        }),
        thumbnailUrl: Schema.optionalKey(
          Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
        ),
        version: Schema.String.annotate({
          description:
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        }),
        document: DocumentNodeSchema,
        components: Schema.Record(Schema.String, ComponentSchema).annotate({
          description: 'A mapping from component IDs to component metadata.',
        }),
        componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
          description: 'A mapping from component set IDs to component set metadata.',
        }),
        schemaVersion: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
          description: 'The version of the file schema that this file uses.',
        }),
        styles: Schema.Record(Schema.String, StyleSchema).annotate({
          description: 'A mapping from style IDs to style metadata.',
        }),
        linkAccess: Schema.optionalKey(
          Schema.String.annotate({ description: 'The share permission level of the file link.' }),
        ),
        mainFileKey: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The key of the main file for this file. If present, this file is a component or component set.',
          }),
        ),
        branches: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The key of the branch.' }),
              name: Schema.String.annotate({ description: 'The name of the branch.' }),
              thumbnail_url: Schema.String.annotate({
                description: 'A URL to a thumbnail image of the branch.',
              }),
              last_modified: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The UTC ISO 8601 time at which the branch was last modified.',
              }),
            }),
          ).annotate({ description: 'A list of branches for this file.' }),
        ),
      }),
    },
  },
}
export const GetFileNodesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the file as it appears in the editor.',
        }),
        role: RoleSchema.annotate({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: Schema.Literals(['figma', 'figjam']).annotate({
          description: 'The type of editor associated with this file.',
        }),
        thumbnailUrl: Schema.String.annotate({
          description: 'A URL to a thumbnail image of the file.',
        }),
        version: Schema.String.annotate({
          description:
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        }),
        nodes: Schema.Record(
          Schema.String,
          Schema.Struct({
            document: NodeSchema,
            components: Schema.Record(Schema.String, ComponentSchema).annotate({
              description: 'A mapping from component IDs to component metadata.',
            }),
            componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
              description: 'A mapping from component set IDs to component set metadata.',
            }),
            schemaVersion: Schema.Number.pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ).annotate({ description: 'The version of the file schema that this file uses.' }),
            styles: Schema.Record(Schema.String, StyleSchema).annotate({
              description: 'A mapping from style IDs to style metadata.',
            }),
          }),
        ).annotate({ description: 'A mapping from node IDs to node metadata.' }),
      }),
    },
  },
}
export const GetImagesResponseResponse = {
  description: 'Response from the GET /v1/images/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        err: Schema.Null.annotate({
          description: 'For successful requests, this value is always `null`.',
        }),
        images: Schema.Record(
          Schema.String,
          Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: 'A URL to the requested image.' }),
        ).annotate({ description: 'A map from node IDs to URLs of the rendered images.' }),
      }),
    },
  },
}
export const GetImageFillsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        status: Schema.Literal(200).annotate({ description: 'Status code' }),
        meta: Schema.Struct({
          images: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A URL to the requested image fill.',
            }),
          ).annotate({ description: 'A map of image references to URLs of the image fills.' }),
        }),
      }),
    },
  },
}
export const GetFileMetaResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        file: Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the file.' }),
          folder_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the project containing the file.' }),
          ),
          last_touched_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The UTC ISO 8601 time at which the file content was last modified.',
          }),
          creator: UserSchema.annotate({ description: 'The user who created the file.' }),
          last_touched_by: Schema.optionalKey(
            UserSchema.annotate({ description: 'The user who last modified the file contents.' }),
          ),
          thumbnail_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
          ),
          editorType: Schema.Literals([
            'figma',
            'figjam',
            'slides',
            'buzz',
            'sites',
            'make',
          ]).annotate({ description: 'The type of editor associated with this file.' }),
          role: Schema.optionalKey(
            RoleSchema.annotate({
              description: 'The role of the user making the API request in relation to the file.',
            }),
          ),
          link_access: Schema.optionalKey(
            LinkAccessSchema.annotate({
              description: 'Access policy for users who have the link to the file.',
            }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the file.' })),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
            }),
          ),
        }).annotate({ description: 'The file metadata.' }),
      }),
    },
  },
}
export const PostFileDuplicateResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        file_key: Schema.String.annotate({
          description: 'The key of the newly created standalone file.',
        }),
        name: Schema.String.annotate({ description: 'The name of the duplicated file.' }),
        folder_id: Schema.String.annotate({
          description: 'The ID of the folder containing the duplicated file.',
        }),
        editor_type: Schema.Literals(['figma', 'figjam', 'slides', 'buzz', 'make']).annotate({
          description: 'The type of editor associated with the duplicated file.',
        }),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC ISO 8601 time at which the duplicated file was created.',
        }),
      }),
    },
  },
}
export const PostFileDuplicateErrorResponseResponse = {
  description: 'The request failed. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: Schema.Union([
        ErrorResponsePayloadWithErrMessageSchema,
        ErrorResponsePayloadWithErrorBooleanSchema,
      ]),
    },
  },
}
export const GetTeamProjectsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/projects endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({ description: "The team's name." }),
        projects: Schema.Array(ProjectSchema).annotate({ description: 'An array of projects.' }),
      }),
    },
  },
}
export const GetProjectMetaResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        id: Schema.String.annotate({ description: 'The unique identifier of the project.' }),
        name: Schema.String.annotate({ description: 'The name of the project.' }),
        thumbnail_url: Schema.NullOr(Schema.String).annotate({
          description:
            'A URL to a thumbnail image of the project. May be null if the project has no files.',
        }),
        file_count: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of files in the project.',
        }),
        updated_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the project was last updated.' }),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the project was created.' }),
      }),
    },
  },
}
export const GetProjectFilesResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({ description: "The project's name." }),
        files: Schema.Array(
          Schema.Struct({
            key: Schema.String.annotate({ description: "The file's key." }),
            name: Schema.String.annotate({ description: "The file's name." }),
            thumbnail_url: Schema.optionalKey(
              Schema.String.annotate({ description: "The file's thumbnail URL." }),
            ),
            last_modified: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The UTC ISO 8601 time at which the file was last modified.',
            }),
          }),
        ).annotate({ description: 'An array of files.' }),
      }),
    },
  },
}
export const CreateFolderResponseResponse = {
  description: 'Response containing the created Folder resource.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = FolderSchema
        const M1 = Schema.Struct({
          sharing_audience_control: Schema.Literals([
            'plan_view',
            'plan_edit',
            'invite_only',
            'workspace_view',
            'workspace_edit',
          ]).annotate({ description: 'The audience that can access the folder.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The time at which the folder was created.' }),
        })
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
      })(),
    },
  },
}
export const GetTeamFoldersResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({ description: "The team's name." }),
        folders: Schema.Array(FolderSchema).annotate({
          description:
            "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
        }),
      }),
    },
  },
}
export const GetFolderFoldersResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({ description: "The parent folder's name." }),
        folders: Schema.Array(FolderSchema).annotate({
          description:
            "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
        }),
      }),
    },
  },
}
export const GetFolderMetaResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        id: Schema.String.annotate({ description: 'The ID of the folder.' }),
        name: Schema.String.annotate({ description: 'The name of the folder.' }),
        thumbnail_url: Schema.NullOr(Schema.String).annotate({
          description: 'A URL to a thumbnail image of the folder. Null if the folder has no files.',
        }),
        file_count: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of files in the folder.',
        }),
        updated_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the folder was last updated.' }),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
      }),
    },
  },
}
export const GetFolderFilesResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.String.annotate({ description: "The folder's name." }),
        files: Schema.Array(
          Schema.Struct({
            key: Schema.String.annotate({ description: "The file's key." }),
            name: Schema.String.annotate({ description: "The file's name." }),
            thumbnail_url: Schema.optionalKey(
              Schema.String.annotate({ description: "The file's thumbnail URL." }),
            ),
            last_modified: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The UTC ISO 8601 time at which the file was last modified.',
            }),
            branches: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.String.annotate({ description: "The branch's file key." }),
                  name: Schema.String.annotate({ description: "The branch's name." }),
                  thumbnail_url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The branch's thumbnail URL." }),
                  ),
                  last_modified: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The UTC ISO 8601 time at which the branch was last modified.',
                  }),
                }),
              ).annotate({
                description:
                  "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
              }),
            ),
          }),
        ).annotate({ description: 'An array of the files directly in the folder.' }),
      }),
    },
  },
}
export const GetFileVersionsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        versions: Schema.Array(VersionSchema).annotate({ description: 'An array of versions.' }),
        pagination: ResponsePaginationSchema,
      }),
    },
  },
}
export const GetCommentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        comments: Schema.Array(CommentSchema).annotate({ description: 'An array of comments.' }),
      }),
    },
  },
}
export const PostCommentResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/comments endpoint.',
  content: { 'application/json': { schema: CommentSchema } },
}
export const DeleteCommentResponseResponse = {
  description: 'Response from the DELETE /v1/files/{file_key}/comments/{comment_id} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
      }),
    },
  },
}
export const GetCommentReactionsResponseResponse = {
  description:
    'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        reactions: Schema.Array(ReactionSchema).annotate({ description: 'An array of reactions.' }),
        pagination: ResponsePaginationSchema,
      }),
    },
  },
}
export const PostCommentReactionResponseResponse = {
  description:
    'Response from the POST /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
      }),
    },
  },
}
export const DeleteCommentReactionResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
      }),
    },
  },
}
export const GetMeResponseResponse = {
  description: 'Response from the GET /v1/me endpoint.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = UserSchema
        const M1 = Schema.Struct({
          email: Schema.String.annotate({
            description:
              "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
          }),
        })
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
      })(),
    },
  },
}
export const GetTeamComponentsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          components: Schema.Array(PublishedComponentSchema),
          cursor: Schema.optionalKey(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileComponentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({ components: Schema.Array(PublishedComponentSchema) }),
      }),
    },
  },
}
export const GetComponentResponseResponse = {
  description: 'Response from the GET /v1/components/{key} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: PublishedComponentSchema,
      }),
    },
  },
}
export const GetTeamComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          component_sets: Schema.Array(PublishedComponentSetSchema),
          cursor: Schema.optionalKey(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({ component_sets: Schema.Array(PublishedComponentSetSchema) }),
      }),
    },
  },
}
export const GetComponentSetResponseResponse = {
  description: 'Response from the GET /v1/component_sets/{key} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: PublishedComponentSetSchema,
      }),
    },
  },
}
export const GetTeamStylesResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          styles: Schema.Array(PublishedStyleSchema),
          cursor: Schema.optionalKey(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileStylesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({ styles: Schema.Array(PublishedStyleSchema) }),
      }),
    },
  },
}
export const GetStyleResponseResponse = {
  description: 'Response from the GET /v1/styles/{key} endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: PublishedStyleSchema,
      }),
    },
  },
}
export const PostWebhookResponseResponse = {
  description: 'Response from the POST /v2/webhooks endpoint.',
  content: { 'application/json': { schema: WebhookV2Schema } },
}
export const GetWebhookResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: WebhookV2Schema } },
}
export const GetWebhooksResponseResponse = {
  description: 'Response from the GET /v2/webhooks endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        webhooks: Schema.Array(WebhookV2Schema).annotate({ description: 'An array of webhooks.' }),
        pagination: Schema.optionalKey(ResponsePaginationSchema),
      }),
    },
  },
}
export const PutWebhookResponseResponse = {
  description: 'Response from the PUT /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: WebhookV2Schema } },
}
export const DeleteWebhookResponseResponse = {
  description: 'Response from the DELETE /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: WebhookV2Schema } },
}
export const GetTeamWebhooksResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/webhooks endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        webhooks: Schema.Array(WebhookV2Schema).annotate({ description: 'An array of webhooks.' }),
      }),
    },
  },
}
export const GetWebhookRequestsResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        requests: Schema.Array(WebhookV2RequestSchema).annotate({
          description: 'An array of webhook requests.',
        }),
      }),
    },
  },
}
export const GetActivityLogsResponseResponse = {
  description: 'Response from the GET /v1/activity_logs endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal(200).annotate({ description: 'The response status code.' }),
        ),
        error: Schema.optionalKey(
          Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
        ),
        meta: Schema.optionalKey(
          Schema.Struct({
            activity_logs: Schema.optionalKey(
              Schema.Array(ActivityLogSchema).annotate({
                description:
                  'An array of activity logs sorted by timestamp in ascending order by default.',
              }),
            ),
            cursor: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Encodes the last event (the most recent event)',
              }),
            ),
            next_page: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether there is a next page of events' }),
            ),
          }),
        ),
      }),
    },
  },
}
export const PostDeveloperLogsResponseResponse = {
  description: 'Response from the POST /v1/developer_logs endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          items: Schema.Array(DeveloperLogSchema).annotate({
            description:
              'An array of developer log entries sorted by timestamp in descending order.',
          }),
          cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
            }),
          ),
          has_more: Schema.Boolean.annotate({
            description: 'Whether there are more results available after this page.',
          }),
        }),
      }),
    },
  },
}
export const GetAiUsageDailyResponseResponse = {
  description: 'Response from the GET /v1/ai_usage/daily endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Array(AiUsageDailyRowSchema).annotate({
          description:
            'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
        }),
        next_cursor: Schema.String.annotate({
          description:
            'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
        }),
        has_next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of results to fetch.',
        }),
      }),
    },
  },
}
export const GetPaymentsResponseResponse = {
  description: 'Response from the GET /v1/payments endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: PaymentInformationSchema,
      }),
    },
  },
}
export const GetLocalVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          variables: Schema.Record(Schema.String, LocalVariableSchema).annotate({
            description: 'A map of variable ids to variables',
          }),
          variableCollections: Schema.Record(Schema.String, LocalVariableCollectionSchema).annotate(
            { description: 'A map of variable collection ids to variable collections' },
          ),
        }),
      }),
    },
  },
}
export const GetPublishedVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/published endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          variables: Schema.Record(Schema.String, PublishedVariableSchema).annotate({
            description: 'A map of variable ids to variables',
          }),
          variableCollections: Schema.Record(
            Schema.String,
            PublishedVariableCollectionSchema,
          ).annotate({ description: 'A map of variable collection ids to variable collections' }),
        }),
      }),
    },
  },
}
export const PostVariablesResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/variables endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
        error: Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
        meta: Schema.Struct({
          tempIdToRealId: Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'A map of temporary ids in the request to the real ids of the newly created objects',
          }),
        }),
      }),
    },
  },
}
export const GetDevResourcesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        dev_resources: Schema.Array(DevResourceSchema).annotate({
          description: 'An array of dev resources.',
        }),
      }),
    },
  },
}
export const PostDevResourcesResponseResponse = {
  description: 'Response from the POST /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        links_created: Schema.Array(DevResourceSchema).annotate({
          description: 'An array of links created.',
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              file_key: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The file key.' }),
              ),
              node_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The node id.' }),
              ),
              error: Schema.String.annotate({ description: 'The error message.' }),
            }),
          ).annotate({ description: 'An array of errors.' }),
        ),
      }),
    },
  },
}
export const PutDevResourcesResponseResponse = {
  description: 'Response from the PUT /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          links_updated: Schema.optionalKey(
            Schema.Array(DevResourceSchema).annotate({ description: 'An array of links updated.' }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The id of the dev resource.' }),
                ),
                error: Schema.String.annotate({ description: 'The error message.' }),
              }),
            ).annotate({ description: 'An array of errors.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
      ),
    },
  },
}
export const DeleteDevResourceResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/dev_resources/{dev_resource_id} endpoint.',
}
export const GetLibraryAnalyticsComponentActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/component/actions.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsComponentActionsByAssetSchema),
          Schema.Array(LibraryAnalyticsComponentActionsByTeamSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsComponentUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsComponentUsagesByAssetSchema),
          Schema.Array(LibraryAnalyticsComponentUsagesByFileSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsStyleActionsByAssetSchema),
          Schema.Array(LibraryAnalyticsStyleActionsByTeamSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsStyleUsagesByAssetSchema),
          Schema.Array(LibraryAnalyticsStyleUsagesByFileSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsVariableActionsByAssetSchema),
          Schema.Array(LibraryAnalyticsVariableActionsByTeamSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        rows: Schema.Union([
          Schema.Array(LibraryAnalyticsVariableUsagesByAssetSchema),
          Schema.Array(LibraryAnalyticsVariableUsagesByFileSchema),
        ]).annotate({ description: 'An array of analytics data.' }),
        next_page: Schema.Boolean.annotate({
          description: 'Whether there is a next page of data that can be fetched.',
        }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          }),
        ),
      }),
    },
  },
}
export const GetOEmbedResponseResponse = {
  description: 'Response from the GET /v1/oembed endpoint.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        version: Schema.String.annotate({
          description: 'The oEmbed specification version. Always "1.0".',
        }),
        type: Schema.String.annotate({ description: 'The oEmbed response type. Always "rich".' }),
        title: Schema.String.annotate({
          description: 'The title of the Figma file or published Make site.',
        }),
        key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The key of the Figma file. Not present for published Makes',
          }),
        ),
        url: Schema.String.annotate({ description: 'The canonical URL of the resource.' }),
        provider_name: Schema.String.annotate({
          description: 'The name of the content provider. Always "Figma" or "Make".',
        }),
        provider_url: Schema.String.annotate({
          description:
            'The URL of the content provider\'s website. Always "https://www.figma.com".',
        }),
        cache_age: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
        }),
        width: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Width of the embed in pixels.',
        }),
        height: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Height of the embed in pixels.',
        }),
        html: Schema.String.annotate({
          description:
            'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
        }),
        is_published_site: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Only present and "true" when the resource is a published Make.',
          }),
        ),
        folder_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The name of the folder containing the file, if the file resides in a folder.',
          }),
        ),
        thumbnail_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL of a thumbnail image for the file.' }),
        ),
        thumbnail_width: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Width of the thumbnail image in pixels.',
          }),
        ),
        thumbnail_height: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Height of the thumbnail image in pixels.',
          }),
        ),
      }),
    },
  },
}
export const BadRequestErrorResponseWithErrMessageResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(400).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const BadRequestErrorResponseWithErrorBooleanResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(400).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const UnauthorizedErrorResponseWithErrorBooleanResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(401).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const UnauthorizedErrorResponseWithErrMessageResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(401).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const ForbiddenErrorResponseWithErrMessageResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(403).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const ForbiddenErrorResponseWithErrorBooleanResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(403).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const NotFoundErrorResponseWithErrMessageResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(404).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const NotFoundErrorResponseWithErrorBooleanResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(404).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrMessageResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(429).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrorBooleanResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(429).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const NotImplementedErrorResponseWithErrMessageResponse = {
  description: 'The server does not support the functionality required to fulfill the request.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(501).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const InternalServerErrorResponseWithErrMessageResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrMessageSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(500).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const InternalServerErrorResponseWithErrorBooleanResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ErrorResponsePayloadWithErrorBooleanSchema
        const M1 = Schema.Struct({
          status: Schema.Literal(500).annotate({ description: 'Status code' }),
        })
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
      })(),
    },
  },
}
export const TeamResponseResponse = {
  description: 'Response containing a Team resource.',
  content: { 'application/json': { schema: TeamSchema } },
}
export const InviteTeamMembersResponseResponse = {
  description:
    'Response from the POST /v1/teams/{team_id}/invites endpoint. Per-address failures return HTTP 200. Always inspect `errors`; `invites` may be empty.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        invites: Schema.Array(
          Schema.Struct({
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'The normalized email address that was invited.' }),
            role: Schema.Literals(['viewer', 'editor', 'admin']).annotate({
              description:
                'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
            }),
          }),
        ).annotate({
          description:
            'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
        }),
        errors: Schema.Array(
          Schema.Struct({
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'The normalized email address that could not be invited.' }),
            error: Schema.String.annotate({
              description: 'A human-readable explanation of the failure.',
            }),
          }),
        ).annotate({
          description:
            'The email addresses that could not be invited. The other addresses in the request are still processed.',
        }),
      }),
      example: {
        invites: [{ email: 'alex@example.com', role: 'editor' }],
        errors: [{ email: 'sam@example.com', error: 'Unable to invite this email address.' }],
      },
    },
  },
}
export const PostTeamInvitesErrorResponseResponse = {
  description:
    'Error response from the POST /v1/teams/{team_id}/invites endpoint. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: Schema.Union([
        ErrorResponsePayloadWithErrMessageSchema,
        ErrorResponsePayloadWithErrorBooleanSchema,
      ]),
    },
  },
}

export const getV1FilesFileKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(Schema.String),
      depth: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      geometry: Schema.optionalKey(Schema.String),
      plugin_data: Schema.optionalKey(Schema.String),
      branch_data: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the file as it appears in the editor.',
      }),
      role: RoleSchema.annotate({
        description: 'The role of the user making the API request in relation to the file.',
      }),
      lastModified: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
      editorType: Schema.Literals(['figma', 'figjam']).annotate({
        description: 'The type of editor associated with this file.',
      }),
      thumbnailUrl: Schema.optionalKey(
        Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
      ),
      version: Schema.String.annotate({
        description:
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      }),
      document: DocumentNodeSchema,
      components: Schema.Record(Schema.String, ComponentSchema).annotate({
        description: 'A mapping from component IDs to component metadata.',
      }),
      componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
        description: 'A mapping from component set IDs to component set metadata.',
      }),
      schemaVersion: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
        description: 'The version of the file schema that this file uses.',
      }),
      styles: Schema.Record(Schema.String, StyleSchema).annotate({
        description: 'A mapping from style IDs to style metadata.',
      }),
      linkAccess: Schema.optionalKey(
        Schema.String.annotate({ description: 'The share permission level of the file link.' }),
      ),
      mainFileKey: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The key of the main file for this file. If present, this file is a component or component set.',
        }),
      ),
      branches: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.String.annotate({ description: 'The key of the branch.' }),
            name: Schema.String.annotate({ description: 'The name of the branch.' }),
            thumbnail_url: Schema.String.annotate({
              description: 'A URL to a thumbnail image of the branch.',
            }),
            last_modified: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The UTC ISO 8601 time at which the branch was last modified.',
            }),
          }),
        ).annotate({ description: 'A list of branches for this file.' }),
      ),
    }),
  ),
})

export const getV1FilesFileKeyNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String,
      version: Schema.optionalKey(Schema.String),
      depth: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      geometry: Schema.optionalKey(Schema.String),
      plugin_data: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the file as it appears in the editor.',
      }),
      role: RoleSchema.annotate({
        description: 'The role of the user making the API request in relation to the file.',
      }),
      lastModified: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
      editorType: Schema.Literals(['figma', 'figjam']).annotate({
        description: 'The type of editor associated with this file.',
      }),
      thumbnailUrl: Schema.String.annotate({
        description: 'A URL to a thumbnail image of the file.',
      }),
      version: Schema.String.annotate({
        description:
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      }),
      nodes: Schema.Record(
        Schema.String,
        Schema.Struct({
          document: NodeSchema,
          components: Schema.Record(Schema.String, ComponentSchema).annotate({
            description: 'A mapping from component IDs to component metadata.',
          }),
          componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
            description: 'A mapping from component set IDs to component set metadata.',
          }),
          schemaVersion: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate(
            { description: 'The version of the file schema that this file uses.' },
          ),
          styles: Schema.Record(Schema.String, StyleSchema).annotate({
            description: 'A mapping from style IDs to style metadata.',
          }),
        }),
      ).annotate({ description: 'A mapping from node IDs to node metadata.' }),
    }),
  ),
})

export const getV1ImagesFileKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String,
      version: Schema.optionalKey(Schema.String),
      scale: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(4)),
      ),
      format: Schema.Literals(['jpg', 'png', 'svg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('png')),
      ),
      svg_outline_text: Schema.String.check(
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
      svg_include_id: Schema.String.check(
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
      svg_include_node_id: Schema.String.check(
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
      svg_simplify_stroke: Schema.String.check(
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
      contents_only: Schema.String.check(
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
      use_absolute_bounds: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      err: Schema.Null.annotate({
        description: 'For successful requests, this value is always `null`.',
      }),
      images: Schema.Record(
        Schema.String,
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'A URL to the requested image.' }),
      ).annotate({ description: 'A map from node IDs to URLs of the rendered images.' }),
    }),
  ),
})

export const getV1FilesFileKeyImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      status: Schema.Literal(200).annotate({ description: 'Status code' }),
      meta: Schema.Struct({
        images: Schema.Record(
          Schema.String,
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'A URL to the requested image fill.',
          }),
        ).annotate({ description: 'A map of image references to URLs of the image fills.' }),
      }),
    }),
  ),
})

export const getV1FilesFileKeyMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Struct({
        name: Schema.String.annotate({ description: 'The name of the file.' }),
        folder_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the project containing the file.' }),
        ),
        last_touched_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC ISO 8601 time at which the file content was last modified.',
        }),
        creator: UserSchema.annotate({ description: 'The user who created the file.' }),
        last_touched_by: Schema.optionalKey(
          UserSchema.annotate({ description: 'The user who last modified the file contents.' }),
        ),
        thumbnail_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
        ),
        editorType: Schema.Literals([
          'figma',
          'figjam',
          'slides',
          'buzz',
          'sites',
          'make',
        ]).annotate({ description: 'The type of editor associated with this file.' }),
        role: Schema.optionalKey(
          RoleSchema.annotate({
            description: 'The role of the user making the API request in relation to the file.',
          }),
        ),
        link_access: Schema.optionalKey(
          LinkAccessSchema.annotate({
            description: 'Access policy for users who have the link to the file.',
          }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the file.' })),
        version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
        ),
      }).annotate({ description: 'The file metadata.' }),
    }),
  ),
})

export const postV1FilesFileKeyDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder_id: Schema.String.annotate({
        description: 'The ID of the folder to create the duplicated file in.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_key: Schema.String.annotate({
        description: 'The key of the newly created standalone file.',
      }),
      name: Schema.String.annotate({ description: 'The name of the duplicated file.' }),
      folder_id: Schema.String.annotate({
        description: 'The ID of the folder containing the duplicated file.',
      }),
      editor_type: Schema.Literals(['figma', 'figjam', 'slides', 'buzz', 'make']).annotate({
        description: 'The type of editor associated with the duplicated file.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC ISO 8601 time at which the duplicated file was created.',
      }),
    }),
  ),
})

export const postV1TeamsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTeamRequestSchema),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getV1TeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const postV1TeamsTeamIdInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  json: Schema.toStandardSchemaV1(InviteTeamMembersRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      invites: Schema.Array(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The normalized email address that was invited.' }),
          role: Schema.Literals(['viewer', 'editor', 'admin']).annotate({
            description:
              'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
          }),
        }),
      ).annotate({
        description:
          'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
      }),
      errors: Schema.Array(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The normalized email address that could not be invited.' }),
          error: Schema.String.annotate({
            description: 'A human-readable explanation of the failure.',
          }),
        }),
      ).annotate({
        description:
          'The email addresses that could not be invited. The other addresses in the request are still processed.',
      }),
    }),
  ),
})

export const getV1TeamsTeamIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The team's name." }),
      projects: Schema.Array(ProjectSchema).annotate({ description: 'An array of projects.' }),
    }),
  ),
})

export const getV1ProjectsProjectIdMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The unique identifier of the project.' }),
      name: Schema.String.annotate({ description: 'The name of the project.' }),
      thumbnail_url: Schema.NullOr(Schema.String).annotate({
        description:
          'A URL to a thumbnail image of the project. May be null if the project has no files.',
      }),
      file_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of files in the project.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the project was last updated.' }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the project was created.' }),
    }),
  ),
})

export const getV1ProjectsProjectIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_data: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The project's name." }),
      files: Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({ description: "The file's key." }),
          name: Schema.String.annotate({ description: "The file's name." }),
          thumbnail_url: Schema.optionalKey(
            Schema.String.annotate({ description: "The file's thumbnail URL." }),
          ),
          last_modified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        }),
      ).annotate({ description: 'An array of files.' }),
    }),
  ),
})

export const postV1TeamsTeamIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateFolderRequestSchema),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = FolderSchema
      const M1 = Schema.Struct({
        sharing_audience_control: Schema.Literals([
          'plan_view',
          'plan_edit',
          'invite_only',
          'workspace_view',
          'workspace_edit',
        ]).annotate({ description: 'The audience that can access the folder.' }),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The time at which the folder was created.' }),
      })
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
    })(),
  ),
})

export const getV1FilesFileKeyVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isLessThanOrEqualTo(50)),
      ),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      versions: Schema.Array(VersionSchema).annotate({ description: 'An array of versions.' }),
      pagination: ResponsePaginationSchema,
    }),
  ),
})

export const getV1FilesFileKeyCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_md: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      comments: Schema.Array(CommentSchema).annotate({ description: 'An array of comments.' }),
    }),
  ),
})

export const postV1FilesFileKeyCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The text contents of the comment to post.' }),
      comment_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
        }),
      ),
      client_meta: Schema.optionalKey(
        Schema.Union([
          VectorSchema,
          FrameOffsetSchema,
          RegionSchema,
          FrameOffsetRegionSchema,
        ]).annotate({ description: 'The position where to place the comment.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteV1FilesFileKeyCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
    }),
  ),
})

export const getV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      reactions: Schema.Array(ReactionSchema).annotate({ description: 'An array of reactions.' }),
      pagination: ResponsePaginationSchema,
    }),
  ),
})

export const postV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ emoji: EmojiSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
    }),
  ),
})

export const deleteV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ emoji: EmojiSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
    }),
  ),
})

export const getV1MeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = UserSchema
      const M1 = Schema.Struct({
        email: Schema.String.annotate({
          description:
            "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
        }),
      })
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
    })(),
  ),
})

export const getV1TeamsTeamIdComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        components: Schema.Array(PublishedComponentSchema),
        cursor: Schema.optionalKey(ResponseCursorSchema),
      }),
    }),
  ),
})

export const getV1FilesFileKeyComponentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({ components: Schema.Array(PublishedComponentSchema) }),
    }),
  ),
})

export const getV1ComponentsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: PublishedComponentSchema,
    }),
  ),
})

export const getV1TeamsTeamIdComponentSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        component_sets: Schema.Array(PublishedComponentSetSchema),
        cursor: Schema.optionalKey(ResponseCursorSchema),
      }),
    }),
  ),
})

export const getV1FilesFileKeyComponentSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({ component_sets: Schema.Array(PublishedComponentSetSchema) }),
    }),
  ),
})

export const getV1ComponentSetsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: PublishedComponentSetSchema,
    }),
  ),
})

export const getV1TeamsTeamIdStylesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        styles: Schema.Array(PublishedStyleSchema),
        cursor: Schema.optionalKey(ResponseCursorSchema),
      }),
    }),
  ),
})

export const getV1FilesFileKeyStylesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({ styles: Schema.Array(PublishedStyleSchema) }),
    }),
  ),
})

export const getV1StylesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: PublishedStyleSchema,
    }),
  ),
})

export const getV1ActivityLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      events: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literal(200).annotate({ description: 'The response status code.' }),
      ),
      error: Schema.optionalKey(
        Schema.Literal(false).annotate({
          description: 'For successful requests, this value is always `false`.',
        }),
      ),
      meta: Schema.optionalKey(
        Schema.Struct({
          activity_logs: Schema.optionalKey(
            Schema.Array(ActivityLogSchema).annotate({
              description:
                'An array of activity logs sorted by timestamp in ascending order by default.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Encodes the last event (the most recent event)',
            }),
          ),
          next_page: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether there is a next page of events' }),
          ),
        }),
      ),
    }),
  ),
})

export const postV1DeveloperLogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token_type: Schema.optionalKey(
        Schema.Literals(['plan_access_token', 'developer_token', 'oauth_token']).annotate({
          description: 'Filter by the type of token used for authentication.',
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter by token value(s). Multiple values can be separated by commas.',
        }),
      ),
      token_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by token name prefix(es). Multiple values can be separated by commas.',
        }),
      ),
      user_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by user email prefix(es). Multiple values can be separated by commas.',
        }),
      ),
      ip_address: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by IP address prefix(es). Multiple values can be separated by commas.',
        }),
      ),
      event_source: Schema.optionalKey(
        Schema.Literals(['rest_api', 'mcp_server']).annotate({
          description: 'Filter by event source.',
        }),
      ),
      date_range: Schema.Literals(['last_24h', 'last_7d', 'last_30d'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('last_30d')))
        .annotate({ description: 'Filter by date range.' }),
      limit: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({ description: 'Maximum number of entries to return.' }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A cursor returned from a previous request, used for pagination.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        items: Schema.Array(DeveloperLogSchema).annotate({
          description: 'An array of developer log entries sorted by timestamp in descending order.',
        }),
        cursor: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
          }),
        ),
        has_more: Schema.Boolean.annotate({
          description: 'Whether there are more results available after this page.',
        }),
      }),
    }),
  ),
})

export const getV1AiUsageDailyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String,
      end_date: Schema.String,
      user_email: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Array(AiUsageDailyRowSchema).annotate({
        description:
          'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
      }),
      next_cursor: Schema.String.annotate({
        description:
          'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
      }),
      has_next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of results to fetch.',
      }),
    }),
  ),
})

export const getV1PaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      plugin_payment_token: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      community_file_id: Schema.optionalKey(Schema.String),
      plugin_id: Schema.optionalKey(Schema.String),
      widget_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: PaymentInformationSchema,
    }),
  ),
})

export const getV1FilesFileKeyVariablesLocalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        variables: Schema.Record(Schema.String, LocalVariableSchema).annotate({
          description: 'A map of variable ids to variables',
        }),
        variableCollections: Schema.Record(Schema.String, LocalVariableCollectionSchema).annotate({
          description: 'A map of variable collection ids to variable collections',
        }),
      }),
    }),
  ),
})

export const getV1FilesFileKeyVariablesPublishedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        variables: Schema.Record(Schema.String, PublishedVariableSchema).annotate({
          description: 'A map of variable ids to variables',
        }),
        variableCollections: Schema.Record(
          Schema.String,
          PublishedVariableCollectionSchema,
        ).annotate({ description: 'A map of variable collection ids to variable collections' }),
      }),
    }),
  ),
})

export const postV1FilesFileKeyVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        variableCollections: Schema.optionalKey(
          Schema.Array(VariableCollectionChangeSchema).annotate({
            description: 'For creating, updating, and deleting variable collections.',
          }),
        ),
        variableModes: Schema.optionalKey(
          Schema.Array(VariableModeChangeSchema).annotate({
            description: 'For creating, updating, and deleting modes within variable collections.',
          }),
        ),
        variables: Schema.optionalKey(
          Schema.Array(VariableChangeSchema).annotate({
            description: 'For creating, updating, and deleting variables.',
          }),
        ),
        variableModeValues: Schema.optionalKey(
          Schema.Array(VariableModeValueSchema).annotate({
            description: 'For setting a specific value, given a variable and a mode.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
      error: Schema.Literal(false).annotate({
        description: 'For successful requests, this value is always `false`.',
      }),
      meta: Schema.Struct({
        tempIdToRealId: Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'A map of temporary ids in the request to the real ids of the newly created objects',
        }),
      }),
    }),
  ),
})

export const getV1FilesFileKeyDevResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ node_ids: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dev_resources: Schema.Array(DevResourceSchema).annotate({
        description: 'An array of dev resources.',
      }),
    }),
  ),
})

export const putV1DevResourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dev_resources: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Unique identifier of the dev resource' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the dev resource.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the dev resource.' }),
          ),
        }),
      ).annotate({ description: 'An array of dev resources.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        links_updated: Schema.optionalKey(
          Schema.Array(DevResourceSchema).annotate({ description: 'An array of links updated.' }),
        ),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The id of the dev resource.' }),
              ),
              error: Schema.String.annotate({ description: 'The error message.' }),
            }),
          ).annotate({ description: 'An array of errors.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
    ),
  ),
})

export const postV1DevResourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dev_resources: Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the dev resource.' }),
          url: Schema.String.annotate({ description: 'The URL of the dev resource.' }),
          file_key: Schema.String.annotate({
            description: 'The file key where the dev resource belongs.',
          }),
          node_id: Schema.String.annotate({
            description: 'The target node to attach the dev resource to.',
          }),
        }),
      ).annotate({ description: 'An array of dev resources.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      links_created: Schema.Array(DevResourceSchema).annotate({
        description: 'An array of links created.',
      }),
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            file_key: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'The file key.' }),
            ),
            node_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'The node id.' }),
            ),
            error: Schema.String.annotate({ description: 'The error message.' }),
          }),
        ).annotate({ description: 'An array of errors.' }),
      ),
    }),
  ),
})

export const deleteV1FilesFileKeyDevResourcesDevResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ file_key: Schema.String, dev_resource_id: Schema.String }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyComponentActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['component', 'team']),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsComponentActionsByAssetSchema),
        Schema.Array(LibraryAnalyticsComponentActionsByTeamSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyComponentUsagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['component', 'file']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsComponentUsagesByAssetSchema),
        Schema.Array(LibraryAnalyticsComponentUsagesByFileSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyStyleActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['style', 'team']),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsStyleActionsByAssetSchema),
        Schema.Array(LibraryAnalyticsStyleActionsByTeamSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyStyleUsagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['style', 'file']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsStyleUsagesByAssetSchema),
        Schema.Array(LibraryAnalyticsStyleUsagesByFileSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyVariableActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['variable', 'team']),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsVariableActionsByAssetSchema),
        Schema.Array(LibraryAnalyticsVariableActionsByTeamSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1AnalyticsLibrariesFileKeyVariableUsagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      group_by: Schema.Literals(['variable', 'file']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rows: Schema.Union([
        Schema.Array(LibraryAnalyticsVariableUsagesByAssetSchema),
        Schema.Array(LibraryAnalyticsVariableUsagesByFileSchema),
      ]).annotate({ description: 'An array of analytics data.' }),
      next_page: Schema.Boolean.annotate({
        description: 'Whether there is a next page of data that can be fetched.',
      }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        }),
      ),
    }),
  ),
})

export const getV1OembedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String,
      maxwidth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(800))),
      maxheight: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(450))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.annotate({
        description: 'The oEmbed specification version. Always "1.0".',
      }),
      type: Schema.String.annotate({ description: 'The oEmbed response type. Always "rich".' }),
      title: Schema.String.annotate({
        description: 'The title of the Figma file or published Make site.',
      }),
      key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key of the Figma file. Not present for published Makes',
        }),
      ),
      url: Schema.String.annotate({ description: 'The canonical URL of the resource.' }),
      provider_name: Schema.String.annotate({
        description: 'The name of the content provider. Always "Figma" or "Make".',
      }),
      provider_url: Schema.String.annotate({
        description: 'The URL of the content provider\'s website. Always "https://www.figma.com".',
      }),
      cache_age: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
      }),
      width: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Width of the embed in pixels.',
      }),
      height: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Height of the embed in pixels.',
      }),
      html: Schema.String.annotate({
        description:
          'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
      }),
      is_published_site: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Only present and "true" when the resource is a published Make.',
        }),
      ),
      folder_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the folder containing the file, if the file resides in a folder.',
        }),
      ),
      thumbnail_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of a thumbnail image for the file.' }),
      ),
      thumbnail_width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Width of the thumbnail image in pixels.',
        }),
      ),
      thumbnail_height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Height of the thumbnail image in pixels.',
        }),
      ),
    }),
  ),
})

export const getV2TeamsTeamIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The team's name." }),
      folders: Schema.Array(FolderSchema).annotate({
        description:
          "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
      }),
    }),
  ),
})

export const getV2FoldersFolderIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The parent folder's name." }),
      folders: Schema.Array(FolderSchema).annotate({
        description:
          "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
      }),
    }),
  ),
})

export const getV2FoldersFolderIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_data: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The folder's name." }),
      files: Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({ description: "The file's key." }),
          name: Schema.String.annotate({ description: "The file's name." }),
          thumbnail_url: Schema.optionalKey(
            Schema.String.annotate({ description: "The file's thumbnail URL." }),
          ),
          last_modified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
          branches: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: "The branch's file key." }),
                name: Schema.String.annotate({ description: "The branch's name." }),
                thumbnail_url: Schema.optionalKey(
                  Schema.String.annotate({ description: "The branch's thumbnail URL." }),
                ),
                last_modified: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The UTC ISO 8601 time at which the branch was last modified.',
                }),
              }),
            ).annotate({
              description:
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
            }),
          ),
        }),
      ).annotate({ description: 'An array of the files directly in the folder.' }),
    }),
  ),
})

export const getV2FoldersFolderIdMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the folder.' }),
      name: Schema.String.annotate({ description: 'The name of the folder.' }),
      thumbnail_url: Schema.NullOr(Schema.String).annotate({
        description: 'A URL to a thumbnail image of the folder. Null if the folder has no files.',
      }),
      file_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of files in the folder.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the folder was last updated.' }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
    }),
  ),
})

export const getV2WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      context_id: Schema.optionalKey(Schema.String),
      plan_api_id: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhooks: Schema.Array(WebhookV2Schema).annotate({ description: 'An array of webhooks.' }),
      pagination: Schema.optionalKey(ResponsePaginationSchema),
    }),
  ),
})

export const postV2WebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type: WebhookV2EventSchema,
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
          jsonSchemaDeprecated: true,
        }),
      ),
      context: Schema.String.annotate({
        description: 'Context to create the webhook for. Must be "team", "project", or "file".',
      }),
      context_id: Schema.String.annotate({
        description: 'The id of the context you want to receive updates about.',
      }),
      endpoint: Schema.String.annotate({
        description:
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
      }),
      passcode: Schema.String.annotate({
        description:
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
      }),
      status: Schema.optionalKey(
        WebhookV2StatusSchema.annotate({
          description: 'State of the webhook, including any error state it may be in',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'User provided description or name for the webhook. Max length 150 characters.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        event_type: WebhookV2EventSchema,
        endpoint: Schema.String.annotate({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
        passcode: Schema.String.annotate({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
        status: Schema.optionalKey(
          WebhookV2StatusSchema.annotate({
            description: 'State of the webhook, including any error state it may be in',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'User provided description or name for the webhook. Max length 150 characters.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['team_id'].every((key) => Object.hasOwn(input, key)))),
  ),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const getV2TeamsTeamIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhooks: Schema.Array(WebhookV2Schema).annotate({ description: 'An array of webhooks.' }),
    }),
  ),
})

export const getV2WebhooksWebhookIdRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      requests: Schema.Array(WebhookV2RequestSchema).annotate({
        description: 'An array of webhook requests.',
      }),
    }),
  ),
})
