import { t } from 'elysia'

export const VariableAliasSchema = t.Object(
  {
    type: t.Literal('VARIABLE_ALIAS'),
    id: t.String({
      description:
        'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
    }),
  },
  { description: 'Contains a variable alias' },
)

export const IsLayerTraitSchema = t.Object({
  id: t.String({ description: 'A string uniquely identifying this node within the document.' }),
  name: t.String({ description: 'The name given to the node by the user in the tool.' }),
  type: t.String({ description: 'The type of the node' }),
  visible: t.Optional(
    t.Boolean({ description: 'Whether or not the node is visible on the canvas.', default: true }),
  ),
  locked: t.Optional(
    t.Boolean({ description: 'If true, layer is locked and cannot be edited', default: false }),
  ),
  isFixed: t.Optional(
    t.Boolean({
      description: 'Whether the layer is fixed while the parent is scrolling',
      default: false,
      deprecated: true,
    }),
  ),
  scrollBehavior: t.UnionEnum(['SCROLLS', 'FIXED', 'STICKY_SCROLLS'], {
    description: 'How layer should be treated when the frame is resized',
    default: 'SCROLLS',
  }),
  rotation: t.Optional(
    t.Number({ description: 'The rotation of the node, if not 0.', default: 0 }),
  ),
  componentPropertyReferences: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
    }),
  ),
  pluginData: t.Optional(t.Unknown()),
  sharedPluginData: t.Optional(t.Unknown()),
  boundVariables: t.Optional(
    t.Object(
      {
        size: t.Optional(
          t.Object({ x: t.Optional(VariableAliasSchema), y: t.Optional(VariableAliasSchema) }),
        ),
        individualStrokeWeights: t.Optional(
          t.Object({
            top: t.Optional(VariableAliasSchema),
            bottom: t.Optional(VariableAliasSchema),
            left: t.Optional(VariableAliasSchema),
            right: t.Optional(VariableAliasSchema),
          }),
        ),
        characters: t.Optional(VariableAliasSchema),
        itemSpacing: t.Optional(VariableAliasSchema),
        paddingLeft: t.Optional(VariableAliasSchema),
        paddingRight: t.Optional(VariableAliasSchema),
        paddingTop: t.Optional(VariableAliasSchema),
        paddingBottom: t.Optional(VariableAliasSchema),
        visible: t.Optional(VariableAliasSchema),
        topLeftRadius: t.Optional(VariableAliasSchema),
        topRightRadius: t.Optional(VariableAliasSchema),
        bottomLeftRadius: t.Optional(VariableAliasSchema),
        bottomRightRadius: t.Optional(VariableAliasSchema),
        minWidth: t.Optional(VariableAliasSchema),
        maxWidth: t.Optional(VariableAliasSchema),
        minHeight: t.Optional(VariableAliasSchema),
        maxHeight: t.Optional(VariableAliasSchema),
        counterAxisSpacing: t.Optional(VariableAliasSchema),
        opacity: t.Optional(VariableAliasSchema),
        fontFamily: t.Optional(t.Array(VariableAliasSchema)),
        fontSize: t.Optional(t.Array(VariableAliasSchema)),
        fontStyle: t.Optional(t.Array(VariableAliasSchema)),
        fontWeight: t.Optional(t.Array(VariableAliasSchema)),
        letterSpacing: t.Optional(t.Array(VariableAliasSchema)),
        lineHeight: t.Optional(t.Array(VariableAliasSchema)),
        paragraphSpacing: t.Optional(t.Array(VariableAliasSchema)),
        paragraphIndent: t.Optional(t.Array(VariableAliasSchema)),
        fills: t.Optional(t.Array(VariableAliasSchema)),
        strokes: t.Optional(t.Array(VariableAliasSchema)),
        componentProperties: t.Optional(t.Record(t.String(), VariableAliasSchema)),
        textRangeFills: t.Optional(t.Array(VariableAliasSchema)),
        effects: t.Optional(t.Array(VariableAliasSchema)),
        layoutGrids: t.Optional(t.Array(VariableAliasSchema)),
        rectangleCornerRadii: t.Optional(
          t.Object({
            RECTANGLE_TOP_LEFT_CORNER_RADIUS: t.Optional(VariableAliasSchema),
            RECTANGLE_TOP_RIGHT_CORNER_RADIUS: t.Optional(VariableAliasSchema),
            RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS: t.Optional(VariableAliasSchema),
            RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS: t.Optional(VariableAliasSchema),
          }),
        ),
      },
      {
        description:
          'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
      },
    ),
  ),
  explicitVariableModes: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
    }),
  ),
})

export const BlendModeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
    default: undefined,
  },
)

export const HasBlendModeAndOpacityTraitSchema = t.Object({
  blendMode: BlendModeSchema,
  opacity: t.Optional(
    t.Number({ minimum: 0, maximum: 1, description: 'Opacity of the node', default: 1 }),
  ),
})

export const RectangleSchema = t.Object(
  {
    x: t.Number({ description: 'X coordinate of top left corner of the rectangle.' }),
    y: t.Number({ description: 'Y coordinate of top left corner of the rectangle.' }),
    width: t.Number({ description: 'Width of the rectangle.' }),
    height: t.Number({ description: 'Height of the rectangle.' }),
  },
  { description: 'A rectangle that expresses a bounding box in absolute coordinates.' },
)

export const LayoutConstraintSchema = t.Object(
  {
    vertical: t.UnionEnum(['TOP', 'BOTTOM', 'CENTER', 'TOP_BOTTOM', 'SCALE'], {
      description:
        'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
      default: undefined,
    }),
    horizontal: t.UnionEnum(['LEFT', 'RIGHT', 'CENTER', 'LEFT_RIGHT', 'SCALE'], {
      description:
        'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
      default: undefined,
    }),
  },
  { description: 'Layout constraint relative to containing Frame' },
)

export const TransformSchema = t.Array(t.Array(t.Number(), { minItems: 3, maxItems: 3 }), {
  minItems: 2,
  maxItems: 2,
  description:
    'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
})

export const VectorSchema = t.Object(
  {
    x: t.Number({ description: 'X coordinate of the vector.' }),
    y: t.Number({ description: 'Y coordinate of the vector.' }),
  },
  { description: 'A 2d vector.' },
)

export const HasLayoutTraitSchema = t.Object({
  absoluteBoundingBox: t.Union([RectangleSchema, t.Null()], {
    description: 'Bounding box of the node in absolute space coordinates.',
  }),
  absoluteRenderBounds: t.Union([RectangleSchema, t.Null()], {
    description:
      "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
  }),
  preserveRatio: t.Optional(
    t.Boolean({ description: 'Keep height and width constrained to same ratio.', default: false }),
  ),
  constraints: t.Optional(LayoutConstraintSchema),
  relativeTransform: t.Optional(TransformSchema),
  size: t.Optional(VectorSchema),
  layoutAlign: t.Optional(
    t.UnionEnum(['INHERIT', 'STRETCH', 'MIN', 'CENTER', 'MAX'], {
      description:
        '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
      default: undefined,
    }),
  ),
  layoutGrow: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
      default: 0,
    }),
  ),
  layoutPositioning: t.Optional(
    t.UnionEnum(['AUTO', 'ABSOLUTE'], {
      description:
        "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
      default: 'AUTO',
    }),
  ),
  minWidth: t.Optional(
    t.Number({
      description:
        'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
      default: 0,
    }),
  ),
  maxWidth: t.Optional(
    t.Number({
      description:
        'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
      default: 0,
    }),
  ),
  minHeight: t.Optional(
    t.Number({
      description:
        'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
      default: 0,
    }),
  ),
  maxHeight: t.Optional(
    t.Number({
      description:
        'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
      default: 0,
    }),
  ),
  layoutSizingHorizontal: t.Optional(
    t.UnionEnum(['FIXED', 'HUG', 'FILL'], {
      description:
        'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      default: undefined,
    }),
  ),
  layoutSizingVertical: t.Optional(
    t.UnionEnum(['FIXED', 'HUG', 'FILL'], {
      description:
        'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      default: undefined,
    }),
  ),
  gridRowCount: t.Optional(
    t.Number({
      description:
        'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridColumnCount: t.Optional(
    t.Number({
      description:
        'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridRowGap: t.Optional(
    t.Number({
      description:
        'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      default: 0,
    }),
  ),
  gridColumnGap: t.Optional(
    t.Number({
      description:
        'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      default: 0,
    }),
  ),
  gridColumnsSizing: t.Optional(
    t.String({
      description:
        'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridRowsSizing: t.Optional(
    t.String({
      description:
        'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    }),
  ),
  gridChildHorizontalAlign: t.Optional(
    t.UnionEnum(['AUTO', 'MIN', 'CENTER', 'MAX'], {
      description:
        'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: undefined,
    }),
  ),
  gridChildVerticalAlign: t.Optional(
    t.UnionEnum(['AUTO', 'MIN', 'CENTER', 'MAX'], {
      description:
        'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: undefined,
    }),
  ),
  gridRowSpan: t.Optional(
    t.Number({
      description:
        'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: 1,
    }),
  ),
  gridColumnSpan: t.Optional(
    t.Number({
      description:
        'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: 1,
    }),
  ),
  gridRowAnchorIndex: t.Optional(
    t.Number({
      description:
        'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: 0,
    }),
  ),
  gridColumnAnchorIndex: t.Optional(
    t.Number({
      description:
        'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      default: 0,
    }),
  ),
})

export const RGBASchema = t.Object(
  {
    r: t.Number({ minimum: 0, maximum: 1, description: 'Red channel value, between 0 and 1.' }),
    g: t.Number({ minimum: 0, maximum: 1, description: 'Green channel value, between 0 and 1.' }),
    b: t.Number({ minimum: 0, maximum: 1, description: 'Blue channel value, between 0 and 1.' }),
    a: t.Number({ minimum: 0, maximum: 1, description: 'Alpha channel value, between 0 and 1.' }),
  },
  { description: 'An RGBA color' },
)

export const BasePaintSchema = t.Object({
  visible: t.Optional(t.Boolean({ description: 'Is the paint enabled?', default: true })),
  opacity: t.Optional(
    t.Number({
      minimum: 0,
      maximum: 1,
      description:
        'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
      default: 1,
    }),
  ),
  blendMode: BlendModeSchema,
})

export const SolidPaintSchema = t.Intersect([
  t.Object(
    {
      type: t.Literal('SOLID', {
        description:
          'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
      }),
      color: RGBASchema,
      boundVariables: t.Optional(
        t.Object(
          { color: t.Optional(VariableAliasSchema) },
          { description: 'The variables bound to a particular field on this paint' },
        ),
      ),
    },
    { description: 'A solid color' },
  ),
  BasePaintSchema,
])

export const ColorStopSchema = t.Object(
  {
    position: t.Number({
      description: 'Value between 0 and 1 representing position along gradient axis.',
    }),
    color: RGBASchema,
    boundVariables: t.Optional(
      t.Object(
        { color: t.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular gradient stop' },
      ),
    ),
  },
  {
    description:
      'A single color stop with its position along the gradient axis, color, and bound variables if any',
  },
)

export const GradientPaintSchema = t.Intersect([
  t.Object(
    {
      type: t.UnionEnum(
        ['GRADIENT_LINEAR', 'GRADIENT_RADIAL', 'GRADIENT_ANGULAR', 'GRADIENT_DIAMOND'],
        {
          description:
            "The string literal representing the paint's type. Always check the `type` before reading other properties.",
          default: undefined,
        },
      ),
      gradientHandlePositions: t.Array(VectorSchema, {
        description:
          'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
      }),
      gradientStops: t.Array(ColorStopSchema, {
        description:
          'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
      }),
    },
    { description: 'A gradient' },
  ),
  BasePaintSchema,
])

export const ImageFiltersSchema = t.Object(
  {
    exposure: t.Optional(t.Number({ default: 0 })),
    contrast: t.Optional(t.Number({ default: 0 })),
    saturation: t.Optional(t.Number({ default: 0 })),
    temperature: t.Optional(t.Number({ default: 0 })),
    tint: t.Optional(t.Number({ default: 0 })),
    highlights: t.Optional(t.Number({ default: 0 })),
    shadows: t.Optional(t.Number({ default: 0 })),
  },
  { description: 'Image filters to apply to the node.' },
)

export const ImagePaintSchema = t.Intersect([
  t.Object(
    {
      type: t.Literal('IMAGE', {
        description:
          'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
      }),
      scaleMode: t.UnionEnum(['FILL', 'FIT', 'TILE', 'STRETCH'], {
        description: 'Image scaling mode.',
        default: undefined,
      }),
      imageRef: t.String({
        description:
          'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
      }),
      imageTransform: t.Optional(TransformSchema),
      scalingFactor: t.Optional(
        t.Number({
          description: 'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
        }),
      ),
      filters: t.Optional(ImageFiltersSchema),
      rotation: t.Optional(t.Number({ description: 'Image rotation, in degrees.', default: 0 })),
      gifRef: t.Optional(
        t.String({
          description:
            'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
        }),
      ),
    },
    { description: 'An image' },
  ),
  BasePaintSchema,
])

export const PatternPaintSchema = t.Intersect([
  t.Object(
    {
      type: t.Literal('PATTERN', {
        description:
          'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
      }),
      sourceNodeId: t.String({ description: 'The node id of the source node for the pattern' }),
      tileType: t.UnionEnum(['RECTANGULAR', 'HORIZONTAL_HEXAGONAL', 'VERTICAL_HEXAGONAL'], {
        description: 'The tile type for the pattern',
        default: undefined,
      }),
      scalingFactor: t.Number({ description: 'The scaling factor for the pattern' }),
      spacing: VectorSchema,
      horizontalAlignment: t.UnionEnum(['START', 'CENTER', 'END'], {
        description: 'The horizontal alignment for the pattern',
        default: undefined,
      }),
      verticalAlignment: t.UnionEnum(['START', 'CENTER', 'END'], {
        description: 'The vertical alignment for the pattern',
        default: undefined,
      }),
    },
    { description: 'A pattern' },
  ),
  BasePaintSchema,
])

export const PaintSchema = t.Union([
  SolidPaintSchema,
  GradientPaintSchema,
  ImagePaintSchema,
  PatternPaintSchema,
])

export const MinimalFillsTraitSchema = t.Object({
  fills: t.Array(PaintSchema, { description: 'An array of fill paints applied to the node.' }),
  styles: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
    }),
  ),
})

export const MinimalStrokesTraitSchema = t.Object({
  strokes: t.Optional(
    t.Array(PaintSchema, { description: 'An array of stroke paints applied to the node.' }),
  ),
  strokeWeight: t.Optional(
    t.Number({ description: 'The weight of strokes on the node.', default: 1 }),
  ),
  strokeAlign: t.Optional(
    t.UnionEnum(['INSIDE', 'OUTSIDE', 'CENTER'], {
      description:
        'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
      default: undefined,
    }),
  ),
  strokeJoin: t.Optional(
    t.UnionEnum(['MITER', 'BEVEL', 'ROUND'], {
      description:
        'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
      default: 'MITER',
    }),
  ),
  strokeDashes: t.Optional(
    t.Array(t.Number(), {
      description:
        'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
    }),
  ),
})

export const PaintOverrideSchema = t.Object(
  {
    fills: t.Optional(t.Array(PaintSchema, { description: 'Paints applied to characters.' })),
    inheritFillStyleId: t.Optional(
      t.String({ description: 'ID of style node, if any, that this inherits fill data from.' }),
    ),
  },
  { description: 'Paint metadata to override default paints.' },
)

export const PathSchema = t.Object(
  {
    path: t.String({ description: 'A series of path commands that encodes how to draw the path.' }),
    windingRule: t.UnionEnum(['NONZERO', 'EVENODD'], {
      description:
        'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
      default: undefined,
    }),
    overrideID: t.Optional(
      t.Number({
        description:
          'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
      }),
    ),
  },
  { description: 'Defines a single path' },
)

export const HasGeometryTraitSchema = t.Intersect([
  MinimalFillsTraitSchema,
  MinimalStrokesTraitSchema,
  t.Object({
    fillOverrideTable: t.Optional(
      t.Record(t.String(), t.Union([PaintOverrideSchema, t.Null()]), {
        description:
          'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
      }),
    ),
    fillGeometry: t.Optional(
      t.Array(PathSchema, {
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
      }),
    ),
    strokeGeometry: t.Optional(
      t.Array(PathSchema, {
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
      }),
    ),
    strokeCap: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'A string enum describing the end caps of vector paths.', default: 'NONE' },
      ),
    ),
    strokeMiterAngle: t.Optional(
      t.Number({
        description:
          'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
        default: 28.96,
      }),
    ),
  }),
])

export const ConstraintSchema = t.Object(
  {
    type: t.UnionEnum(['SCALE', 'WIDTH', 'HEIGHT'], {
      description:
        'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
      default: undefined,
    }),
    value: t.Number({ description: 'See type property for effect of this field.' }),
  },
  { description: 'Sizing constraint for exports.' },
)

export const ExportSettingSchema = t.Object(
  {
    suffix: t.String(),
    format: t.UnionEnum(['JPG', 'PNG', 'SVG', 'PDF'], { default: undefined }),
    constraint: ConstraintSchema,
  },
  { description: 'An export setting.' },
)

export const HasExportSettingsTraitSchema = t.Object({
  exportSettings: t.Optional(
    t.Array(ExportSettingSchema, {
      description: 'An array of export settings representing images to export from the node.',
    }),
  ),
})

export const BaseShadowEffectSchema = t.Object(
  {
    color: RGBASchema,
    blendMode: BlendModeSchema,
    offset: VectorSchema,
    radius: t.Number({
      minimum: 0,
      description: 'Radius of the blur effect (applies to shadows as well)',
    }),
    spread: t.Optional(
      t.Number({
        description:
          'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
        default: 0,
      }),
    ),
    visible: t.Boolean({ description: 'Whether this shadow is visible.' }),
    boundVariables: t.Optional(
      t.Object(
        {
          radius: t.Optional(VariableAliasSchema),
          spread: t.Optional(VariableAliasSchema),
          color: t.Optional(VariableAliasSchema),
          offsetX: t.Optional(VariableAliasSchema),
          offsetY: t.Optional(VariableAliasSchema),
        },
        { description: 'The variables bound to a particular field on this shadow effect' },
      ),
    ),
  },
  { description: 'Base properties shared by all shadow effects' },
)

export const DropShadowEffectSchema = t.Intersect([
  t.Object(
    {
      type: t.Literal('DROP_SHADOW', {
        description:
          "A string literal representing the effect's type. Always check the type before reading other properties.",
      }),
      showShadowBehindNode: t.Boolean({
        description: 'Whether to show the shadow behind translucent or transparent pixels',
        default: false,
      }),
    },
    { description: 'A drop shadow effect' },
  ),
  BaseShadowEffectSchema,
])

export const InnerShadowEffectSchema = t.Intersect([
  t.Object(
    {
      type: t.Optional(
        t.Literal('INNER_SHADOW', {
          description:
            "A string literal representing the effect's type. Always check the type before reading other properties.",
        }),
      ),
    },
    { description: 'An inner shadow effect' },
  ),
  BaseShadowEffectSchema,
])

export const BaseBlurEffectSchema = t.Object(
  {
    type: t.UnionEnum(['LAYER_BLUR', 'BACKGROUND_BLUR'], {
      description:
        "A string literal representing the effect's type. Always check the type before reading other properties.",
      default: undefined,
    }),
    visible: t.Boolean({ description: 'Whether this blur is active.' }),
    radius: t.Number({ minimum: 0, description: 'Radius of the blur effect' }),
    boundVariables: t.Optional(
      t.Object(
        { radius: t.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular field on this blur effect' },
      ),
    ),
  },
  { description: 'Base properties shared by all blur effects' },
)

export const NormalBlurEffectSchema = t.Intersect([
  t.Object(
    {
      blurType: t.Optional(
        t.Literal('NORMAL', {
          description:
            "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
        }),
      ),
    },
    { description: 'A normal blur effect' },
  ),
  BaseBlurEffectSchema,
])

export const ProgressiveBlurEffectSchema = t.Intersect([
  t.Object(
    {
      blurType: t.Literal('PROGRESSIVE', {
        description:
          "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
      }),
      startRadius: t.Number({ description: 'The starting radius of the progressive blur' }),
      startOffset: VectorSchema,
      endOffset: VectorSchema,
    },
    { description: 'A progressive blur effect' },
  ),
  BaseBlurEffectSchema,
])

export const BlurEffectSchema = t.Union([NormalBlurEffectSchema, ProgressiveBlurEffectSchema])

export const TextureEffectSchema = t.Object(
  {
    type: t.Literal('TEXTURE', {
      description:
        "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
    }),
    visible: t.Boolean({ description: 'Whether the texture effect is visible.' }),
    noiseSize: t.Number({ description: 'The size of the texture effect' }),
    radius: t.Number({ description: 'The radius of the texture effect' }),
    clipToShape: t.Boolean({ description: 'Whether the texture is clipped to the shape' }),
  },
  { description: 'A texture effect' },
)

export const BaseNoiseEffectSchema = t.Object(
  {
    type: t.Literal('NOISE', {
      description:
        "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
    }),
    color: RGBASchema,
    visible: t.Boolean({ description: 'Whether the noise effect is visible.' }),
    blendMode: BlendModeSchema,
    noiseSize: t.Number({ description: 'The size of the noise effect' }),
    density: t.Number({ description: 'The density of the noise effect' }),
  },
  { description: 'A noise effect' },
)

export const MonotoneNoiseEffectSchema = t.Intersect([
  t.Object(
    {
      noiseType: t.Literal('MONOTONE', {
        description: "The string literal 'MONOTONE' representing the noise type.",
      }),
    },
    { description: 'A monotone noise effect' },
  ),
  BaseNoiseEffectSchema,
])

export const MultitoneNoiseEffectSchema = t.Intersect([
  t.Object(
    {
      noiseType: t.Literal('MULTITONE', {
        description: "The string literal 'MULTITONE' representing the noise type.",
      }),
      opacity: t.Number({ description: 'The opacity of the noise effect' }),
    },
    { description: 'A multitone noise effect' },
  ),
  BaseNoiseEffectSchema,
])

export const DuotoneNoiseEffectSchema = t.Intersect([
  t.Object(
    {
      noiseType: t.Literal('DUOTONE', {
        description: "The string literal 'DUOTONE' representing the noise type.",
      }),
      secondaryColor: RGBASchema,
    },
    { description: 'A duotone noise effect' },
  ),
  BaseNoiseEffectSchema,
])

export const NoiseEffectSchema = t.Union([
  MonotoneNoiseEffectSchema,
  MultitoneNoiseEffectSchema,
  DuotoneNoiseEffectSchema,
])

export const EffectSchema = t.Union([
  DropShadowEffectSchema,
  InnerShadowEffectSchema,
  BlurEffectSchema,
  TextureEffectSchema,
  NoiseEffectSchema,
])

export const HasEffectsTraitSchema = t.Object({
  effects: t.Array(EffectSchema, {
    description: 'An array of effects attached to this node (see effects section for more details)',
  }),
})

export const HasMaskTraitSchema = t.Object({
  isMask: t.Optional(
    t.Boolean({ description: 'Does this node mask sibling nodes in front of it?', default: false }),
  ),
  maskType: t.Optional(
    t.UnionEnum(['ALPHA', 'VECTOR', 'LUMINANCE'], {
      description:
        "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
      default: undefined,
    }),
  ),
  isMaskOutline: t.Optional(
    t.Boolean({
      description: 'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
      default: false,
      deprecated: true,
    }),
  ),
})

export const EasingTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
    default: undefined,
  },
)

export const AfterTimeoutTriggerSchema = t.Object({
  type: t.Literal('AFTER_TIMEOUT'),
  timeout: t.Number(),
})

export const OnKeyDownTriggerSchema = t.Object({
  type: t.Literal('ON_KEY_DOWN'),
  device: t.UnionEnum(['KEYBOARD', 'XBOX_ONE', 'PS4', 'SWITCH_PRO', 'UNKNOWN_CONTROLLER'], {
    default: undefined,
  }),
  keyCodes: t.Array(t.Number()),
})

export const OnMediaHitTriggerSchema = t.Object({
  type: t.Literal('ON_MEDIA_HIT'),
  mediaHitTime: t.Number(),
})

export const TriggerSchema = t.Union(
  [
    t.Object({
      type: t.UnionEnum(['ON_CLICK', 'ON_HOVER', 'ON_PRESS', 'ON_DRAG'], { default: undefined }),
    }),
    AfterTimeoutTriggerSchema,
    t.Object({
      type: t.UnionEnum(['MOUSE_ENTER', 'MOUSE_LEAVE', 'MOUSE_UP', 'MOUSE_DOWN'], {
        default: undefined,
      }),
      delay: t.Number(),
      deprecatedVersion: t.Optional(
        t.Boolean({
          description:
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
        }),
      ),
    }),
    OnKeyDownTriggerSchema,
    OnMediaHitTriggerSchema,
    t.Object({ type: t.Literal('ON_MEDIA_END') }),
  ],
  {
    description:
      'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  },
)

export const OpenURLActionSchema = t.Object(
  { type: t.Literal('URL'), url: t.String() },
  { description: 'An action that opens a URL.' },
)

export const UpdateMediaRuntimeActionSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: t.Union([t.String(), t.Null()]),
        mediaAction: t.UnionEnum(
          ['PLAY', 'PAUSE', 'TOGGLE_PLAY_PAUSE', 'MUTE', 'UNMUTE', 'TOGGLE_MUTE_UNMUTE'],
          { default: undefined },
        ),
      },
      {
        description:
          'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
      },
    ),
    t.Object(
      {
        type: t.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: t.Optional(t.Union([t.String(), t.Null()])),
        mediaAction: t.UnionEnum(['SKIP_FORWARD', 'SKIP_BACKWARD'], { default: undefined }),
        amountToSkip: t.Number(),
      },
      {
        description:
          'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
      },
    ),
    t.Object(
      {
        type: t.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: t.Optional(t.Union([t.String(), t.Null()])),
        mediaAction: t.Literal('SKIP_TO'),
        newTimestamp: t.Number(),
      },
      {
        description:
          'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
      },
    ),
  ],
  {
    description:
      'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  },
)

export const VariableDataTypeSchema = t.UnionEnum(
  ['BOOLEAN', 'FLOAT', 'STRING', 'COLOR', 'VARIABLE_ALIAS', 'EXPRESSION'],
  { description: 'Defines the types of data a VariableData object can hold', default: undefined },
)

export const VariableResolvedDataTypeSchema = t.UnionEnum(['BOOLEAN', 'FLOAT', 'STRING', 'COLOR'], {
  description: 'Defines the types of data a VariableData object can eventually equal',
  default: undefined,
})

export const RGBSchema = t.Object(
  {
    r: t.Number({ minimum: 0, maximum: 1, description: 'Red channel value, between 0 and 1.' }),
    g: t.Number({ minimum: 0, maximum: 1, description: 'Green channel value, between 0 and 1.' }),
    b: t.Number({ minimum: 0, maximum: 1, description: 'Blue channel value, between 0 and 1.' }),
  },
  { description: 'An RGB color' },
)

export const ExpressionFunctionSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Defines the list of operators available to use in an Expression.',
    default: undefined,
  },
)

export const ExpressionSchema = t.Recursive((Self) =>
  t.Object(
    {
      expressionFunction: ExpressionFunctionSchema,
      expressionArguments: t.Array(
        t.Object(
          {
            type: t.Optional(VariableDataTypeSchema),
            resolvedType: t.Optional(VariableResolvedDataTypeSchema),
            value: t.Optional(
              t.Union([
                t.Boolean(),
                t.Number(),
                t.String(),
                RGBSchema,
                RGBASchema,
                VariableAliasSchema,
                Self,
              ]),
            ),
          },
          { description: 'A value to set a variable to during prototyping.' },
        ),
      ),
    },
    {
      description:
        'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
    },
  ),
)

export const VariableDataSchema = t.Object(
  {
    type: t.Optional(VariableDataTypeSchema),
    resolvedType: t.Optional(VariableResolvedDataTypeSchema),
    value: t.Optional(
      t.Union([
        t.Boolean(),
        t.Number(),
        t.String(),
        RGBSchema,
        RGBASchema,
        VariableAliasSchema,
        ExpressionSchema,
      ]),
    ),
  },
  { description: 'A value to set a variable to during prototyping.' },
)

export const SetVariableActionSchema = t.Object(
  {
    type: t.Literal('SET_VARIABLE'),
    variableId: t.Union([t.String(), t.Null()]),
    variableValue: t.Optional(VariableDataSchema),
  },
  { description: 'Sets a variable to a specific value.' },
)

export const SetVariableModeActionSchema = t.Object(
  {
    type: t.Literal('SET_VARIABLE_MODE'),
    variableCollectionId: t.Optional(t.Union([t.String(), t.Null()])),
    variableModeId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Sets a variable to a specific mode.' },
)

export const NavigationSchema = t.UnionEnum(
  ['NAVIGATE', 'SWAP', 'OVERLAY', 'SCROLL_TO', 'CHANGE_TO'],
  {
    description:
      'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
    default: undefined,
  },
)

export const EasingSchema = t.Object(
  {
    type: EasingTypeSchema,
    easingFunctionCubicBezier: t.Optional(
      t.Object(
        {
          x1: t.Number({ description: 'The x component of the first control point.' }),
          y1: t.Number({ description: 'The y component of the first control point.' }),
          x2: t.Number({ description: 'The x component of the second control point.' }),
          y2: t.Number({ description: 'The y component of the second control point.' }),
        },
        { description: 'A cubic bezier curve that defines the easing.' },
      ),
    ),
    easingFunctionSpring: t.Optional(
      t.Object(
        { mass: t.Number(), stiffness: t.Number(), damping: t.Number() },
        { description: 'A spring function that defines the easing.' },
      ),
    ),
  },
  { description: 'Describes an easing curve.' },
)

export const SimpleTransitionSchema = t.Object(
  {
    type: t.UnionEnum(['DISSOLVE', 'SMART_ANIMATE', 'SCROLL_ANIMATE'], { default: undefined }),
    duration: t.Number({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema,
  },
  { description: 'Describes an animation used when navigating in a prototype.' },
)

export const DirectionalTransitionSchema = t.Object(
  {
    type: t.UnionEnum(['MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT'], {
      default: undefined,
    }),
    direction: t.UnionEnum(['LEFT', 'RIGHT', 'TOP', 'BOTTOM'], { default: undefined }),
    duration: t.Number({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema,
    matchLayers: t.Optional(
      t.Boolean({
        description:
          'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
      }),
    ),
  },
  { description: 'Describes an animation used when navigating in a prototype.' },
)

export const TransitionSchema = t.Union([SimpleTransitionSchema, DirectionalTransitionSchema])

export const NodeActionSchema = t.Object(
  {
    type: t.Literal('NODE'),
    destinationId: t.Union([t.String(), t.Null()]),
    navigation: NavigationSchema,
    transition: t.Union([TransitionSchema, t.Null()]),
    preserveScrollPosition: t.Optional(
      t.Boolean({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      }),
    ),
    overlayRelativePosition: t.Optional(VectorSchema),
    resetVideoPosition: t.Optional(
      t.Boolean({
        description:
          'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
      }),
    ),
    resetScrollPosition: t.Optional(
      t.Boolean({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      }),
    ),
    resetInteractiveComponents: t.Optional(
      t.Boolean({
        description:
          'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
      }),
    ),
  },
  { description: 'An action that navigates to a specific node in the Figma viewer.' },
)

const ConditionalBlockModule = t.Module({
  ConditionalBlock: t.Object(
    { condition: t.Optional(VariableDataSchema), actions: t.Array(t.Ref('Action')) },
    {
      description:
        'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
    },
  ),
  ConditionalAction: t.Object(
    { type: t.Literal('CONDITIONAL'), conditionalBlocks: t.Array(t.Ref('ConditionalBlock')) },
    {
      description:
        'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
    },
  ),
  Action: t.Union(
    [
      t.Object({ type: t.UnionEnum(['BACK', 'CLOSE'], { default: undefined }) }),
      OpenURLActionSchema,
      UpdateMediaRuntimeActionSchema,
      SetVariableActionSchema,
      SetVariableModeActionSchema,
      t.Ref('ConditionalAction'),
      NodeActionSchema,
    ],
    { description: 'An action that is performed when a trigger is activated.' },
  ),
})

export const ConditionalBlockSchema = ConditionalBlockModule.Import('ConditionalBlock')

export const ConditionalActionSchema = ConditionalBlockModule.Import('ConditionalAction')

export const ActionSchema = ConditionalBlockModule.Import('Action')

export const InteractionSchema = t.Object(
  {
    trigger: t.Union([TriggerSchema, t.Null()], {
      description: 'The user event that initiates the interaction.',
    }),
    actions: t.Optional(
      t.Array(ActionSchema, {
        description: 'The actions that are performed when the trigger is activated.',
      }),
    ),
  },
  {
    description:
      'An interaction in the Figma viewer, containing a trigger and one or more actions.',
  },
)

export const TransitionSourceTraitSchema = t.Object({
  transitionNodeID: t.Optional(
    t.String({ description: 'Node ID of node to transition to in prototyping' }),
  ),
  transitionDuration: t.Optional(
    t.Number({
      description:
        'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
    }),
  ),
  transitionEasing: t.Optional(EasingTypeSchema),
  interactions: t.Optional(t.Array(InteractionSchema)),
})

export const LayoutGridSchema = t.Object(
  {
    pattern: t.UnionEnum(['COLUMNS', 'ROWS', 'GRID'], {
      description:
        'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
      default: undefined,
    }),
    sectionSize: t.Number({
      description: 'Width of column grid or height of row grid or square grid spacing.',
    }),
    visible: t.Boolean({ description: 'Is the grid currently visible?' }),
    color: RGBASchema,
    alignment: t.UnionEnum(['MIN', 'MAX', 'STRETCH', 'CENTER'], {
      description:
        'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
      default: undefined,
    }),
    gutterSize: t.Number({ description: 'Spacing in between columns and rows' }),
    offset: t.Number({ description: 'Spacing before the first column or row' }),
    count: t.Number({ description: 'Number of columns or rows' }),
    boundVariables: t.Optional(
      t.Object(
        {
          gutterSize: t.Optional(VariableAliasSchema),
          numSections: t.Optional(VariableAliasSchema),
          sectionSize: t.Optional(VariableAliasSchema),
          offset: t.Optional(VariableAliasSchema),
        },
        { description: 'The variables bound to a particular field on this layout grid' },
      ),
    ),
  },
  { description: 'Guides to align and place objects within a frames.' },
)

export const HasFramePropertiesTraitSchema = t.Object({
  clipsContent: t.Boolean({
    description: 'Whether or not this node clip content outside of its bounds',
  }),
  background: t.Optional(
    t.Array(PaintSchema, {
      description:
        'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
      deprecated: true,
    }),
  ),
  backgroundColor: t.Optional(RGBASchema),
  layoutGrids: t.Optional(
    t.Array(LayoutGridSchema, {
      description:
        'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
    }),
  ),
  overflowDirection: t.Optional(
    t.UnionEnum(
      ['HORIZONTAL_SCROLLING', 'VERTICAL_SCROLLING', 'HORIZONTAL_AND_VERTICAL_SCROLLING', 'NONE'],
      {
        description: 'Whether a node has primary axis scrolling, horizontal or vertical.',
        default: 'NONE',
      },
    ),
  ),
  layoutMode: t.Optional(
    t.UnionEnum(['NONE', 'HORIZONTAL', 'VERTICAL', 'GRID'], {
      description: 'Whether this layer uses auto-layout to position its children.',
      default: 'NONE',
    }),
  ),
  primaryAxisSizingMode: t.Optional(
    t.UnionEnum(['FIXED', 'AUTO'], {
      description:
        'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
      default: 'AUTO',
    }),
  ),
  counterAxisSizingMode: t.Optional(
    t.UnionEnum(['FIXED', 'AUTO'], {
      description:
        'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
      default: 'AUTO',
    }),
  ),
  primaryAxisAlignItems: t.Optional(
    t.UnionEnum(['MIN', 'CENTER', 'MAX', 'SPACE_BETWEEN'], {
      description:
        "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
      default: 'MIN',
    }),
  ),
  counterAxisAlignItems: t.Optional(
    t.UnionEnum(['MIN', 'CENTER', 'MAX', 'BASELINE'], {
      description:
        "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
      default: 'MIN',
    }),
  ),
  paddingLeft: t.Optional(
    t.Number({
      description:
        'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
      default: 0,
    }),
  ),
  paddingRight: t.Optional(
    t.Number({
      description:
        'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
      default: 0,
    }),
  ),
  paddingTop: t.Optional(
    t.Number({
      description:
        'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
      default: 0,
    }),
  ),
  paddingBottom: t.Optional(
    t.Number({
      description:
        'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
      default: 0,
    }),
  ),
  itemSpacing: t.Optional(
    t.Number({
      description:
        'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
      default: 0,
    }),
  ),
  itemReverseZIndex: t.Optional(
    t.Boolean({
      description:
        'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
      default: false,
    }),
  ),
  strokesIncludedInLayout: t.Optional(
    t.Boolean({
      description:
        'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
      default: false,
    }),
  ),
  layoutWrap: t.Optional(
    t.UnionEnum(['NO_WRAP', 'WRAP'], {
      description: 'Whether this auto-layout frame has wrapping enabled.',
      default: undefined,
    }),
  ),
  counterAxisSpacing: t.Optional(
    t.Number({
      description:
        'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
    }),
  ),
  counterAxisAlignContent: t.Optional(
    t.UnionEnum(['AUTO', 'SPACE_BETWEEN'], {
      description:
        'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
      default: 'AUTO',
    }),
  ),
})

export const CornerTraitSchema = t.Object({
  cornerRadius: t.Optional(
    t.Number({
      description: 'Radius of each corner if a single radius is set for all corners',
      default: 0,
    }),
  ),
  cornerSmoothing: t.Optional(
    t.Number({
      description:
        'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
    }),
  ),
  rectangleCornerRadii: t.Optional(
    t.Array(t.Number(), {
      minItems: 4,
      maxItems: 4,
      description:
        'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
    }),
  ),
})

export const StrokeWeightsSchema = t.Object(
  {
    top: t.Number({ description: 'The top stroke weight.' }),
    right: t.Number({ description: 'The right stroke weight.' }),
    bottom: t.Number({ description: 'The bottom stroke weight.' }),
    left: t.Number({ description: 'The left stroke weight.' }),
  },
  { description: 'Individual stroke weights' },
)

export const IndividualStrokesTraitSchema = t.Object({
  individualStrokeWeights: t.Optional(StrokeWeightsSchema),
})

export const VariableWidthStrokesTraitSchema = t.Object({})

export const ComplexStrokesTraitSchema = t.Object({})

export const DevStatusTraitSchema = t.Object({
  devStatus: t.Optional(
    t.Object(
      {
        type: t.UnionEnum(['NONE', 'READY_FOR_DEV', 'COMPLETED'], { default: undefined }),
        description: t.Optional(
          t.String({
            description:
              'An optional field where the designer can add more information about the design and what has changed.',
          }),
        ),
      },
      {
        description:
          'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
      },
    ),
  ),
})

export const AnnotationsTraitSchema = t.Object({})

export const ComponentPropertyTypeSchema = t.UnionEnum(
  ['BOOLEAN', 'INSTANCE_SWAP', 'TEXT', 'VARIANT', 'SLOT'],
  { description: 'Component property type.', default: undefined },
)

export const SlotContentIdSchema = t.Object(
  {
    guid: t.Object(
      {
        sessionID: t.Integer({ maximum: 9007199254740991 }),
        localID: t.Integer({ maximum: 9007199254740991 }),
      },
      { description: 'Identifier for the slot content.' },
    ),
  },
  { description: 'Identifier for the content of a slot component property.' },
)

export const InstanceSwapPreferredValueSchema = t.Object(
  {
    type: t.UnionEnum(['COMPONENT', 'COMPONENT_SET'], {
      description: 'Type of node for this preferred value.',
      default: undefined,
    }),
    key: t.String({ description: 'Key of this component or component set.' }),
  },
  { description: 'Instance swap preferred value.' },
)

export const SlotSettingsSchema = t.Object(
  {
    stretchChildOnInsert: t.Optional(
      t.Boolean({ description: 'Whether layers inserted into the slot fill its counter axis.' }),
    ),
    displayEmptyByDefault: t.Optional(
      t.Boolean({ description: 'Whether an empty slot is shown by default.' }),
    ),
    minChildren: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Minimum number of children allowed in the slot. null means no minimum.',
        }),
        t.Null(),
      ]),
    ),
    maxChildren: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Maximum number of children allowed in the slot. null means no maximum.',
        }),
        t.Null(),
      ]),
    ),
    allowPreferredValuesOnly: t.Optional(
      t.Boolean({ description: 'Whether slot contents are limited to preferred values.' }),
    ),
  },
  { description: 'Slot-specific configuration for a SLOT component property.' },
)

export const ComponentPropertyDefinitionSchema = t.Object(
  {
    type: ComponentPropertyTypeSchema,
    defaultValue: t.Union([t.Boolean(), t.String(), SlotContentIdSchema], {
      description: 'Initial value of this property for instances.',
    }),
    variantOptions: t.Optional(
      t.Array(t.String(), {
        description: 'All possible values for this property. Only exists on VARIANT properties.',
      }),
    ),
    preferredValues: t.Optional(
      t.Array(InstanceSwapPreferredValueSchema, {
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      }),
    ),
    slotSettings: t.Optional(SlotSettingsSchema),
  },
  { description: 'A property of a component.' },
)

export const ComponentPropertiesTraitSchema = t.Object({
  componentPropertyDefinitions: t.Optional(
    t.Record(t.String(), ComponentPropertyDefinitionSchema, {
      description:
        'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
    }),
  ),
})

export const ConnectorEndpointSchema = t.Union(
  [
    t.Object({
      endpointNodeId: t.Optional(
        t.String({ description: 'Node ID that this endpoint attaches to.' }),
      ),
      position: t.Optional(VectorSchema),
    }),
    t.Object({
      endpointNodeId: t.Optional(
        t.String({ description: 'Node ID that this endpoint attaches to.' }),
      ),
      magnet: t.Optional(
        t.UnionEnum(['AUTO', 'TOP', 'BOTTOM', 'LEFT', 'RIGHT', 'CENTER'], {
          description: 'The magnet type is a string enum.',
          default: undefined,
        }),
      ),
    }),
  ],
  { description: 'Stores canvas location for a connector start/end point.' },
)

export const ConnectorLineTypeSchema = t.UnionEnum(['STRAIGHT', 'ELBOWED', 'CURVED'], {
  description: 'Connector line type.',
  default: undefined,
})

export const ConnectorTextBackgroundSchema = t.Intersect([
  CornerTraitSchema,
  MinimalFillsTraitSchema,
])

export const HasTextSublayerTraitSchema = t.Object({
  characters: t.String({ description: 'Text contained within a text box.' }),
})

export const ConnectorNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('CONNECTOR', {
      description: 'The type of this node, represented by the string literal "CONNECTOR"',
    }),
    connectorStart: ConnectorEndpointSchema,
    connectorEnd: ConnectorEndpointSchema,
    connectorStartStrokeCap: t.UnionEnum(
      [
        'NONE',
        'LINE_ARROW',
        'TRIANGLE_ARROW',
        'DIAMOND_FILLED',
        'CIRCLE_FILLED',
        'TRIANGLE_FILLED',
      ],
      {
        description: 'A string enum describing the end cap of the start of the connector.',
        default: 'NONE',
      },
    ),
    connectorEndStrokeCap: t.UnionEnum(
      [
        'NONE',
        'LINE_ARROW',
        'TRIANGLE_ARROW',
        'DIAMOND_FILLED',
        'CIRCLE_FILLED',
        'TRIANGLE_FILLED',
      ],
      {
        description: 'A string enum describing the end cap of the end of the connector.',
        default: 'NONE',
      },
    ),
    connectorLineType: ConnectorLineTypeSchema,
    textBackground: t.Optional(ConnectorTextBackgroundSchema),
  }),
  IsLayerTraitSchema,
  HasLayoutTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  HasEffectsTraitSchema,
  HasExportSettingsTraitSchema,
  HasTextSublayerTraitSchema,
  MinimalStrokesTraitSchema,
])

export const ArcDataSchema = t.Object(
  {
    startingAngle: t.Number({ description: 'Start of the sweep in radians.', default: 0 }),
    endingAngle: t.Number({ description: 'End of the sweep in radians.', default: 0 }),
    innerRadius: t.Number({
      minimum: 0,
      maximum: 1,
      description: 'Inner radius value between 0 and 1',
      default: 0,
    }),
  },
  {
    description:
      'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
  },
)

export const DefaultShapeTraitsSchema = t.Intersect([
  IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema,
  HasGeometryTraitSchema,
  HasExportSettingsTraitSchema,
  HasEffectsTraitSchema,
  HasMaskTraitSchema,
  TransitionSourceTraitSchema,
  VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema,
])

export const EllipseNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('ELLIPSE', {
      description: 'The type of this node, represented by the string literal "ELLIPSE"',
    }),
    arcData: ArcDataSchema,
  }),
  DefaultShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export const EmbedNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('EMBED', {
      description: 'The type of this node, represented by the string literal "EMBED"',
    }),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export const ComponentPropertySchema = t.Object(
  {
    type: ComponentPropertyTypeSchema,
    value: t.Union([t.Boolean(), t.String(), SlotContentIdSchema], {
      description: 'Value of the property for this component instance.',
    }),
    preferredValues: t.Optional(
      t.Array(InstanceSwapPreferredValueSchema, {
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      }),
    ),
    boundVariables: t.Optional(
      t.Object(
        { value: t.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular field on this component property' },
      ),
    ),
  },
  { description: 'A property of a component.' },
)

export const OverridesSchema = t.Object(
  {
    id: t.String({ description: 'A unique ID for a node.' }),
    overriddenFields: t.Array(t.String(), { description: 'An array of properties.' }),
  },
  {
    description: 'Fields directly overridden on an instance. Inherited overrides are not included.',
  },
)

export const LineNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('LINE', {
      description: 'The type of this node, represented by the string literal "LINE"',
    }),
  }),
  DefaultShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export const LinkUnfurlNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('LINK_UNFURL', {
      description: 'The type of this node, represented by the string literal "LINK_UNFURL"',
    }),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export const RectangularShapeTraitsSchema = t.Intersect([
  DefaultShapeTraitsSchema,
  CornerTraitSchema,
  IndividualStrokesTraitSchema,
  AnnotationsTraitSchema,
])

export const RectangleNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('RECTANGLE', {
      description: 'The type of this node, represented by the string literal "RECTANGLE"',
    }),
  }),
  RectangularShapeTraitsSchema,
])

export const CornerRadiusShapeTraitsSchema = t.Intersect([
  DefaultShapeTraitsSchema,
  CornerTraitSchema,
])

export const RegularPolygonNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('REGULAR_POLYGON', {
      description: 'The type of this node, represented by the string literal "REGULAR_POLYGON"',
    }),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export const ShapeTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Geometric shape type.', default: undefined },
)

export const ShapeWithTextNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('SHAPE_WITH_TEXT', {
      description: 'The type of this node, represented by the string literal "SHAPE_WITH_TEXT"',
    }),
    shapeType: ShapeTypeSchema,
  }),
  IsLayerTraitSchema,
  HasLayoutTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  MinimalFillsTraitSchema,
  HasMaskTraitSchema,
  HasEffectsTraitSchema,
  HasExportSettingsTraitSchema,
  HasTextSublayerTraitSchema,
  CornerTraitSchema,
  MinimalStrokesTraitSchema,
])

export const SliceNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('SLICE', {
      description: 'The type of this node, represented by the string literal "SLICE"',
    }),
  }),
  IsLayerTraitSchema,
])

export const StarNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('STAR', {
      description: 'The type of this node, represented by the string literal "STAR"',
    }),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export const StickyNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('STICKY', {
      description: 'The type of this node, represented by the string literal "STICKY"',
    }),
    authorVisible: t.Optional(
      t.Boolean({ description: 'If true, author name is visible.', default: false }),
    ),
  }),
  IsLayerTraitSchema,
  HasLayoutTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  MinimalFillsTraitSchema,
  HasMaskTraitSchema,
  HasEffectsTraitSchema,
  HasExportSettingsTraitSchema,
  HasTextSublayerTraitSchema,
])

export const TableCellNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('TABLE_CELL', {
      description: 'The type of this node, represented by the string literal "TABLE_CELL"',
    }),
  }),
  IsLayerTraitSchema,
  MinimalFillsTraitSchema,
  HasLayoutTraitSchema,
  HasTextSublayerTraitSchema,
])

export const HyperlinkSchema = t.Object(
  {
    type: t.UnionEnum(['URL', 'NODE'], {
      description: 'The type of hyperlink. Can be either `URL` or `NODE`.',
      default: undefined,
    }),
    url: t.Optional(
      t.String({ description: 'The URL that the hyperlink points to, if `type` is `URL`.' }),
    ),
    nodeID: t.Optional(
      t.String({
        description: 'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
      }),
    ),
  },
  { description: 'A link to either a URL or another frame (node) in the document.' },
)

export const BaseTypeStyleSchema = t.Object({
  fontFamily: t.Optional(t.String({ description: 'Font family of text (standard name).' })),
  fontPostScriptName: t.Optional(
    t.Union([t.String({ description: 'PostScript font name.' }), t.Null()]),
  ),
  fontStyle: t.Optional(
    t.String({ description: 'Describes visual weight or emphasis, such as Bold or Italic.' }),
  ),
  italic: t.Optional(
    t.Boolean({ description: 'Whether or not text is italicized.', default: false }),
  ),
  fontWeight: t.Optional(t.Number({ description: 'Numeric font weight.' })),
  fontSize: t.Optional(t.Number({ description: 'Font size in px.' })),
  textCase: t.Optional(
    t.UnionEnum(['ORIGINAL', 'UPPER', 'LOWER', 'TITLE', 'SMALL_CAPS', 'SMALL_CAPS_FORCED'], {
      description: 'Text casing applied to the node, default is the original casing.',
      default: undefined,
    }),
  ),
  textAlignHorizontal: t.Optional(
    t.UnionEnum(['LEFT', 'RIGHT', 'CENTER', 'JUSTIFIED'], {
      description: 'Horizontal text alignment as string enum.',
      default: undefined,
    }),
  ),
  textAlignVertical: t.Optional(
    t.UnionEnum(['TOP', 'CENTER', 'BOTTOM'], {
      description: 'Vertical text alignment as string enum.',
      default: undefined,
    }),
  ),
  letterSpacing: t.Optional(t.Number({ description: 'Space between characters in px.' })),
  fills: t.Optional(
    t.Array(PaintSchema, { description: 'An array of fill paints applied to the characters.' }),
  ),
  hyperlink: t.Optional(HyperlinkSchema),
  opentypeFlags: t.Optional(
    t.Record(t.String(), t.Number(), {
      description:
        "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
    }),
  ),
  semanticWeight: t.Optional(
    t.UnionEnum(['BOLD', 'NORMAL'], {
      description:
        'Indicates how the font weight was overridden when there is a text style override.',
      default: undefined,
    }),
  ),
  semanticItalic: t.Optional(
    t.UnionEnum(['ITALIC', 'NORMAL'], {
      description:
        'Indicates how the font style was overridden when there is a text style override.',
      default: undefined,
    }),
  ),
})

export const TypeStyleSchema = t.Intersect([
  t.Object(
    {
      paragraphSpacing: t.Optional(
        t.Number({ description: 'Space between paragraphs in px, 0 if not present.', default: 0 }),
      ),
      paragraphIndent: t.Optional(
        t.Number({ description: 'Paragraph indentation in px, 0 if not present.', default: 0 }),
      ),
      listSpacing: t.Optional(
        t.Number({ description: 'Space between list items in px, 0 if not present.', default: 0 }),
      ),
      textDecoration: t.Optional(
        t.UnionEnum(['NONE', 'STRIKETHROUGH', 'UNDERLINE'], {
          description: 'Text decoration applied to the node, default is none.',
          default: 'NONE',
        }),
      ),
      fontVariantPosition: t.Optional(
        t.UnionEnum(['NORMAL', 'SUPER', 'SUB'], {
          description: 'Whether the text is formatted as superscript or subscript.',
          default: 'NORMAL',
        }),
      ),
      textAutoResize: t.Optional(
        t.UnionEnum(['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE'], {
          description:
            'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
          default: 'NONE',
        }),
      ),
      textTruncation: t.Optional(
        t.UnionEnum(['DISABLED', 'ENDING'], {
          description:
            'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
          default: 'DISABLED',
        }),
      ),
      maxLines: t.Optional(
        t.Number({
          description:
            'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
        }),
      ),
      lineHeightPx: t.Optional(t.Number({ description: 'Line height in px.' })),
      lineHeightPercent: t.Optional(
        t.Number({
          description:
            'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
          default: 100,
        }),
      ),
      lineHeightPercentFontSize: t.Optional(
        t.Number({
          description:
            'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
        }),
      ),
      lineHeightUnit: t.Optional(
        t.UnionEnum(['PIXELS', 'FONT_SIZE_%', 'INTRINSIC_%'], {
          description: 'The unit of the line height value specified by the user.',
          default: undefined,
        }),
      ),
      isOverrideOverTextStyle: t.Optional(
        t.Boolean({
          description:
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
        }),
      ),
      boundVariables: t.Optional(
        t.Object(
          {
            fontFamily: t.Optional(VariableAliasSchema),
            fontSize: t.Optional(VariableAliasSchema),
            fontStyle: t.Optional(VariableAliasSchema),
            fontWeight: t.Optional(VariableAliasSchema),
            letterSpacing: t.Optional(VariableAliasSchema),
            lineHeight: t.Optional(VariableAliasSchema),
            paragraphSpacing: t.Optional(VariableAliasSchema),
            paragraphIndent: t.Optional(VariableAliasSchema),
          },
          { description: 'The variables bound to a particular field on this style' },
        ),
      ),
    },
    { description: 'Metadata for character formatting.' },
  ),
  BaseTypeStyleSchema,
])

export const TypePropertiesTraitSchema = t.Object({
  characters: t.String({ description: 'The raw characters in the text node.' }),
  style: TypeStyleSchema,
  characterStyleOverrides: t.Array(t.Number(), {
    description:
      "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  }),
  layoutVersion: t.Optional(
    t.Number({
      description:
        'Internal property, preserved for backward compatibility. Avoid using this value.',
    }),
  ),
  styleOverrideTable: t.Record(t.String(), TypeStyleSchema, {
    description: 'Map from ID to TypeStyle for looking up style overrides.',
  }),
  lineTypes: t.Array(t.UnionEnum(['NONE', 'ORDERED', 'UNORDERED'], { default: undefined }), {
    description:
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
  }),
  lineIndentations: t.Array(t.Number(), {
    description:
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
  }),
})

export const TextNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('TEXT', {
      description: 'The type of this node, represented by the string literal "TEXT"',
    }),
  }),
  DefaultShapeTraitsSchema,
  TypePropertiesTraitSchema,
  AnnotationsTraitSchema,
])

export const TextPathTypeStyleSchema = t.Intersect([
  t.Object(
    {
      isOverrideOverTextStyle: t.Optional(
        t.Boolean({
          description:
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
        }),
      ),
      boundVariables: t.Optional(
        t.Object(
          {
            fontFamily: t.Optional(VariableAliasSchema),
            fontSize: t.Optional(VariableAliasSchema),
            fontStyle: t.Optional(VariableAliasSchema),
            fontWeight: t.Optional(VariableAliasSchema),
            letterSpacing: t.Optional(VariableAliasSchema),
          },
          { description: 'The variables bound to a particular field on this style' },
        ),
      ),
    },
    { description: 'Metadata for character formatting for styles used in text paths.' },
  ),
  BaseTypeStyleSchema,
])

export const TextPathPropertiesTraitSchema = t.Object({
  characters: t.String({ description: 'The raw characters in the text path node.' }),
  style: TextPathTypeStyleSchema,
  characterStyleOverrides: t.Array(t.Number(), {
    description:
      "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  }),
  layoutVersion: t.Optional(
    t.Number({
      description:
        'Internal property, preserved for backward compatibility. Avoid using this value.',
    }),
  ),
  styleOverrideTable: t.Record(t.String(), TextPathTypeStyleSchema, {
    description: 'Map from ID to TextPathTypeStyle for looking up style overrides.',
  }),
})

export const TextPathNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('TEXT_PATH', {
      description: 'The type of this node, represented by the string literal "TEXT_PATH"',
    }),
  }),
  DefaultShapeTraitsSchema,
  TextPathPropertiesTraitSchema,
])

export const TransformModifiersTraitSchema = t.Object({})

export const VectorNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('VECTOR', {
      description: 'The type of this node, represented by the string literal "VECTOR"',
    }),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export const WashiTapeNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('WASHI_TAPE', {
      description: 'The type of this node, represented by the string literal "WASHI_TAPE"',
    }),
  }),
  DefaultShapeTraitsSchema,
])

const WidgetNodeModule = t.Module({
  WidgetNode: t.Intersect([
    t.Object({
      type: t.Literal('WIDGET', {
        description: 'The type of this node, represented by the string literal "WIDGET"',
      }),
    }),
    IsLayerTraitSchema,
    HasExportSettingsTraitSchema,
    t.Ref('HasChildrenTrait'),
  ]),
  TransformGroupNode: t.Intersect([
    t.Object({
      type: t.Literal('TRANSFORM_GROUP', {
        description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
      }),
    }),
    t.Ref('FrameTraits'),
    TransformModifiersTraitSchema,
  ]),
  TableNode: t.Intersect([
    t.Object({
      type: t.Literal('TABLE', {
        description: 'The type of this node, represented by the string literal "TABLE"',
      }),
    }),
    IsLayerTraitSchema,
    t.Ref('HasChildrenTrait'),
    HasLayoutTraitSchema,
    MinimalStrokesTraitSchema,
    HasEffectsTraitSchema,
    HasBlendModeAndOpacityTraitSchema,
    HasExportSettingsTraitSchema,
  ]),
  SectionNode: t.Intersect([
    t.Object({
      type: t.Literal('SECTION', {
        description: 'The type of this node, represented by the string literal "SECTION"',
      }),
      sectionContentsHidden: t.Boolean({
        description: 'Whether the contents of the section are visible',
        default: false,
      }),
    }),
    IsLayerTraitSchema,
    HasGeometryTraitSchema,
    t.Ref('HasChildrenTrait'),
    HasLayoutTraitSchema,
    DevStatusTraitSchema,
  ]),
  InstanceNode: t.Intersect([
    t.Object({
      type: t.Literal('INSTANCE', {
        description: 'The type of this node, represented by the string literal "INSTANCE"',
      }),
      componentId: t.String({ description: 'ID of component that this instance came from.' }),
      isExposedInstance: t.Optional(
        t.Boolean({
          description:
            'If true, this node has been marked as exposed to its containing component or component set.',
          default: false,
        }),
      ),
      exposedInstances: t.Optional(
        t.Array(t.String(), {
          description: "IDs of instances that have been exposed to this node's level.",
        }),
      ),
      componentProperties: t.Optional(
        t.Record(t.String(), ComponentPropertySchema, {
          description:
            'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
        }),
      ),
      overrides: t.Array(OverridesSchema, {
        description:
          'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      }),
    }),
    t.Ref('FrameTraits'),
  ]),
  GroupNode: t.Intersect([
    t.Object({
      type: t.Literal('GROUP', {
        description: 'The type of this node, represented by the string literal "GROUP"',
      }),
    }),
    t.Ref('FrameTraits'),
  ]),
  FrameNode: t.Intersect([
    t.Object({
      type: t.Literal('FRAME', {
        description: 'The type of this node, represented by the string literal "FRAME"',
      }),
    }),
    t.Ref('FrameTraits'),
  ]),
  ComponentSetNode: t.Intersect([
    t.Object({
      type: t.Literal('COMPONENT_SET', {
        description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
      }),
    }),
    t.Ref('FrameTraits'),
    ComponentPropertiesTraitSchema,
  ]),
  FrameTraits: t.Intersect([
    IsLayerTraitSchema,
    HasBlendModeAndOpacityTraitSchema,
    t.Ref('HasChildrenTrait'),
    HasLayoutTraitSchema,
    HasFramePropertiesTraitSchema,
    CornerTraitSchema,
    HasGeometryTraitSchema,
    HasExportSettingsTraitSchema,
    HasEffectsTraitSchema,
    HasMaskTraitSchema,
    TransitionSourceTraitSchema,
    IndividualStrokesTraitSchema,
    VariableWidthStrokesTraitSchema,
    ComplexStrokesTraitSchema,
    DevStatusTraitSchema,
    AnnotationsTraitSchema,
  ]),
  ComponentNode: t.Intersect([
    t.Object({
      type: t.Literal('COMPONENT', {
        description: 'The type of this node, represented by the string literal "COMPONENT"',
      }),
    }),
    t.Ref('FrameTraits'),
    ComponentPropertiesTraitSchema,
  ]),
  BooleanOperationNode: t.Intersect([
    t.Object({
      type: t.Literal('BOOLEAN_OPERATION', {
        description: 'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
      }),
      booleanOperation: t.UnionEnum(['UNION', 'INTERSECT', 'SUBTRACT', 'EXCLUDE'], {
        description: 'A string enum indicating the type of boolean operation applied.',
        default: undefined,
      }),
    }),
    IsLayerTraitSchema,
    HasBlendModeAndOpacityTraitSchema,
    t.Ref('HasChildrenTrait'),
    HasLayoutTraitSchema,
    HasGeometryTraitSchema,
    HasExportSettingsTraitSchema,
    HasEffectsTraitSchema,
    HasMaskTraitSchema,
    TransitionSourceTraitSchema,
  ]),
  SubcanvasNode: t.Union([
    t.Ref('BooleanOperationNode'),
    t.Ref('ComponentNode'),
    t.Ref('ComponentSetNode'),
    ConnectorNodeSchema,
    EllipseNodeSchema,
    EmbedNodeSchema,
    t.Ref('FrameNode'),
    t.Ref('GroupNode'),
    t.Ref('InstanceNode'),
    LineNodeSchema,
    LinkUnfurlNodeSchema,
    RectangleNodeSchema,
    RegularPolygonNodeSchema,
    t.Ref('SectionNode'),
    ShapeWithTextNodeSchema,
    SliceNodeSchema,
    StarNodeSchema,
    StickyNodeSchema,
    t.Ref('TableNode'),
    TableCellNodeSchema,
    TextNodeSchema,
    TextPathNodeSchema,
    t.Ref('TransformGroupNode'),
    VectorNodeSchema,
    WashiTapeNodeSchema,
    t.Ref('WidgetNode'),
  ]),
  HasChildrenTrait: t.Object({
    children: t.Array(t.Ref('SubcanvasNode'), {
      description: 'An array of nodes that are direct children of this node',
    }),
  }),
})

export const WidgetNodeSchema = WidgetNodeModule.Import('WidgetNode')

export const TransformGroupNodeSchema = WidgetNodeModule.Import('TransformGroupNode')

export const TableNodeSchema = WidgetNodeModule.Import('TableNode')

export const SectionNodeSchema = WidgetNodeModule.Import('SectionNode')

export const InstanceNodeSchema = WidgetNodeModule.Import('InstanceNode')

export const GroupNodeSchema = WidgetNodeModule.Import('GroupNode')

export const FrameNodeSchema = WidgetNodeModule.Import('FrameNode')

export const ComponentSetNodeSchema = WidgetNodeModule.Import('ComponentSetNode')

export const FrameTraitsSchema = WidgetNodeModule.Import('FrameTraits')

export const ComponentNodeSchema = WidgetNodeModule.Import('ComponentNode')

export const BooleanOperationNodeSchema = WidgetNodeModule.Import('BooleanOperationNode')

export const SubcanvasNodeSchema = WidgetNodeModule.Import('SubcanvasNode')

export const HasChildrenTraitSchema = WidgetNodeModule.Import('HasChildrenTrait')

export const FlowStartingPointSchema = t.Object(
  {
    nodeId: t.String({ description: 'Unique identifier specifying the frame.' }),
    name: t.String({ description: 'Name of flow.' }),
  },
  {
    description:
      'A flow starting point used when launching a prototype to enter Presentation view.',
  },
)

export const SizeSchema = t.Object(
  {
    width: t.Number({ description: 'The width of a size.' }),
    height: t.Number({ description: 'the height of a size.' }),
  },
  { description: 'A width and a height.' },
)

export const PrototypeDeviceSchema = t.Object(
  {
    type: t.UnionEnum(['NONE', 'PRESET', 'CUSTOM', 'PRESENTATION'], { default: undefined }),
    size: t.Optional(SizeSchema),
    presetIdentifier: t.Optional(t.String()),
    rotation: t.UnionEnum(['NONE', 'CCW_90'], { default: undefined }),
  },
  { description: 'The device used to view a prototype.' },
)

export const MeasurementStartEndSchema = t.Object(
  {
    nodeId: t.String(),
    side: t.UnionEnum(['TOP', 'RIGHT', 'BOTTOM', 'LEFT'], { default: undefined }),
  },
  { description: 'The node and side a measurement is pinned to' },
)

export const MeasurementOffsetInnerSchema = t.Object(
  { type: t.Literal('INNER'), relative: t.Number() },
  { description: 'Measurement offset relative to the inside of the start node' },
)

export const MeasurementOffsetOuterSchema = t.Object(
  { type: t.Literal('OUTER'), fixed: t.Number() },
  { description: 'Measurement offset relative to the outside of the start node' },
)

export const MeasurementSchema = t.Object(
  {
    id: t.String(),
    start: MeasurementStartEndSchema,
    end: MeasurementStartEndSchema,
    offset: t.Union([MeasurementOffsetInnerSchema, MeasurementOffsetOuterSchema]),
    freeText: t.Optional(
      t.String({ description: 'When manually overridden, the displayed value of the measurement' }),
    ),
  },
  { description: 'A pinned distance between two nodes in Dev Mode' },
)

export const CanvasNodeSchema = t.Intersect([
  t.Object({
    type: t.Literal('CANVAS'),
    children: t.Array(SubcanvasNodeSchema),
    backgroundColor: RGBASchema,
    prototypeStartNodeID: t.Union([
      t.String({
        description:
          'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    flowStartingPoints: t.Array(FlowStartingPointSchema, {
      description:
        'An array of flow starting points sorted by its position in the prototype settings panel.',
    }),
    prototypeDevice: PrototypeDeviceSchema,
    prototypeBackgrounds: t.Optional(
      t.Array(RGBASchema, {
        description:
          'The background color of the prototype (currently only supports a single solid color paint).',
      }),
    ),
    measurements: t.Optional(t.Array(MeasurementSchema)),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export const DocumentNodeSchema = t.Intersect([
  t.Object({ type: t.Literal('DOCUMENT'), children: t.Array(CanvasNodeSchema) }),
  IsLayerTraitSchema,
])

export const NodeSchema = t.Union([
  BooleanOperationNodeSchema,
  ComponentNodeSchema,
  ComponentSetNodeSchema,
  ConnectorNodeSchema,
  EllipseNodeSchema,
  EmbedNodeSchema,
  FrameNodeSchema,
  GroupNodeSchema,
  InstanceNodeSchema,
  LineNodeSchema,
  LinkUnfurlNodeSchema,
  RectangleNodeSchema,
  RegularPolygonNodeSchema,
  SectionNodeSchema,
  ShapeWithTextNodeSchema,
  SliceNodeSchema,
  StarNodeSchema,
  StickyNodeSchema,
  TableNodeSchema,
  TableCellNodeSchema,
  TextNodeSchema,
  TextPathNodeSchema,
  TransformGroupNodeSchema,
  VectorNodeSchema,
  WashiTapeNodeSchema,
  WidgetNodeSchema,
  DocumentNodeSchema,
  CanvasNodeSchema,
])

export const StyleTypeSchema = t.UnionEnum(['FILL', 'TEXT', 'EFFECT', 'GRID'], {
  description: 'The type of style',
  default: undefined,
})

export const StyleSchema = t.Object(
  {
    key: t.String({ description: 'The key of the style' }),
    name: t.String({ description: 'Name of the style' }),
    description: t.String({ description: 'Description of the style' }),
    remote: t.Boolean({
      description: "Whether this style is a remote style that doesn't live in this file",
    }),
    styleType: StyleTypeSchema,
  },
  {
    description:
      "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
  },
)

export const DocumentationLinkSchema = t.Object(
  { uri: t.String({ description: 'Should be a valid URI (e.g. https://www.figma.com).' }) },
  { description: 'Represents a link to documentation for a component or component set.' },
)

export const ComponentSchema = t.Object(
  {
    key: t.String({ description: 'The key of the component' }),
    name: t.String({ description: 'Name of the component' }),
    description: t.String({
      description: 'The description of the component as entered in the editor',
    }),
    componentSetId: t.Optional(
      t.String({ description: 'The ID of the component set if the component belongs to one' }),
    ),
    documentationLinks: t.Array(DocumentationLinkSchema, {
      description: 'An array of documentation links attached to this component',
    }),
    remote: t.Boolean({
      description: "Whether this component is a remote component that doesn't live in this file",
    }),
  },
  {
    description:
      'A description of a main component. Helps you identify which component instances are attached to.',
  },
)

export const ComponentSetSchema = t.Object(
  {
    key: t.String({ description: 'The key of the component set' }),
    name: t.String({ description: 'Name of the component set' }),
    description: t.String({
      description: 'The description of the component set as entered in the editor',
    }),
    documentationLinks: t.Optional(
      t.Array(DocumentationLinkSchema, {
        description: 'An array of documentation links attached to this component set',
      }),
    ),
    remote: t.Optional(
      t.Boolean({
        description:
          "Whether this component set is a remote component set that doesn't live in this file",
      }),
    ),
  },
  {
    description:
      'A description of a component set, which is a node containing a set of variants of a component.',
  },
)

export const FrameOffsetSchema = t.Object(
  {
    node_id: t.String({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema,
  },
  { description: 'Position of a comment relative to the frame to which it is attached.' },
)

export const RegionSchema = t.Object(
  {
    x: t.Number({ description: 'X coordinate of the position.' }),
    y: t.Number({ description: 'Y coordinate of the position.' }),
    region_height: t.Number({
      description: 'The height of the comment region. Must be greater than 0.',
    }),
    region_width: t.Number({
      description: 'The width of the comment region. Must be greater than 0.',
    }),
    comment_pin_corner: t.Optional(
      t.UnionEnum(['top-left', 'top-right', 'bottom-left', 'bottom-right'], {
        description:
          "The corner of the comment region to pin to the node's corner as a string enum.",
        default: 'bottom-right',
      }),
    ),
  },
  { description: 'Position of a region comment on the canvas.' },
)

export const FrameOffsetRegionSchema = t.Object(
  {
    node_id: t.String({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema,
    region_height: t.Number({
      description: 'The height of the comment region. Must be greater than 0.',
    }),
    region_width: t.Number({
      description: 'The width of the comment region. Must be greater than 0.',
    }),
    comment_pin_corner: t.Optional(
      t.UnionEnum(['top-left', 'top-right', 'bottom-left', 'bottom-right'], {
        description:
          "The corner of the comment region to pin to the node's corner as a string enum.",
        default: 'bottom-right',
      }),
    ),
  },
  { description: 'Position of a region comment relative to the frame to which it is attached.' },
)

export const UserSchema = t.Object(
  {
    id: t.String({ description: 'Unique stable id of the user.' }),
    handle: t.String({ description: 'Name of the user.' }),
    img_url: t.String({ description: "URL link to the user's profile image." }),
  },
  { description: 'A description of a user.' },
)

export const EmojiSchema = t.String({
  description:
    'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
})

export const ReactionSchema = t.Object(
  {
    user: UserSchema,
    emoji: EmojiSchema,
    created_at: t.Date({ description: 'The UTC ISO 8601 time at which the reaction was left.' }),
  },
  { description: 'A reaction left by a user.' },
)

export const CommentSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier for comment.' }),
    client_meta: t.Union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema], {
      description:
        'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
    }),
    file_key: t.String({ description: 'The file in which the comment lives' }),
    parent_id: t.Optional(
      t.String({ description: 'If present, the id of the comment to which this is the reply' }),
    ),
    user: UserSchema,
    created_at: t.Date({ description: 'The UTC ISO 8601 time at which the comment was left' }),
    resolved_at: t.Optional(
      t.Union([
        t.Date({ description: 'If set, the UTC ISO 8601 time the comment was resolved' }),
        t.Null(),
      ]),
    ),
    message: t.String({ description: 'The content of the comment' }),
    order_id: t.Union([
      t.String({
        description:
          'Only set for top level comments. The number displayed with the comment in the UI',
      }),
      t.Null(),
    ]),
    reactions: t.Array(ReactionSchema, { description: 'An array of reactions to the comment' }),
  },
  { description: 'A comment or reply left by a user.' },
)

export const FrameInfoSchema = t.Object(
  {
    nodeId: t.Optional(t.String({ description: 'The ID of the frame node within the file.' })),
    name: t.Optional(t.String({ description: 'The name of the frame node.' })),
    backgroundColor: t.Optional(
      t.String({ description: 'The background color of the frame node.' }),
    ),
    pageId: t.String({ description: 'The ID of the page containing the frame node.' }),
    pageName: t.String({ description: 'The name of the page containing the frame node.' }),
    containingStateGroup: t.Optional(
      t.Union(
        [
          t.Object({
            nodeId: t.Optional(t.String({ description: 'The ID of the state group node.' })),
            name: t.Optional(t.String({ description: 'The name of the state group node.' })),
          }),
          t.Null(),
        ],
        { description: 'Deprecated - Use containingComponentSet instead.', deprecated: true },
      ),
    ),
    containingComponentSet: t.Optional(
      t.Union(
        [
          t.Object({
            nodeId: t.Optional(t.String({ description: 'The ID of the component set node.' })),
            name: t.Optional(t.String({ description: 'The name of the component set node.' })),
          }),
          t.Null(),
        ],
        { description: 'The component set node that contains the frame node.' },
      ),
    ),
  },
  { description: 'Data on the frame a component resides in.' },
)

export const PublishedComponentSchema = t.Object(
  {
    key: t.String({ description: 'The unique identifier for the component.' }),
    file_key: t.String({
      description: 'The unique identifier of the Figma file that contains the component.',
    }),
    node_id: t.String({
      description: 'The unique identifier of the component node within the Figma file.',
    }),
    thumbnail_url: t.Optional(
      t.String({ description: 'A URL to a thumbnail image of the component.' }),
    ),
    name: t.String({ description: 'The name of the component.' }),
    description: t.String({
      description: 'The description of the component as entered by the publisher.',
    }),
    created_at: t.Date({ description: 'The UTC ISO 8601 time when the component was created.' }),
    updated_at: t.Date({
      description: 'The UTC ISO 8601 time when the component was last updated.',
    }),
    user: UserSchema,
    containing_frame: t.Optional(FrameInfoSchema),
  },
  {
    description:
      'An arrangement of published UI elements that can be instantiated across figma files.',
  },
)

export const PublishedComponentSetSchema = t.Object(
  {
    key: t.String({ description: 'The unique identifier for the component set.' }),
    file_key: t.String({
      description: 'The unique identifier of the Figma file that contains the component set.',
    }),
    node_id: t.String({
      description: 'The unique identifier of the component set node within the Figma file.',
    }),
    thumbnail_url: t.Optional(
      t.String({ description: 'A URL to a thumbnail image of the component set.' }),
    ),
    name: t.String({ description: 'The name of the component set.' }),
    description: t.String({
      description: 'The description of the component set as entered by the publisher.',
    }),
    created_at: t.Date({
      description: 'The UTC ISO 8601 time when the component set was created.',
    }),
    updated_at: t.Date({
      description: 'The UTC ISO 8601 time when the component set was last updated.',
    }),
    user: UserSchema,
    containing_frame: t.Optional(FrameInfoSchema),
  },
  { description: 'A node containing a set of variants of a component.' },
)

export const PublishedStyleSchema = t.Object(
  {
    key: t.String({ description: 'The unique identifier for the style' }),
    file_key: t.String({
      description: 'The unique identifier of the Figma file that contains the style.',
    }),
    node_id: t.String({ description: 'ID of the style node within the figma file' }),
    style_type: StyleTypeSchema,
    thumbnail_url: t.Optional(
      t.String({ description: 'A URL to a thumbnail image of the style.' }),
    ),
    name: t.String({ description: 'The name of the style.' }),
    description: t.String({
      description: 'The description of the style as entered by the publisher.',
    }),
    created_at: t.Date({ description: 'The UTC ISO 8601 time when the style was created.' }),
    updated_at: t.Date({ description: 'The UTC ISO 8601 time when the style was last updated.' }),
    user: UserSchema,
    sort_position: t.String({
      description: 'A user specified order number by which the style can be sorted.',
    }),
  },
  { description: 'A set of published properties that can be applied to nodes.' },
)

export const ProjectSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the project.' }),
    name: t.String({ description: 'The name of the project.' }),
  },
  { description: 'A Project can be identified by both the Project name, and the Project ID.' },
)

export const VersionSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier for version' }),
    created_at: t.Date({ description: 'The UTC ISO 8601 time at which the version was created' }),
    label: t.Union([
      t.String({ description: 'The label given to the version in the editor' }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'The description of the version as entered in the editor' }),
      t.Null(),
    ]),
    user: UserSchema,
    thumbnail_url: t.Optional(
      t.String({ description: 'A URL to a thumbnail image of the file version.' }),
    ),
  },
  { description: 'A version of a file' },
)

export const CreateFolderRequestSchema = t.Object(
  {
    name: t.String({ description: 'The name of the folder.' }),
    sharing_audience_control: t.UnionEnum(
      ['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'],
      {
        description:
          'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false, description: 'Properties for the folder to create.' },
)

export const FolderSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the folder.' }),
    name: t.String({ description: 'The name of the folder.' }),
    parent_folder_id: t.Union([
      t.String({
        description:
          "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
      }),
      t.Null(),
    ]),
    sharing_audience_control: t.Optional(
      t.UnionEnum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'], {
        description: 'The audience that can access the folder.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(t.Date({ description: 'The time at which the folder was created.' })),
  },
  {
    description:
      'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
  },
)

export const WebhookV2EventSchema = t.UnionEnum(
  [
    'PING',
    'FILE_UPDATE',
    'FILE_VERSION_UPDATE',
    'FILE_DELETE',
    'LIBRARY_PUBLISH',
    'FILE_COMMENT',
    'DEV_MODE_STATUS_UPDATE',
  ],
  {
    description: 'An enum representing the possible events that a webhook can subscribe to',
    default: undefined,
  },
)

export const WebhookV2StatusSchema = t.UnionEnum(['ACTIVE', 'PAUSED'], {
  description:
    'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
  default: undefined,
})

export const WebhookV2Schema = t.Object(
  {
    id: t.String({ description: 'The ID of the webhook' }),
    event_type: WebhookV2EventSchema,
    team_id: t.String({
      description:
        'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
      deprecated: true,
    }),
    context: t.String({
      description:
        'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
    }),
    context_id: t.String({ description: 'The ID of the context this webhook is attached to' }),
    plan_api_id: t.String({
      description: 'The plan API ID of the team or organization where this webhook was created',
    }),
    status: WebhookV2StatusSchema,
    client_id: t.Union([
      t.String({
        description: 'The client ID of the OAuth application that registered this webhook, if any',
      }),
      t.Null(),
    ]),
    passcode: t.String({
      description:
        'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
    }),
    endpoint: t.String({
      description: 'The endpoint that will be hit when the webhook is triggered',
    }),
    description: t.Union([
      t.String({
        description:
          'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
      }),
      t.Null(),
    ]),
  },
  { description: 'A description of an HTTP webhook (from Figma back to your application)' },
)

export const WebhookV2RequestInfoSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the webhook' }),
    endpoint: t.String({ description: 'The actual endpoint the request was sent to' }),
    payload: t.Object(
      {},
      { description: 'The contents of the request that was sent to the endpoint' },
    ),
    sent_at: t.Date({ description: 'UTC ISO 8601 timestamp of when the request was sent' }),
  },
  { description: 'Information regarding the request sent to a webhook endpoint' },
)

export const WebhookV2ResponseInfoSchema = t.Union([
  t.Object(
    {
      status: t.String({ description: 'HTTP status code of the response' }),
      received_at: t.Date({
        description: 'UTC ISO 8601 timestamp of when the response was received',
      }),
    },
    { description: 'Information regarding the reply sent back from a webhook endpoint' },
  ),
  t.Null(),
])

export const WebhookV2RequestSchema = t.Object(
  {
    webhook_id: t.String({ description: 'The ID of the webhook the requests were sent to' }),
    request_info: WebhookV2RequestInfoSchema,
    response_info: WebhookV2ResponseInfoSchema,
    error_msg: t.Union([
      t.String({ description: 'Error message for this request. NULL if no error occurred' }),
      t.Null(),
    ]),
  },
  { description: 'Information regarding the most recent interactions sent to a webhook endpoint' },
)

export const LibraryItemDataSchema = t.Object(
  {
    key: t.String({ description: 'Unique identifier for the library item' }),
    name: t.String({ description: 'Name of the library item' }),
  },
  {
    description:
      'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
  },
)

export const CommentFragmentSchema = t.Object(
  {
    text: t.Optional(
      t.String({ description: 'Comment text that is set if a fragment is text based' }),
    ),
    mention: t.Optional(
      t.String({ description: 'User id that is set if a fragment refers to a user mention' }),
    ),
  },
  {
    description:
      'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
  },
)

export const WebhookBasePayloadSchema = t.Object({
  passcode: t.String({
    description:
      'The passcode specified when the webhook was created, should match what was initially provided',
  }),
  timestamp: t.Date({ description: 'UTC ISO 8601 timestamp of when the event was triggered.' }),
  webhook_id: t.String({ description: 'The id of the webhook that caused the callback' }),
})

export const WebhookPingPayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({ event_type: t.Literal('PING') }),
])

export const WebhookFileUpdatePayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('FILE_UPDATE'),
    file_key: t.String({ description: 'The key of the file that was updated' }),
    file_name: t.String({ description: 'The name of the file that was updated' }),
  }),
])

export const WebhookFileDeletePayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('FILE_DELETE'),
    file_key: t.String({ description: 'The key of the file that was deleted' }),
    file_name: t.String({ description: 'The name of the file that was deleted' }),
    triggered_by: UserSchema,
  }),
])

export const WebhookFileVersionUpdatePayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('FILE_VERSION_UPDATE'),
    created_at: t.Date({ description: 'UTC ISO 8601 timestamp of when the version was created' }),
    description: t.Optional(
      t.String({ description: 'Description of the version in the version history' }),
    ),
    file_key: t.String({ description: 'The key of the file that was updated' }),
    file_name: t.String({ description: 'The name of the file that was updated' }),
    triggered_by: UserSchema,
    version_id: t.String({ description: 'ID of the published version' }),
  }),
])

export const WebhookLibraryPublishPayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('LIBRARY_PUBLISH'),
    created_components: t.Array(LibraryItemDataSchema, {
      description: 'Components that were created by the library publish',
    }),
    created_styles: t.Array(LibraryItemDataSchema, {
      description: 'Styles that were created by the library publish',
    }),
    created_variables: t.Array(LibraryItemDataSchema, {
      description: 'Variables that were created by the library publish',
    }),
    modified_components: t.Array(LibraryItemDataSchema, {
      description: 'Components that were modified by the library publish',
    }),
    modified_styles: t.Array(LibraryItemDataSchema, {
      description: 'Styles that were modified by the library publish',
    }),
    modified_variables: t.Array(LibraryItemDataSchema, {
      description: 'Variables that were modified by the library publish',
    }),
    deleted_components: t.Array(LibraryItemDataSchema, {
      description: 'Components that were deleted by the library publish',
    }),
    deleted_styles: t.Array(LibraryItemDataSchema, {
      description: 'Styles that were deleted by the library publish',
    }),
    deleted_variables: t.Array(LibraryItemDataSchema, {
      description: 'Variables that were deleted by the library publish',
    }),
    description: t.Optional(t.String({ description: 'Description of the library publish' })),
    file_key: t.String({ description: 'The key of the file that was published' }),
    file_name: t.String({ description: 'The name of the file that was published' }),
    library_item: LibraryItemDataSchema,
    triggered_by: UserSchema,
  }),
])

export const WebhookFileCommentPayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('FILE_COMMENT'),
    comment: t.Array(CommentFragmentSchema, { description: 'Contents of the comment itself' }),
    comment_id: t.String({ description: 'Unique identifier for comment' }),
    created_at: t.Date({ description: 'The UTC ISO 8601 time at which the comment was left' }),
    file_key: t.String({ description: 'The key of the file that was commented on' }),
    file_name: t.String({ description: 'The name of the file that was commented on' }),
    mentions: t.Optional(
      t.Array(UserSchema, { description: 'Users that were mentioned in the comment' }),
    ),
    triggered_by: UserSchema,
  }),
])

export const DevResourceSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of the dev resource' }),
    name: t.String({ description: 'The name of the dev resource.' }),
    url: t.String({ description: 'The URL of the dev resource.' }),
    file_key: t.String({ description: 'The file key where the dev resource belongs.' }),
    node_id: t.String({ description: 'The target node to attach the dev resource to.' }),
  },
  { description: 'A dev resource in a file' },
)

export const WebhookDevModeStatusUpdatePayloadSchema = t.Intersect([
  WebhookBasePayloadSchema,
  t.Object({
    event_type: t.Literal('DEV_MODE_STATUS_UPDATE'),
    file_key: t.String({ description: 'The key of the file that was updated' }),
    file_name: t.String({ description: 'The name of the file that was updated' }),
    node_id: t.String({
      description: 'The id of the node where the Dev Mode status changed. For example, "43:2"',
    }),
    related_links: t.Array(DevResourceSchema, {
      description: 'An array of related links that have been applied to the layer in the file',
    }),
    status: t.String({
      description: 'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"',
    }),
    triggered_by: UserSchema,
  }),
])

export const ActivityLogUserEntitySchema = t.Object(
  {
    type: t.Literal('user', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique stable id of the user.' }),
    name: t.String({ description: 'Name of the user.' }),
    email: t.String({ description: "Email associated with the user's account." }),
  },
  { description: 'A Figma user' },
)

export const LinkAccessSchema = t.UnionEnum(['view', 'edit', 'org_view', 'org_edit', 'inherit'], {
  description: 'Access policy for users who have the link to the resource.',
  default: undefined,
})

export const ActivityLogFileEntitySchema = t.Object(
  {
    type: t.Literal('file', { description: 'The type of entity.' }),
    key: t.String({ description: 'Unique identifier of the file.' }),
    name: t.String({ description: 'Name of the file.' }),
    editor_type: t.UnionEnum(['figma', 'figjam'], {
      description: 'Indicates if the object is a file on Figma Design or FigJam.',
      default: undefined,
    }),
    link_access: LinkAccessSchema,
    proto_link_access: t.UnionEnum(['view', 'org_view', 'inherit'], {
      description: "Access policy for users who have the link to the file's prototype.",
      default: undefined,
    }),
  },
  { description: 'A Figma Design or FigJam file' },
)

export const ActivityLogFileRepoEntitySchema = t.Object(
  {
    type: t.Literal('file_repo', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the file branch.' }),
    name: t.String({ description: 'Name of the file.' }),
    main_file_key: t.String({ description: 'Key of the main file.' }),
  },
  { description: 'A file branch that diverges from and can be merged back into the main file' },
)

export const ActivityLogProjectEntitySchema = t.Object(
  {
    type: t.Literal('project', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the project.' }),
    name: t.String({ description: 'Name of the project.' }),
  },
  { description: 'A project that a collection of Figma files are grouped under' },
)

export const ActivityLogTeamEntitySchema = t.Object(
  {
    type: t.Literal('team', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the team.' }),
    name: t.String({ description: 'Name of the team.' }),
  },
  { description: 'A Figma team that contains multiple users and projects' },
)

export const ActivityLogWorkspaceEntitySchema = t.Object(
  {
    type: t.Literal('workspace', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the workspace.' }),
    name: t.String({ description: 'Name of the workspace.' }),
  },
  {
    description:
      'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
  },
)

export const ActivityLogOrgEntitySchema = t.Object(
  {
    type: t.Literal('org', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the organization.' }),
    name: t.String({ description: 'Name of the organization.' }),
  },
  { description: 'A Figma organization' },
)

export const ActivityLogPluginEntitySchema = t.Object(
  {
    type: t.Literal('plugin', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the plugin.' }),
    name: t.String({ description: 'Name of the plugin.' }),
    editor_type: t.UnionEnum(['figma', 'figjam'], {
      description: 'Indicates if the object is a plugin is available on Figma Design or FigJam.',
      default: undefined,
    }),
  },
  { description: 'A Figma plugin' },
)

export const ActivityLogWidgetEntitySchema = t.Object(
  {
    type: t.Literal('widget', { description: 'The type of entity.' }),
    id: t.String({ description: 'Unique identifier of the widget.' }),
    name: t.String({ description: 'Name of the widget.' }),
    editor_type: t.UnionEnum(['figma', 'figjam'], {
      description: 'Indicates if the object is a widget available on Figma Design or FigJam.',
      default: undefined,
    }),
  },
  { description: 'A Figma widget' },
)

export const ActivityLogSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the event.' }),
    timestamp: t.Number({
      description: 'The timestamp of the event in seconds since the Unix epoch.',
    }),
    actor: t.Union([
      t.Object(
        {
          type: t.Optional(t.Literal('user', { description: 'The type of the user.' })),
          id: t.Optional(t.String({ description: 'The ID of the user.' })),
          name: t.String({
            description:
              'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
          }),
          email: t.Optional(t.String({ description: 'The email of the user.' })),
        },
        { description: 'The user who performed the action.' },
      ),
      t.Null(),
    ]),
    action: t.Object(
      {
        type: t.String({ description: 'The type of the action.' }),
        details: t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata of the action. Each action type supports its own metadata attributes.',
            },
          ),
          t.Null(),
        ]),
      },
      { description: 'The task or activity the actor performed.' },
    ),
    entity: t.Union(
      [
        ActivityLogUserEntitySchema,
        ActivityLogFileEntitySchema,
        ActivityLogFileRepoEntitySchema,
        ActivityLogProjectEntitySchema,
        ActivityLogTeamEntitySchema,
        ActivityLogWorkspaceEntitySchema,
        ActivityLogOrgEntitySchema,
        ActivityLogPluginEntitySchema,
        ActivityLogWidgetEntitySchema,
      ],
      {
        description:
          'The resource the actor took the action on. It can be a user, file, project or other resource types.',
      },
    ),
    context: t.Object(
      {
        client_name: t.Union([
          t.String({
            description: 'The third-party application that triggered the event, if applicable.',
          }),
          t.Null(),
        ]),
        ip_address: t.String({
          description: 'The IP address from of the client that sent the event request.',
        }),
        is_figma_support_team_action: t.Boolean({
          description: "If Figma's Support team triggered the event. This is either true or false.",
        }),
        org_id: t.String({ description: 'The id of the organization where the event took place.' }),
        team_id: t.Union([
          t.String({
            description:
              'The id of the team where the event took place -- if this took place in a specific team.',
          }),
          t.Null(),
        ]),
      },
      { description: 'Contextual information about the event.' },
    ),
  },
  { description: 'An event returned by the Activity Logs API.' },
)

export const DeveloperLogActionSchema = t.Object(
  {
    event_name: t.String({
      description: 'The route path (for REST API requests) or tool name (for MCP server calls).',
    }),
    event_source: t.UnionEnum(['rest_api', 'mcp_server'], {
      description: 'The source of the event.',
      default: undefined,
    }),
  },
  { description: 'The API endpoint or tool that was called.' },
)

export const DeveloperLogActorSchema = t.Object(
  {
    user_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        t.Null(),
      ]),
    ),
    user_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        t.Null(),
      ]),
    ),
    user_email: t.Optional(
      t.Union([
        t.String({
          description:
            'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        t.Null(),
      ]),
    ),
    token_name: t.String({
      description: 'The name of the token, or the OAuth app name for OAuth tokens.',
    }),
    token_type: t.UnionEnum(['developer_token', 'plan_access_token', 'oauth_token'], {
      description: 'The type of token used for authentication.',
      default: undefined,
    }),
  },
  { description: 'The token used and associated user for the request.' },
)

export const DeveloperLogResourceSchema = t.Object(
  {
    id_or_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.Union([t.Literal('file'), t.Literal('team'), t.Literal('project'), t.Null()], {
          description:
            'The type of resource; null for requests without an associated resource (e.g. activity logs).',
        }),
        t.Null(),
      ]),
    ),
    org_id: t.String({
      description:
        'The ID of the organization associated with the request (e.g. that owns the resource).',
    }),
  },
  { description: 'The resource accessed by the request.' },
)

export const DeveloperLogContextSchema = t.Object(
  {
    ip_address: t.String({ description: 'The IP address of the client that made the request.' }),
    city: t.Optional(
      t.Union([t.String({ description: 'The city of the client, if available.' }), t.Null()]),
    ),
    country_region: t.Optional(
      t.Union([t.String({ description: 'The region of the client, if available.' }), t.Null()]),
    ),
    country: t.Optional(
      t.Union([t.String({ description: 'The country of the client, if available.' }), t.Null()]),
    ),
  },
  { description: 'Context about the request.' },
)

export const DeveloperLogSchema = t.Object(
  {
    uuid: t.String({ description: 'The unique identifier of the log entry.' }),
    timestamp: t.String({ description: 'The ISO 8601 timestamp of when the request was made.' }),
    action: DeveloperLogActionSchema,
    actor: DeveloperLogActorSchema,
    resource: DeveloperLogResourceSchema,
    context: DeveloperLogContextSchema,
  },
  {
    description:
      'A log entry from the Developer Log, representing a REST API or MCP server request.',
  },
)

export const AiUsageDailyRowSchema = t.Object(
  {
    plan_id: t.String({ description: 'The id of the plan the usage belongs to.' }),
    user_id: t.String({ description: 'The id of the Figma user that consumed the credits.' }),
    user_email: t.Optional(
      t.Union([
        t.String({
          description:
            "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
        }),
        t.Null(),
      ]),
    ),
    day: t.String({
      description: 'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
    }),
    editor_type: t.UnionEnum(
      ['design', 'figjam', 'slides', 'sites', 'buzz', 'make', 'not_applicable'],
      {
        description:
          'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
        default: undefined,
      },
    ),
    seat_credits_sum: t.Integer({
      maximum: 9007199254740991,
      description:
        'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
    }),
    plan_credits_sum: t.Integer({
      maximum: 9007199254740991,
      description:
        'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
    }),
    workspace_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        }),
        t.Null(),
      ]),
    ),
    workspace_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        }),
        t.Null(),
      ]),
    ),
    team_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
        }),
        t.Null(),
      ]),
    ),
    team_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
        }),
        t.Null(),
      ]),
    ),
    license_group_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        }),
        t.Null(),
      ]),
    ),
    license_group_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        }),
        t.Null(),
      ]),
    ),
    metering_period_start: t.String({
      description:
        'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
    }),
    metering_period_end: t.String({
      description:
        'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
    }),
  },
  { description: 'A single per-user, per-day AI credit usage aggregate for the plan.' },
)

export const PaymentStatusSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNPAID', 'PAID', 'TRIAL'], {
        description:
          'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
        default: undefined,
      }),
    ),
  },
  { description: "An object describing the user's payment status." },
)

export const PaymentInformationSchema = t.Object(
  {
    user_id: t.String({
      description:
        'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
    }),
    resource_id: t.String({
      description:
        'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
    }),
    resource_type: t.UnionEnum(['PLUGIN', 'WIDGET', 'COMMUNITY_FILE'], {
      description: 'The type of the resource.',
      default: undefined,
    }),
    payment_status: PaymentStatusSchema,
    date_of_purchase: t.Optional(
      t.Date({
        description:
          'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
      }),
    ),
  },
  {
    description:
      "An object describing a user's payment information for a plugin, widget, or Community file.",
  },
)

export const VariableScopeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
    default: undefined,
  },
)

export const VariableCodeSyntaxSchema = t.Object(
  { WEB: t.Optional(t.String()), ANDROID: t.Optional(t.String()), iOS: t.Optional(t.String()) },
  {
    description:
      'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
  },
)

export const VariableComposedColorSchema = t.Union(
  [
    t.Object({ color: t.Union([RGBSchema, RGBASchema]), opacity: VariableAliasSchema }),
    t.Object({ color: VariableAliasSchema, opacity: t.Union([t.Number(), VariableAliasSchema]) }),
  ],
  { description: 'A color with an independently authored opacity.' },
)

export const VariableValueSchema = t.Union(
  [
    t.Boolean(),
    t.Number(),
    t.String(),
    RGBSchema,
    RGBASchema,
    VariableAliasSchema,
    VariableComposedColorSchema,
    t.Null(),
  ],
  {
    description:
      "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  },
)

export const LocalVariableCollectionSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of this variable collection.' }),
    name: t.String({ description: 'The name of this variable collection.' }),
    key: t.String({ description: 'The key of this variable collection.' }),
    modes: t.Array(
      t.Object({
        modeId: t.String({ description: 'The unique identifier of this mode.' }),
        parentModeId: t.Optional(
          t.String({
            description:
              "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
          }),
        ),
        name: t.String({ description: 'The name of this mode.' }),
      }),
      { description: 'The modes of this variable collection.' },
    ),
    defaultModeId: t.String({ description: 'The id of the default mode.' }),
    remote: t.Boolean({ description: 'Whether this variable collection is remote.' }),
    isExtension: t.Optional(
      t.Boolean({
        description:
          'Whether this variable collection is an extension of another variable collection.',
      }),
    ),
    parentVariableCollectionId: t.Optional(
      t.String({
        description:
          'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
      }),
    ),
    rootVariableCollectionId: t.Optional(
      t.String({
        description:
          "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
      }),
    ),
    variableOverrides: t.Optional(
      t.Record(t.String(), t.Record(t.String(), VariableValueSchema), {
        description:
          'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
      }),
    ),
    hiddenFromPublishing: t.Boolean({
      description:
        'Whether this variable collection is hidden when publishing the current file as a library.',
      default: false,
    }),
    variableIds: t.Array(t.String(), {
      description:
        'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
    }),
  },
  { description: 'A grouping of related Variable objects each with the same modes.' },
)

export const LocalVariableSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of this variable.' }),
    name: t.String({ description: 'The name of this variable.' }),
    key: t.String({ description: 'The key of this variable.' }),
    variableCollectionId: t.String({
      description: 'The id of the variable collection that contains this variable.',
    }),
    resolvedType: VariableResolvedDataTypeSchema,
    valuesByMode: t.Record(
      t.String(),
      t.Union([
        t.Boolean(),
        t.Number(),
        t.String(),
        RGBASchema,
        VariableAliasSchema,
        VariableComposedColorSchema,
      ]),
      { description: 'The values for each mode of this variable.' },
    ),
    remote: t.Boolean({ description: 'Whether this variable is remote.' }),
    description: t.String({ description: 'The description of this variable.' }),
    hiddenFromPublishing: t.Boolean({
      description:
        'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
    }),
    scopes: t.Array(VariableScopeSchema, {
      description:
        'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
    }),
    codeSyntax: VariableCodeSyntaxSchema,
    deletedButReferenced: t.Optional(
      t.Boolean({
        description:
          'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
        default: false,
      }),
    ),
  },
  {
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  },
)

export const PublishedVariableCollectionSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of this variable collection.' }),
    subscribed_id: t.String({
      description:
        'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
    }),
    name: t.String({ description: 'The name of this variable collection.' }),
    key: t.String({ description: 'The key of this variable collection.' }),
    updatedAt: t.Date({
      description:
        'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
    }),
  },
  { description: 'A grouping of related Variable objects each with the same modes.' },
)

export const PublishedVariableSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of this variable.' }),
    subscribed_id: t.String({
      description:
        'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
    }),
    name: t.String({ description: 'The name of this variable.' }),
    key: t.String({ description: 'The key of this variable.' }),
    variableCollectionId: t.String({
      description: 'The id of the variable collection that contains this variable.',
    }),
    resolvedDataType: VariableResolvedDataTypeSchema,
    updatedAt: t.Date({
      description: 'The UTC ISO 8601 time at which the variable was last updated.',
    }),
  },
  {
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  },
)

export const VariableCollectionCreateSchema = t.Object(
  {
    action: t.Literal('CREATE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: t.Optional(t.String({ description: 'A temporary id for this variable collection.' })),
    name: t.String({ description: 'The name of this variable collection.' }),
    initialModeId: t.Optional(
      t.String({
        description:
          'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
      }),
    ),
    hiddenFromPublishing: t.Optional(
      t.Boolean({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    parentVariableCollectionId: t.Optional(
      t.String({
        description:
          'The id of the parent variable collection that this variable collection is extending from.',
      }),
    ),
    initialModeIdToParentModeIdMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
      }),
    ),
  },
  { description: 'An object that contains details about creating a `VariableCollection`.' },
)

export const VariableCollectionUpdateSchema = t.Object(
  {
    action: t.Literal('UPDATE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: t.String({ description: 'The id of the variable collection to update.' }),
    name: t.Optional(t.String({ description: 'The name of this variable collection.' })),
    hiddenFromPublishing: t.Optional(
      t.Boolean({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
  },
  { description: 'An object that contains details about updating a `VariableCollection`.' },
)

export const VariableCollectionDeleteSchema = t.Object(
  {
    action: t.Literal('DELETE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: t.String({ description: 'The id of the variable collection to delete.' }),
  },
  { description: 'An object that contains details about deleting a `VariableCollection`.' },
)

export const VariableCollectionChangeSchema = t.Union([
  VariableCollectionCreateSchema,
  VariableCollectionUpdateSchema,
  VariableCollectionDeleteSchema,
])

export const VariableModeCreateSchema = t.Object(
  {
    action: t.Literal('CREATE', { description: 'The action to perform for the variable mode.' }),
    id: t.Optional(t.String({ description: 'A temporary id for this variable mode.' })),
    name: t.String({ description: 'The name of this variable mode.' }),
    variableCollectionId: t.String({
      description:
        'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
    }),
  },
  { description: 'An object that contains details about creating a `VariableMode`.' },
)

export const VariableModeUpdateSchema = t.Object(
  {
    action: t.Literal('UPDATE', { description: 'The action to perform for the variable mode.' }),
    id: t.String({ description: 'The id of the variable mode to update.' }),
    name: t.Optional(t.String({ description: 'The name of this variable mode.' })),
    variableCollectionId: t.String({
      description:
        'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
    }),
  },
  { description: 'An object that contains details about updating a `VariableMode`.' },
)

export const VariableModeDeleteSchema = t.Object(
  {
    action: t.Literal('DELETE', { description: 'The action to perform for the variable mode.' }),
    id: t.String({
      description:
        'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
    }),
  },
  { description: 'An object that contains details about deleting a `VariableMode`.' },
)

export const VariableModeChangeSchema = t.Union([
  VariableModeCreateSchema,
  VariableModeUpdateSchema,
  VariableModeDeleteSchema,
])

export const VariableCreateSchema = t.Object(
  {
    action: t.Literal('CREATE', { description: 'The action to perform for the variable.' }),
    id: t.Optional(t.String({ description: 'A temporary id for this variable.' })),
    name: t.String({ description: 'The name of this variable.' }),
    variableCollectionId: t.String({
      description:
        'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
    }),
    resolvedType: VariableResolvedDataTypeSchema,
    description: t.Optional(t.String({ description: 'The description of this variable.' })),
    hiddenFromPublishing: t.Optional(
      t.Boolean({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    scopes: t.Optional(
      t.Array(VariableScopeSchema, {
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      }),
    ),
    codeSyntax: t.Optional(VariableCodeSyntaxSchema),
  },
  { description: 'An object that contains details about creating a `Variable`.' },
)

export const VariableUpdateSchema = t.Object(
  {
    action: t.Literal('UPDATE', { description: 'The action to perform for the variable.' }),
    id: t.String({ description: 'The id of the variable to update.' }),
    name: t.Optional(t.String({ description: 'The name of this variable.' })),
    description: t.Optional(t.String({ description: 'The description of this variable.' })),
    hiddenFromPublishing: t.Optional(
      t.Boolean({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    scopes: t.Optional(
      t.Array(VariableScopeSchema, {
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      }),
    ),
    codeSyntax: t.Optional(VariableCodeSyntaxSchema),
  },
  { description: 'An object that contains details about updating a `Variable`.' },
)

export const VariableDeleteSchema = t.Object(
  {
    action: t.Literal('DELETE', { description: 'The action to perform for the variable.' }),
    id: t.String({ description: 'The id of the variable to delete.' }),
  },
  { description: 'An object that contains details about deleting a `Variable`.' },
)

export const VariableChangeSchema = t.Union([
  VariableCreateSchema,
  VariableUpdateSchema,
  VariableDeleteSchema,
])

export const VariableModeValueSchema = t.Object(
  {
    variableId: t.String({
      description: 'The target variable. You can use the temporary id of a variable.',
    }),
    modeId: t.String({
      description:
        'Must correspond to a mode in the variable collection that contains the target variable.',
    }),
    value: VariableValueSchema,
  },
  {
    description:
      'An object that represents a value for a given mode of a variable. All properties are required.',
  },
)

export const LibraryAnalyticsComponentActionsByAssetSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    component_key: t.String({ description: 'Unique, stable id of the component.' }),
    component_name: t.String({ description: 'Name of the component.' }),
    component_set_key: t.Optional(
      t.String({
        description: 'Unique, stable id of the component set that this component belongs to.',
      }),
    ),
    component_set_name: t.Optional(
      t.String({ description: 'Name of the component set that this component belongs to.' }),
    ),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics component actions data broken down by asset.' },
)

export const LibraryAnalyticsComponentActionsByTeamSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: t.String({ description: 'The name of the team using the library.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics action data broken down by team.' },
)

export const LibraryAnalyticsComponentUsagesByAssetSchema = t.Object(
  {
    component_key: t.String({ description: 'Unique, stable id of the component.' }),
    component_name: t.String({ description: 'Name of the component.' }),
    component_set_key: t.Optional(
      t.String({
        description: 'Unique, stable id of the component set that this component belongs to.',
      }),
    ),
    component_set_name: t.Optional(
      t.String({ description: 'Name of the component set that this component belongs to.' }),
    ),
    usages: t.Number({
      description: 'The number of instances of the component within the organization.',
    }),
    teams_using: t.Number({
      description: 'The number of teams using the component within the organization.',
    }),
    files_using: t.Number({
      description: 'The number of files using the component within the organization.',
    }),
  },
  { description: 'Library analytics component usage data broken down by component.' },
)

export const LibraryAnalyticsComponentUsagesByFileSchema = t.Object(
  {
    file_name: t.String({ description: 'The name of the file using the library.' }),
    team_name: t.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: t.Number({
      description: 'The number of component instances from the library used within the file.',
    }),
  },
  { description: 'Library analytics component usage data broken down by file.' },
)

export const LibraryAnalyticsStyleActionsByAssetSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    style_key: t.String({ description: 'Unique, stable id of the style.' }),
    style_name: t.String({ description: 'The name of the style.' }),
    style_type: t.String({ description: 'The type of the style.' }),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics style actions data broken down by asset.' },
)

export const LibraryAnalyticsStyleActionsByTeamSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: t.String({ description: 'The name of the team using the library.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics style action data broken down by team.' },
)

export const LibraryAnalyticsStyleUsagesByAssetSchema = t.Object(
  {
    style_key: t.String({ description: 'Unique, stable id of the style.' }),
    style_name: t.String({ description: 'The name of the style.' }),
    style_type: t.String({ description: 'The type of the style.' }),
    usages: t.Number({ description: 'The number of usages of the style within the organization.' }),
    teams_using: t.Number({
      description: 'The number of teams using the style within the organization.',
    }),
    files_using: t.Number({
      description: 'The number of files using the style within the organization.',
    }),
  },
  { description: 'Library analytics style usage data broken down by component.' },
)

export const LibraryAnalyticsStyleUsagesByFileSchema = t.Object(
  {
    file_name: t.String({ description: 'The name of the file using the library.' }),
    team_name: t.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: t.Number({
      description: 'The number of times styles from this library are used within the file.',
    }),
  },
  { description: 'Library analytics style usage data broken down by file.' },
)

export const LibraryAnalyticsVariableActionsByAssetSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    variable_key: t.String({ description: 'Unique, stable id of the variable.' }),
    variable_name: t.String({ description: 'The name of the variable.' }),
    variable_type: t.String({ description: 'The type of the variable.' }),
    collection_key: t.String({
      description: 'Unique, stable id of the collection the variable belongs to.',
    }),
    collection_name: t.String({
      description: 'The name of the collection the variable belongs to.',
    }),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics variable actions data broken down by asset.' },
)

export const LibraryAnalyticsVariableActionsByTeamSchema = t.Object(
  {
    week: t.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: t.String({ description: 'The name of the team using the library.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: t.Number({ description: 'The number of detach events for this period.' }),
    insertions: t.Number({ description: 'The number of insertion events for this period.' }),
  },
  { description: 'Library analytics variable action data broken down by team.' },
)

export const LibraryAnalyticsVariableUsagesByAssetSchema = t.Object(
  {
    variable_key: t.String({ description: 'Unique, stable id of the variable.' }),
    variable_name: t.String({ description: 'The name of the variable.' }),
    variable_type: t.String({ description: 'The type of the variable.' }),
    collection_key: t.String({
      description: 'Unique, stable id of the collection the variable belongs to.',
    }),
    collection_name: t.String({
      description: 'The name of the collection the variable belongs to.',
    }),
    usages: t.Number({
      description: 'The number of usages of the variable within the organization.',
    }),
    teams_using: t.Number({
      description: 'The number of teams using the variable within the organization.',
    }),
    files_using: t.Number({
      description: 'The number of files using the variable within the organization.',
    }),
  },
  { description: 'Library analytics variable usage data broken down by component.' },
)

export const LibraryAnalyticsVariableUsagesByFileSchema = t.Object(
  {
    file_name: t.String({ description: 'The name of the file using the library.' }),
    team_name: t.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: t.Optional(
      t.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: t.Number({
      description: 'The number of times variables from this library are used within the file.',
    }),
  },
  { description: 'Library analytics variable usage data broken down by file.' },
)

export const ResponsePaginationSchema = t.Object(
  {
    prev_page: t.Optional(
      t.String({ description: 'A URL that calls the previous page of the response.' }),
    ),
    next_page: t.Optional(
      t.String({ description: 'A URL that calls the next page of the response.' }),
    ),
  },
  {
    description:
      'If pagination is needed due to the length of the response, identifies the next and previous pages.',
  },
)

export const ResponseCursorSchema = t.Object(
  { before: t.Optional(t.Number()), after: t.Optional(t.Number()) },
  { description: 'Pagination cursor' },
)

export const ErrorResponsePayloadWithErrMessageSchema = t.Object(
  {
    status: t.Number({ description: 'Status code' }),
    err: t.String({ description: 'A string describing the error' }),
  },
  { description: 'A response indicating an error occurred.' },
)

export const ErrorResponsePayloadWithErrorBooleanSchema = t.Object(
  {
    error: t.Literal(true, { description: 'For erroneous requests, this value is always `true`.' }),
    status: t.Number({ description: 'Status code' }),
    message: t.String({ description: 'A string describing the error' }),
  },
  { description: 'A response indicating an error occurred.' },
)

export const RoleSchema = t.UnionEnum(['owner', 'editor', 'viewer'], {
  description: 'The role of the user making the API request in relation to the resource.',
  default: undefined,
})

export const CreateTeamRequestSchema = t.Object(
  {
    name: t.String({ description: 'The name of the team.' }),
    description: t.Optional(
      t.Union([t.String({ description: 'A description of the team.' }), t.Null()]),
    ),
    sharing_audience_control: t.UnionEnum(
      ['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit'],
      {
        description:
          'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
        default: undefined,
      },
    ),
    org_discoverability: t.Optional(
      t.Union([
        t.Union([t.Literal('hidden'), t.Literal('discoverable'), t.Null()], {
          description:
            'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
        }),
        t.Null(),
      ]),
    ),
    workspace_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The workspace in which to create the team. Required for workspace audiences.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Properties for the team to create.' },
)

export const InviteTeamMembersRequestSchema = t.Object(
  {
    emails: t.Array(t.String({ format: 'email' }), {
      minItems: 1,
      maxItems: 99,
      description: 'The email addresses to invite.',
    }),
    role: t.UnionEnum(['viewer', 'editor', 'admin'], {
      description: 'The role to grant each invited member. Existing roles are never downgraded.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description: 'Members to invite to a team and the role to assign them.',
  },
)

export const TeamSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the team.' }),
    name: t.String({ description: 'The name of the team.' }),
    description: t.Union([t.String({ description: 'A description of the team.' }), t.Null()]),
    sharing_audience_control: t.UnionEnum(
      ['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit'],
      { description: 'The audience that can discover and join the team.', default: undefined },
    ),
    org_discoverability: t.Union([
      t.Union([t.Literal('hidden'), t.Literal('discoverable'), t.Null()], {
        description: 'Whether organization members can discover an invite-only team.',
      }),
      t.Null(),
    ]),
    workspace_id: t.Union([
      t.String({ description: 'The workspace containing the team.' }),
      t.Null(),
    ]),
    owner_user_id: t.Union([
      t.String({ description: 'The ID of the user who owns the team.' }),
      t.Null(),
    ]),
    created_at: t.Date({ description: 'The time at which the team was created.' }),
  },
  { description: 'A Figma team.' },
)
