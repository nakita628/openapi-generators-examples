import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const VariableAliasSchema = Type.Object(
  {
    type: Type.Literal('VARIABLE_ALIAS'),
    id: Type.String({
      description:
        'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
    }),
  },
  { ref: 'VariableAlias', description: 'Contains a variable alias' },
)

export type VariableAlias = Static<typeof VariableAliasSchema>

export const IsLayerTraitSchema = Type.Object(
  {
    id: Type.String({
      description: 'A string uniquely identifying this node within the document.',
    }),
    name: Type.String({ description: 'The name given to the node by the user in the tool.' }),
    type: Type.String({ description: 'The type of the node' }),
    visible: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the node is visible on the canvas.',
        default: true,
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description: 'If true, layer is locked and cannot be edited',
        default: false,
      }),
    ),
    isFixed: Type.Optional(
      Type.Boolean({
        description: 'Whether the layer is fixed while the parent is scrolling',
        deprecated: true,
        default: false,
      }),
    ),
    scrollBehavior: Type.Optional(
      Type.Union([Type.Literal('SCROLLS'), Type.Literal('FIXED'), Type.Literal('STICKY_SCROLLS')], {
        description: 'How layer should be treated when the frame is resized',
        default: 'SCROLLS',
      }),
    ),
    rotation: Type.Optional(
      Type.Number({ description: 'The rotation of the node, if not 0.', default: 0 }),
    ),
    componentPropertyReferences: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
      }),
    ),
    pluginData: Type.Optional(
      Type.Any({
        description:
          'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
      }),
    ),
    sharedPluginData: Type.Optional(
      Type.Any({
        description:
          'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
      }),
    ),
    boundVariables: Type.Optional(
      Type.Object(
        {
          size: Type.Optional(
            Type.Object({
              x: Type.Optional(VariableAliasSchema),
              y: Type.Optional(VariableAliasSchema),
            }),
          ),
          individualStrokeWeights: Type.Optional(
            Type.Object({
              top: Type.Optional(VariableAliasSchema),
              bottom: Type.Optional(VariableAliasSchema),
              left: Type.Optional(VariableAliasSchema),
              right: Type.Optional(VariableAliasSchema),
            }),
          ),
          characters: Type.Optional(VariableAliasSchema),
          itemSpacing: Type.Optional(VariableAliasSchema),
          paddingLeft: Type.Optional(VariableAliasSchema),
          paddingRight: Type.Optional(VariableAliasSchema),
          paddingTop: Type.Optional(VariableAliasSchema),
          paddingBottom: Type.Optional(VariableAliasSchema),
          visible: Type.Optional(VariableAliasSchema),
          topLeftRadius: Type.Optional(VariableAliasSchema),
          topRightRadius: Type.Optional(VariableAliasSchema),
          bottomLeftRadius: Type.Optional(VariableAliasSchema),
          bottomRightRadius: Type.Optional(VariableAliasSchema),
          minWidth: Type.Optional(VariableAliasSchema),
          maxWidth: Type.Optional(VariableAliasSchema),
          minHeight: Type.Optional(VariableAliasSchema),
          maxHeight: Type.Optional(VariableAliasSchema),
          counterAxisSpacing: Type.Optional(VariableAliasSchema),
          opacity: Type.Optional(VariableAliasSchema),
          fontFamily: Type.Optional(Type.Array(VariableAliasSchema)),
          fontSize: Type.Optional(Type.Array(VariableAliasSchema)),
          fontStyle: Type.Optional(Type.Array(VariableAliasSchema)),
          fontWeight: Type.Optional(Type.Array(VariableAliasSchema)),
          letterSpacing: Type.Optional(Type.Array(VariableAliasSchema)),
          lineHeight: Type.Optional(Type.Array(VariableAliasSchema)),
          paragraphSpacing: Type.Optional(Type.Array(VariableAliasSchema)),
          paragraphIndent: Type.Optional(Type.Array(VariableAliasSchema)),
          fills: Type.Optional(Type.Array(VariableAliasSchema)),
          strokes: Type.Optional(Type.Array(VariableAliasSchema)),
          componentProperties: Type.Optional(Type.Record(Type.String(), VariableAliasSchema)),
          textRangeFills: Type.Optional(Type.Array(VariableAliasSchema)),
          effects: Type.Optional(Type.Array(VariableAliasSchema)),
          layoutGrids: Type.Optional(Type.Array(VariableAliasSchema)),
          rectangleCornerRadii: Type.Optional(
            Type.Object({
              RECTANGLE_TOP_LEFT_CORNER_RADIUS: Type.Optional(VariableAliasSchema),
              RECTANGLE_TOP_RIGHT_CORNER_RADIUS: Type.Optional(VariableAliasSchema),
              RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS: Type.Optional(VariableAliasSchema),
              RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS: Type.Optional(VariableAliasSchema),
            }),
          ),
        },
        {
          description:
            'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
        },
      ),
    ),
    explicitVariableModes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
      }),
    ),
  },
  { ref: 'IsLayerTrait' },
)

export type IsLayerTrait = Static<typeof IsLayerTraitSchema>

export const BlendModeSchema = Type.Union(
  [
    Type.Literal('PASS_THROUGH'),
    Type.Literal('NORMAL'),
    Type.Literal('DARKEN'),
    Type.Literal('MULTIPLY'),
    Type.Literal('LINEAR_BURN'),
    Type.Literal('COLOR_BURN'),
    Type.Literal('LIGHTEN'),
    Type.Literal('SCREEN'),
    Type.Literal('LINEAR_DODGE'),
    Type.Literal('COLOR_DODGE'),
    Type.Literal('OVERLAY'),
    Type.Literal('SOFT_LIGHT'),
    Type.Literal('HARD_LIGHT'),
    Type.Literal('DIFFERENCE'),
    Type.Literal('EXCLUSION'),
    Type.Literal('HUE'),
    Type.Literal('SATURATION'),
    Type.Literal('COLOR'),
    Type.Literal('LUMINOSITY'),
  ],
  {
    ref: 'BlendMode',
    description:
      'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
  },
)

export type BlendMode = Static<typeof BlendModeSchema>

export const HasBlendModeAndOpacityTraitSchema = Type.Object(
  {
    blendMode: BlendModeSchema,
    opacity: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Opacity of the node', default: 1 }),
    ),
  },
  { ref: 'HasBlendModeAndOpacityTrait' },
)

export type HasBlendModeAndOpacityTrait = Static<typeof HasBlendModeAndOpacityTraitSchema>

export const RectangleSchema = Type.Object(
  {
    x: Type.Number({ description: 'X coordinate of top left corner of the rectangle.' }),
    y: Type.Number({ description: 'Y coordinate of top left corner of the rectangle.' }),
    width: Type.Number({ description: 'Width of the rectangle.' }),
    height: Type.Number({ description: 'Height of the rectangle.' }),
  },
  {
    ref: 'Rectangle',
    description: 'A rectangle that expresses a bounding box in absolute coordinates.',
  },
)

export type Rectangle = Static<typeof RectangleSchema>

export const LayoutConstraintSchema = Type.Object(
  {
    vertical: Type.Union(
      [
        Type.Literal('TOP'),
        Type.Literal('BOTTOM'),
        Type.Literal('CENTER'),
        Type.Literal('TOP_BOTTOM'),
        Type.Literal('SCALE'),
      ],
      {
        description:
          'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
      },
    ),
    horizontal: Type.Union(
      [
        Type.Literal('LEFT'),
        Type.Literal('RIGHT'),
        Type.Literal('CENTER'),
        Type.Literal('LEFT_RIGHT'),
        Type.Literal('SCALE'),
      ],
      {
        description:
          'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
      },
    ),
  },
  { ref: 'LayoutConstraint', description: 'Layout constraint relative to containing Frame' },
)

export type LayoutConstraint = Static<typeof LayoutConstraintSchema>

export const TransformSchema = Type.Array(Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }), {
  ref: 'Transform',
  minItems: 2,
  maxItems: 2,
  description:
    'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
})

export type Transform = Static<typeof TransformSchema>

export const VectorSchema = Type.Object(
  {
    x: Type.Number({ description: 'X coordinate of the vector.' }),
    y: Type.Number({ description: 'Y coordinate of the vector.' }),
  },
  { ref: 'Vector', description: 'A 2d vector.' },
)

export type Vector = Static<typeof VectorSchema>

export const HasLayoutTraitSchema = Type.Object(
  {
    absoluteBoundingBox: Type.Union([RectangleSchema, Type.Null()], {
      description: 'Bounding box of the node in absolute space coordinates.',
    }),
    absoluteRenderBounds: Type.Union([RectangleSchema, Type.Null()], {
      description:
        "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
    }),
    preserveRatio: Type.Optional(
      Type.Boolean({
        description: 'Keep height and width constrained to same ratio.',
        default: false,
      }),
    ),
    constraints: Type.Optional(LayoutConstraintSchema),
    relativeTransform: Type.Optional(TransformSchema),
    size: Type.Optional(VectorSchema),
    layoutAlign: Type.Optional(
      Type.Union(
        [
          Type.Literal('INHERIT'),
          Type.Literal('STRETCH'),
          Type.Literal('MIN'),
          Type.Literal('CENTER'),
          Type.Literal('MAX'),
        ],
        {
          description:
            '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
        },
      ),
    ),
    layoutGrow: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
        default: 0,
      }),
    ),
    layoutPositioning: Type.Optional(
      Type.Union([Type.Literal('AUTO'), Type.Literal('ABSOLUTE')], {
        description:
          "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
        default: 'AUTO',
      }),
    ),
    minWidth: Type.Optional(
      Type.Number({
        description:
          'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
        default: 0,
      }),
    ),
    maxWidth: Type.Optional(
      Type.Number({
        description:
          'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
        default: 0,
      }),
    ),
    minHeight: Type.Optional(
      Type.Number({
        description:
          'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
        default: 0,
      }),
    ),
    maxHeight: Type.Optional(
      Type.Number({
        description:
          'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
        default: 0,
      }),
    ),
    layoutSizingHorizontal: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('HUG'), Type.Literal('FILL')], {
        description:
          'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      }),
    ),
    layoutSizingVertical: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('HUG'), Type.Literal('FILL')], {
        description:
          'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      }),
    ),
    gridRowCount: Type.Optional(
      Type.Number({
        description:
          'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      }),
    ),
    gridColumnCount: Type.Optional(
      Type.Number({
        description:
          'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      }),
    ),
    gridRowGap: Type.Optional(
      Type.Number({
        description:
          'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
        default: 0,
      }),
    ),
    gridColumnGap: Type.Optional(
      Type.Number({
        description:
          'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
        default: 0,
      }),
    ),
    gridColumnsSizing: Type.Optional(
      Type.String({
        description:
          'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      }),
    ),
    gridRowsSizing: Type.Optional(
      Type.String({
        description:
          'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      }),
    ),
    gridChildHorizontalAlign: Type.Optional(
      Type.Union(
        [Type.Literal('AUTO'), Type.Literal('MIN'), Type.Literal('CENTER'), Type.Literal('MAX')],
        {
          description:
            'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        },
      ),
    ),
    gridChildVerticalAlign: Type.Optional(
      Type.Union(
        [Type.Literal('AUTO'), Type.Literal('MIN'), Type.Literal('CENTER'), Type.Literal('MAX')],
        {
          description:
            'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        },
      ),
    ),
    gridRowSpan: Type.Optional(
      Type.Number({
        description:
          'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        default: 1,
      }),
    ),
    gridColumnSpan: Type.Optional(
      Type.Number({
        description:
          'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        default: 1,
      }),
    ),
    gridRowAnchorIndex: Type.Optional(
      Type.Number({
        description:
          'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        default: 0,
      }),
    ),
    gridColumnAnchorIndex: Type.Optional(
      Type.Number({
        description:
          'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
        default: 0,
      }),
    ),
  },
  { ref: 'HasLayoutTrait' },
)

export type HasLayoutTrait = Static<typeof HasLayoutTraitSchema>

export const RGBASchema = Type.Object(
  {
    r: Type.Number({ minimum: 0, maximum: 1, description: 'Red channel value, between 0 and 1.' }),
    g: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Green channel value, between 0 and 1.',
    }),
    b: Type.Number({ minimum: 0, maximum: 1, description: 'Blue channel value, between 0 and 1.' }),
    a: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Alpha channel value, between 0 and 1.',
    }),
  },
  { ref: 'RGBA', description: 'An RGBA color' },
)

export type RGBA = Static<typeof RGBASchema>

export const BasePaintSchema = Type.Object(
  {
    visible: Type.Optional(Type.Boolean({ description: 'Is the paint enabled?', default: true })),
    opacity: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
        default: 1,
      }),
    ),
    blendMode: BlendModeSchema,
  },
  { ref: 'BasePaint' },
)

export type BasePaint = Static<typeof BasePaintSchema>

export const SolidPaintSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Literal('SOLID', {
          description:
            'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
        color: RGBASchema,
        boundVariables: Type.Optional(
          Type.Object(
            { color: Type.Optional(VariableAliasSchema) },
            { description: 'The variables bound to a particular field on this paint' },
          ),
        ),
      },
      { description: 'A solid color' },
    ),
    BasePaintSchema,
  ],
  { ref: 'SolidPaint' },
)

export type SolidPaint = Static<typeof SolidPaintSchema>

export const ColorStopSchema = Type.Object(
  {
    position: Type.Number({
      description: 'Value between 0 and 1 representing position along gradient axis.',
    }),
    color: RGBASchema,
    boundVariables: Type.Optional(
      Type.Object(
        { color: Type.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular gradient stop' },
      ),
    ),
  },
  {
    ref: 'ColorStop',
    description:
      'A single color stop with its position along the gradient axis, color, and bound variables if any',
  },
)

export type ColorStop = Static<typeof ColorStopSchema>

export const GradientPaintSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Union(
          [
            Type.Literal('GRADIENT_LINEAR'),
            Type.Literal('GRADIENT_RADIAL'),
            Type.Literal('GRADIENT_ANGULAR'),
            Type.Literal('GRADIENT_DIAMOND'),
          ],
          {
            description:
              "The string literal representing the paint's type. Always check the `type` before reading other properties.",
          },
        ),
        gradientHandlePositions: Type.Array(VectorSchema, {
          description:
            'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
        }),
        gradientStops: Type.Array(ColorStopSchema, {
          description:
            'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
        }),
      },
      { description: 'A gradient' },
    ),
    BasePaintSchema,
  ],
  { ref: 'GradientPaint' },
)

export type GradientPaint = Static<typeof GradientPaintSchema>

export const ImageFiltersSchema = Type.Object(
  {
    exposure: Type.Optional(Type.Number({ default: 0 })),
    contrast: Type.Optional(Type.Number({ default: 0 })),
    saturation: Type.Optional(Type.Number({ default: 0 })),
    temperature: Type.Optional(Type.Number({ default: 0 })),
    tint: Type.Optional(Type.Number({ default: 0 })),
    highlights: Type.Optional(Type.Number({ default: 0 })),
    shadows: Type.Optional(Type.Number({ default: 0 })),
  },
  { ref: 'ImageFilters', description: 'Image filters to apply to the node.' },
)

export type ImageFilters = Static<typeof ImageFiltersSchema>

export const ImagePaintSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Literal('IMAGE', {
          description:
            'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
        scaleMode: Type.Union(
          [
            Type.Literal('FILL'),
            Type.Literal('FIT'),
            Type.Literal('TILE'),
            Type.Literal('STRETCH'),
          ],
          { description: 'Image scaling mode.' },
        ),
        imageRef: Type.String({
          description:
            'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
        }),
        imageTransform: Type.Optional(TransformSchema),
        scalingFactor: Type.Optional(
          Type.Number({
            description:
              'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
          }),
        ),
        filters: Type.Optional(ImageFiltersSchema),
        rotation: Type.Optional(
          Type.Number({ description: 'Image rotation, in degrees.', default: 0 }),
        ),
        gifRef: Type.Optional(
          Type.String({
            description:
              'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
          }),
        ),
      },
      { description: 'An image' },
    ),
    BasePaintSchema,
  ],
  { ref: 'ImagePaint' },
)

export type ImagePaint = Static<typeof ImagePaintSchema>

export const PatternPaintSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Literal('PATTERN', {
          description:
            'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
        sourceNodeId: Type.String({
          description: 'The node id of the source node for the pattern',
        }),
        tileType: Type.Union(
          [
            Type.Literal('RECTANGULAR'),
            Type.Literal('HORIZONTAL_HEXAGONAL'),
            Type.Literal('VERTICAL_HEXAGONAL'),
          ],
          { description: 'The tile type for the pattern' },
        ),
        scalingFactor: Type.Number({ description: 'The scaling factor for the pattern' }),
        spacing: VectorSchema,
        horizontalAlignment: Type.Union(
          [Type.Literal('START'), Type.Literal('CENTER'), Type.Literal('END')],
          { description: 'The horizontal alignment for the pattern' },
        ),
        verticalAlignment: Type.Union(
          [Type.Literal('START'), Type.Literal('CENTER'), Type.Literal('END')],
          { description: 'The vertical alignment for the pattern' },
        ),
      },
      { description: 'A pattern' },
    ),
    BasePaintSchema,
  ],
  { ref: 'PatternPaint' },
)

export type PatternPaint = Static<typeof PatternPaintSchema>

export const PaintSchema = Type.Union(
  [SolidPaintSchema, GradientPaintSchema, ImagePaintSchema, PatternPaintSchema],
  { ref: 'Paint' },
)

export type Paint = Static<typeof PaintSchema>

export const MinimalFillsTraitSchema = Type.Object(
  {
    fills: Type.Array(PaintSchema, { description: 'An array of fill paints applied to the node.' }),
    styles: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
      }),
    ),
  },
  { ref: 'MinimalFillsTrait' },
)

export type MinimalFillsTrait = Static<typeof MinimalFillsTraitSchema>

export const MinimalStrokesTraitSchema = Type.Object(
  {
    strokes: Type.Optional(
      Type.Array(PaintSchema, { description: 'An array of stroke paints applied to the node.' }),
    ),
    strokeWeight: Type.Optional(
      Type.Number({ description: 'The weight of strokes on the node.', default: 1 }),
    ),
    strokeAlign: Type.Optional(
      Type.Union([Type.Literal('INSIDE'), Type.Literal('OUTSIDE'), Type.Literal('CENTER')], {
        description:
          'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
      }),
    ),
    strokeJoin: Type.Optional(
      Type.Union([Type.Literal('MITER'), Type.Literal('BEVEL'), Type.Literal('ROUND')], {
        description:
          'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
        default: 'MITER',
      }),
    ),
    strokeDashes: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
      }),
    ),
  },
  { ref: 'MinimalStrokesTrait' },
)

export type MinimalStrokesTrait = Static<typeof MinimalStrokesTraitSchema>

export const PaintOverrideSchema = Type.Object(
  {
    fills: Type.Optional(Type.Array(PaintSchema, { description: 'Paints applied to characters.' })),
    inheritFillStyleId: Type.Optional(
      Type.String({ description: 'ID of style node, if any, that this inherits fill data from.' }),
    ),
  },
  { ref: 'PaintOverride', description: 'Paint metadata to override default paints.' },
)

export type PaintOverride = Static<typeof PaintOverrideSchema>

export const PathSchema = Type.Object(
  {
    path: Type.String({
      description: 'A series of path commands that encodes how to draw the path.',
    }),
    windingRule: Type.Union([Type.Literal('NONZERO'), Type.Literal('EVENODD')], {
      description:
        'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
    }),
    overrideID: Type.Optional(
      Type.Number({
        description:
          'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
      }),
    ),
  },
  { ref: 'Path', description: 'Defines a single path' },
)

export type Path = Static<typeof PathSchema>

export const HasGeometryTraitSchema = Type.Intersect(
  [
    MinimalFillsTraitSchema,
    MinimalStrokesTraitSchema,
    Type.Object({
      fillOverrideTable: Type.Optional(
        Type.Record(Type.String(), Type.Union([PaintOverrideSchema, Type.Null()]), {
          description:
            'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
        }),
      ),
      fillGeometry: Type.Optional(
        Type.Array(PathSchema, {
          description:
            'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
        }),
      ),
      strokeGeometry: Type.Optional(
        Type.Array(PathSchema, {
          description:
            'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
        }),
      ),
      strokeCap: Type.Optional(
        Type.Union(
          [
            Type.Literal('NONE'),
            Type.Literal('ROUND'),
            Type.Literal('SQUARE'),
            Type.Literal('LINE_ARROW'),
            Type.Literal('TRIANGLE_ARROW'),
            Type.Literal('DIAMOND_FILLED'),
            Type.Literal('CIRCLE_FILLED'),
            Type.Literal('TRIANGLE_FILLED'),
            Type.Literal('WASHI_TAPE_1'),
            Type.Literal('WASHI_TAPE_2'),
            Type.Literal('WASHI_TAPE_3'),
            Type.Literal('WASHI_TAPE_4'),
            Type.Literal('WASHI_TAPE_5'),
            Type.Literal('WASHI_TAPE_6'),
          ],
          {
            description: 'A string enum describing the end caps of vector paths.',
            default: 'NONE',
          },
        ),
      ),
      strokeMiterAngle: Type.Optional(
        Type.Number({
          description:
            'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
          default: 28.96,
        }),
      ),
    }),
  ],
  { ref: 'HasGeometryTrait' },
)

export type HasGeometryTrait = Static<typeof HasGeometryTraitSchema>

export const ConstraintSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('SCALE'), Type.Literal('WIDTH'), Type.Literal('HEIGHT')], {
      description:
        'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
    }),
    value: Type.Number({ description: 'See type property for effect of this field.' }),
  },
  { ref: 'Constraint', description: 'Sizing constraint for exports.' },
)

export type Constraint = Static<typeof ConstraintSchema>

export const ExportSettingSchema = Type.Object(
  {
    suffix: Type.String(),
    format: Type.Union([
      Type.Literal('JPG'),
      Type.Literal('PNG'),
      Type.Literal('SVG'),
      Type.Literal('PDF'),
    ]),
    constraint: ConstraintSchema,
  },
  { ref: 'ExportSetting', description: 'An export setting.' },
)

export type ExportSetting = Static<typeof ExportSettingSchema>

export const HasExportSettingsTraitSchema = Type.Object(
  {
    exportSettings: Type.Optional(
      Type.Array(ExportSettingSchema, {
        description: 'An array of export settings representing images to export from the node.',
      }),
    ),
  },
  { ref: 'HasExportSettingsTrait' },
)

export type HasExportSettingsTrait = Static<typeof HasExportSettingsTraitSchema>

export const BaseShadowEffectSchema = Type.Object(
  {
    color: RGBASchema,
    blendMode: BlendModeSchema,
    offset: VectorSchema,
    radius: Type.Number({
      minimum: 0,
      description: 'Radius of the blur effect (applies to shadows as well)',
    }),
    spread: Type.Optional(
      Type.Number({
        description:
          'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
        default: 0,
      }),
    ),
    visible: Type.Boolean({ description: 'Whether this shadow is visible.' }),
    boundVariables: Type.Optional(
      Type.Object(
        {
          radius: Type.Optional(VariableAliasSchema),
          spread: Type.Optional(VariableAliasSchema),
          color: Type.Optional(VariableAliasSchema),
          offsetX: Type.Optional(VariableAliasSchema),
          offsetY: Type.Optional(VariableAliasSchema),
        },
        { description: 'The variables bound to a particular field on this shadow effect' },
      ),
    ),
  },
  { ref: 'BaseShadowEffect', description: 'Base properties shared by all shadow effects' },
)

export type BaseShadowEffect = Static<typeof BaseShadowEffectSchema>

export const DropShadowEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Literal('DROP_SHADOW', {
          description:
            "A string literal representing the effect's type. Always check the type before reading other properties.",
        }),
        showShadowBehindNode: Type.Optional(
          Type.Boolean({
            description: 'Whether to show the shadow behind translucent or transparent pixels',
            default: false,
          }),
        ),
      },
      { description: 'A drop shadow effect' },
    ),
    BaseShadowEffectSchema,
  ],
  { ref: 'DropShadowEffect' },
)

export type DropShadowEffect = Static<typeof DropShadowEffectSchema>

export const InnerShadowEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('INNER_SHADOW', {
            description:
              "A string literal representing the effect's type. Always check the type before reading other properties.",
          }),
        ),
      },
      { description: 'An inner shadow effect' },
    ),
    BaseShadowEffectSchema,
  ],
  { ref: 'InnerShadowEffect' },
)

export type InnerShadowEffect = Static<typeof InnerShadowEffectSchema>

export const BaseBlurEffectSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('LAYER_BLUR'), Type.Literal('BACKGROUND_BLUR')], {
      description:
        "A string literal representing the effect's type. Always check the type before reading other properties.",
    }),
    visible: Type.Boolean({ description: 'Whether this blur is active.' }),
    radius: Type.Number({ minimum: 0, description: 'Radius of the blur effect' }),
    boundVariables: Type.Optional(
      Type.Object(
        { radius: Type.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular field on this blur effect' },
      ),
    ),
  },
  { ref: 'BaseBlurEffect', description: 'Base properties shared by all blur effects' },
)

export type BaseBlurEffect = Static<typeof BaseBlurEffectSchema>

export const NormalBlurEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        blurType: Type.Optional(
          Type.Literal('NORMAL', {
            description:
              "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
          }),
        ),
      },
      { description: 'A normal blur effect' },
    ),
    BaseBlurEffectSchema,
  ],
  { ref: 'NormalBlurEffect' },
)

export type NormalBlurEffect = Static<typeof NormalBlurEffectSchema>

export const ProgressiveBlurEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        blurType: Type.Literal('PROGRESSIVE', {
          description:
            "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
        }),
        startRadius: Type.Number({ description: 'The starting radius of the progressive blur' }),
        startOffset: VectorSchema,
        endOffset: VectorSchema,
      },
      { description: 'A progressive blur effect' },
    ),
    BaseBlurEffectSchema,
  ],
  { ref: 'ProgressiveBlurEffect' },
)

export type ProgressiveBlurEffect = Static<typeof ProgressiveBlurEffectSchema>

export const BlurEffectSchema = Type.Union([NormalBlurEffectSchema, ProgressiveBlurEffectSchema], {
  ref: 'BlurEffect',
})

export type BlurEffect = Static<typeof BlurEffectSchema>

export const TextureEffectSchema = Type.Object(
  {
    type: Type.Literal('TEXTURE', {
      description:
        "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
    }),
    visible: Type.Boolean({ description: 'Whether the texture effect is visible.' }),
    noiseSize: Type.Number({ description: 'The size of the texture effect' }),
    radius: Type.Number({ description: 'The radius of the texture effect' }),
    clipToShape: Type.Boolean({ description: 'Whether the texture is clipped to the shape' }),
  },
  { ref: 'TextureEffect', description: 'A texture effect' },
)

export type TextureEffect = Static<typeof TextureEffectSchema>

export const BaseNoiseEffectSchema = Type.Object(
  {
    type: Type.Literal('NOISE', {
      description:
        "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
    }),
    color: RGBASchema,
    visible: Type.Boolean({ description: 'Whether the noise effect is visible.' }),
    blendMode: BlendModeSchema,
    noiseSize: Type.Number({ description: 'The size of the noise effect' }),
    density: Type.Number({ description: 'The density of the noise effect' }),
  },
  { ref: 'BaseNoiseEffect', description: 'A noise effect' },
)

export type BaseNoiseEffect = Static<typeof BaseNoiseEffectSchema>

export const MonotoneNoiseEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        noiseType: Type.Literal('MONOTONE', {
          description: "The string literal 'MONOTONE' representing the noise type.",
        }),
      },
      { description: 'A monotone noise effect' },
    ),
    BaseNoiseEffectSchema,
  ],
  { ref: 'MonotoneNoiseEffect' },
)

export type MonotoneNoiseEffect = Static<typeof MonotoneNoiseEffectSchema>

export const MultitoneNoiseEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        noiseType: Type.Literal('MULTITONE', {
          description: "The string literal 'MULTITONE' representing the noise type.",
        }),
        opacity: Type.Number({ description: 'The opacity of the noise effect' }),
      },
      { description: 'A multitone noise effect' },
    ),
    BaseNoiseEffectSchema,
  ],
  { ref: 'MultitoneNoiseEffect' },
)

export type MultitoneNoiseEffect = Static<typeof MultitoneNoiseEffectSchema>

export const DuotoneNoiseEffectSchema = Type.Intersect(
  [
    Type.Object(
      {
        noiseType: Type.Literal('DUOTONE', {
          description: "The string literal 'DUOTONE' representing the noise type.",
        }),
        secondaryColor: RGBASchema,
      },
      { description: 'A duotone noise effect' },
    ),
    BaseNoiseEffectSchema,
  ],
  { ref: 'DuotoneNoiseEffect' },
)

export type DuotoneNoiseEffect = Static<typeof DuotoneNoiseEffectSchema>

export const NoiseEffectSchema = Type.Union(
  [MonotoneNoiseEffectSchema, MultitoneNoiseEffectSchema, DuotoneNoiseEffectSchema],
  { ref: 'NoiseEffect' },
)

export type NoiseEffect = Static<typeof NoiseEffectSchema>

export const EffectSchema = Type.Union(
  [
    Type.Intersect([DropShadowEffectSchema, Type.Object({ type: Type.Literal('DROP_SHADOW') })]),
    Type.Intersect([InnerShadowEffectSchema, Type.Object({ type: Type.Literal('INNER_SHADOW') })]),
    Type.Intersect([
      BlurEffectSchema,
      Type.Object({
        type: Type.Union([Type.Literal('LAYER_BLUR'), Type.Literal('BACKGROUND_BLUR')]),
      }),
    ]),
    Type.Intersect([TextureEffectSchema, Type.Object({ type: Type.Literal('TEXTURE') })]),
    Type.Intersect([NoiseEffectSchema, Type.Object({ type: Type.Literal('NOISE') })]),
  ],
  { ref: 'Effect' },
)

export type Effect = Static<typeof EffectSchema>

export const HasEffectsTraitSchema = Type.Object(
  {
    effects: Type.Array(EffectSchema, {
      description:
        'An array of effects attached to this node (see effects section for more details)',
    }),
  },
  { ref: 'HasEffectsTrait' },
)

export type HasEffectsTrait = Static<typeof HasEffectsTraitSchema>

export const HasMaskTraitSchema = Type.Object(
  {
    isMask: Type.Optional(
      Type.Boolean({
        description: 'Does this node mask sibling nodes in front of it?',
        default: false,
      }),
    ),
    maskType: Type.Optional(
      Type.Union([Type.Literal('ALPHA'), Type.Literal('VECTOR'), Type.Literal('LUMINANCE')], {
        description:
          "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
      }),
    ),
    isMaskOutline: Type.Optional(
      Type.Boolean({
        description: 'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
        deprecated: true,
        default: false,
      }),
    ),
  },
  { ref: 'HasMaskTrait' },
)

export type HasMaskTrait = Static<typeof HasMaskTraitSchema>

export const EasingTypeSchema = Type.Union(
  [
    Type.Literal('EASE_IN'),
    Type.Literal('EASE_OUT'),
    Type.Literal('EASE_IN_AND_OUT'),
    Type.Literal('LINEAR'),
    Type.Literal('EASE_IN_BACK'),
    Type.Literal('EASE_OUT_BACK'),
    Type.Literal('EASE_IN_AND_OUT_BACK'),
    Type.Literal('CUSTOM_CUBIC_BEZIER'),
    Type.Literal('GENTLE'),
    Type.Literal('QUICK'),
    Type.Literal('BOUNCY'),
    Type.Literal('SLOW'),
    Type.Literal('CUSTOM_SPRING'),
  ],
  {
    ref: 'EasingType',
    description:
      "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
  },
)

export type EasingType = Static<typeof EasingTypeSchema>

export const AfterTimeoutTriggerSchema = Type.Object(
  { type: Type.Literal('AFTER_TIMEOUT'), timeout: Type.Number() },
  { ref: 'AfterTimeoutTrigger' },
)

export type AfterTimeoutTrigger = Static<typeof AfterTimeoutTriggerSchema>

export const OnKeyDownTriggerSchema = Type.Object(
  {
    type: Type.Literal('ON_KEY_DOWN'),
    device: Type.Union([
      Type.Literal('KEYBOARD'),
      Type.Literal('XBOX_ONE'),
      Type.Literal('PS4'),
      Type.Literal('SWITCH_PRO'),
      Type.Literal('UNKNOWN_CONTROLLER'),
    ]),
    keyCodes: Type.Array(Type.Number()),
  },
  { ref: 'OnKeyDownTrigger' },
)

export type OnKeyDownTrigger = Static<typeof OnKeyDownTriggerSchema>

export const OnMediaHitTriggerSchema = Type.Object(
  { type: Type.Literal('ON_MEDIA_HIT'), mediaHitTime: Type.Number() },
  { ref: 'OnMediaHitTrigger' },
)

export type OnMediaHitTrigger = Static<typeof OnMediaHitTriggerSchema>

export const TriggerSchema = Type.Union(
  [
    Type.Object({
      type: Type.Union([
        Type.Literal('ON_CLICK'),
        Type.Literal('ON_HOVER'),
        Type.Literal('ON_PRESS'),
        Type.Literal('ON_DRAG'),
      ]),
    }),
    AfterTimeoutTriggerSchema,
    Type.Object({
      type: Type.Union([
        Type.Literal('MOUSE_ENTER'),
        Type.Literal('MOUSE_LEAVE'),
        Type.Literal('MOUSE_UP'),
        Type.Literal('MOUSE_DOWN'),
      ]),
      delay: Type.Number(),
      deprecatedVersion: Type.Optional(
        Type.Boolean({
          description:
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
        }),
      ),
    }),
    OnKeyDownTriggerSchema,
    OnMediaHitTriggerSchema,
    Type.Object({ type: Type.Literal('ON_MEDIA_END') }),
  ],
  {
    ref: 'Trigger',
    description:
      'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  },
)

export type Trigger = Static<typeof TriggerSchema>

export const OpenURLActionSchema = Type.Object(
  { type: Type.Literal('URL'), url: Type.String() },
  { ref: 'OpenURLAction', description: 'An action that opens a URL.' },
)

export type OpenURLAction = Static<typeof OpenURLActionSchema>

export const UpdateMediaRuntimeActionSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: Type.Union([Type.String(), Type.Null()]),
        mediaAction: Type.Union([
          Type.Literal('PLAY'),
          Type.Literal('PAUSE'),
          Type.Literal('TOGGLE_PLAY_PAUSE'),
          Type.Literal('MUTE'),
          Type.Literal('UNMUTE'),
          Type.Literal('TOGGLE_MUTE_UNMUTE'),
        ]),
      },
      {
        description:
          'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        mediaAction: Type.Union([Type.Literal('SKIP_FORWARD'), Type.Literal('SKIP_BACKWARD')]),
        amountToSkip: Type.Number(),
      },
      {
        description:
          'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        mediaAction: Type.Literal('SKIP_TO'),
        newTimestamp: Type.Number(),
      },
      {
        description:
          'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
      },
    ),
  ],
  {
    ref: 'UpdateMediaRuntimeAction',
    description:
      'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  },
)

export type UpdateMediaRuntimeAction = Static<typeof UpdateMediaRuntimeActionSchema>

export const VariableDataTypeSchema = Type.Union(
  [
    Type.Literal('BOOLEAN'),
    Type.Literal('FLOAT'),
    Type.Literal('STRING'),
    Type.Literal('COLOR'),
    Type.Literal('VARIABLE_ALIAS'),
    Type.Literal('EXPRESSION'),
  ],
  {
    ref: 'VariableDataType',
    description: 'Defines the types of data a VariableData object can hold',
  },
)

export type VariableDataType = Static<typeof VariableDataTypeSchema>

export const VariableResolvedDataTypeSchema = Type.Union(
  [Type.Literal('BOOLEAN'), Type.Literal('FLOAT'), Type.Literal('STRING'), Type.Literal('COLOR')],
  {
    ref: 'VariableResolvedDataType',
    description: 'Defines the types of data a VariableData object can eventually equal',
  },
)

export type VariableResolvedDataType = Static<typeof VariableResolvedDataTypeSchema>

export const RGBSchema = Type.Object(
  {
    r: Type.Number({ minimum: 0, maximum: 1, description: 'Red channel value, between 0 and 1.' }),
    g: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Green channel value, between 0 and 1.',
    }),
    b: Type.Number({ minimum: 0, maximum: 1, description: 'Blue channel value, between 0 and 1.' }),
  },
  { ref: 'RGB', description: 'An RGB color' },
)

export type RGB = Static<typeof RGBSchema>

export const ExpressionFunctionSchema = Type.Union(
  [
    Type.Literal('ADDITION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('EQUALS'),
    Type.Literal('NOT_EQUAL'),
    Type.Literal('LESS_THAN'),
    Type.Literal('LESS_THAN_OR_EQUAL'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('GREATER_THAN_OR_EQUAL'),
    Type.Literal('AND'),
    Type.Literal('OR'),
    Type.Literal('VAR_MODE_LOOKUP'),
    Type.Literal('NEGATE'),
    Type.Literal('NOT'),
  ],
  {
    ref: 'ExpressionFunction',
    description: 'Defines the list of operators available to use in an Expression.',
  },
)

export type ExpressionFunction = Static<typeof ExpressionFunctionSchema>

export const VariableDataSchema = Type.Cyclic(
  {
    ExpressionSchema: Type.Object(
      {
        expressionFunction: ExpressionFunctionSchema,
        expressionArguments: Type.Array(Type.Ref('VariableDataSchema')),
      },
      {
        description:
          'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
      },
    ),
    VariableDataSchema: Type.Object(
      {
        type: Type.Optional(VariableDataTypeSchema),
        resolvedType: Type.Optional(VariableResolvedDataTypeSchema),
        value: Type.Optional(
          Type.Union([
            Type.Boolean(),
            Type.Number(),
            Type.String(),
            RGBSchema,
            RGBASchema,
            VariableAliasSchema,
            Type.Ref('ExpressionSchema'),
          ]),
        ),
      },
      { description: 'A value to set a variable to during prototyping.' },
    ),
  },
  'VariableDataSchema',
  { ref: 'VariableData' },
)

export type VariableData = Static<typeof VariableDataSchema>

export const ExpressionSchema = Type.Cyclic(
  {
    VariableDataSchema: Type.Object(
      {
        type: Type.Optional(VariableDataTypeSchema),
        resolvedType: Type.Optional(VariableResolvedDataTypeSchema),
        value: Type.Optional(
          Type.Union([
            Type.Boolean(),
            Type.Number(),
            Type.String(),
            RGBSchema,
            RGBASchema,
            VariableAliasSchema,
            Type.Ref('ExpressionSchema'),
          ]),
        ),
      },
      { description: 'A value to set a variable to during prototyping.' },
    ),
    ExpressionSchema: Type.Object(
      {
        expressionFunction: ExpressionFunctionSchema,
        expressionArguments: Type.Array(Type.Ref('VariableDataSchema')),
      },
      {
        description:
          'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
      },
    ),
  },
  'ExpressionSchema',
  { ref: 'Expression' },
)

export type Expression = Static<typeof ExpressionSchema>

export const SetVariableActionSchema = Type.Object(
  {
    type: Type.Literal('SET_VARIABLE'),
    variableId: Type.Union([Type.String(), Type.Null()]),
    variableValue: Type.Optional(VariableDataSchema),
  },
  { ref: 'SetVariableAction', description: 'Sets a variable to a specific value.' },
)

export type SetVariableAction = Static<typeof SetVariableActionSchema>

export const SetVariableModeActionSchema = Type.Object(
  {
    type: Type.Literal('SET_VARIABLE_MODE'),
    variableCollectionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    variableModeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    variableId: Type.Unknown(),
    variableMode: Type.Unknown(),
  },
  { ref: 'SetVariableModeAction', description: 'Sets a variable to a specific mode.' },
)

export type SetVariableModeAction = Static<typeof SetVariableModeActionSchema>

export const NavigationSchema = Type.Union(
  [
    Type.Literal('NAVIGATE'),
    Type.Literal('SWAP'),
    Type.Literal('OVERLAY'),
    Type.Literal('SCROLL_TO'),
    Type.Literal('CHANGE_TO'),
  ],
  {
    ref: 'Navigation',
    description:
      'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
  },
)

export type Navigation = Static<typeof NavigationSchema>

export const EasingSchema = Type.Object(
  {
    type: EasingTypeSchema,
    easingFunctionCubicBezier: Type.Optional(
      Type.Object(
        {
          x1: Type.Number({ description: 'The x component of the first control point.' }),
          y1: Type.Number({ description: 'The y component of the first control point.' }),
          x2: Type.Number({ description: 'The x component of the second control point.' }),
          y2: Type.Number({ description: 'The y component of the second control point.' }),
        },
        { description: 'A cubic bezier curve that defines the easing.' },
      ),
    ),
    easingFunctionSpring: Type.Optional(
      Type.Object(
        { mass: Type.Number(), stiffness: Type.Number(), damping: Type.Number() },
        { description: 'A spring function that defines the easing.' },
      ),
    ),
  },
  { ref: 'Easing', description: 'Describes an easing curve.' },
)

export type Easing = Static<typeof EasingSchema>

export const SimpleTransitionSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('DISSOLVE'),
      Type.Literal('SMART_ANIMATE'),
      Type.Literal('SCROLL_ANIMATE'),
    ]),
    duration: Type.Number({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema,
  },
  {
    ref: 'SimpleTransition',
    description: 'Describes an animation used when navigating in a prototype.',
  },
)

export type SimpleTransition = Static<typeof SimpleTransitionSchema>

export const DirectionalTransitionSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('MOVE_IN'),
      Type.Literal('MOVE_OUT'),
      Type.Literal('PUSH'),
      Type.Literal('SLIDE_IN'),
      Type.Literal('SLIDE_OUT'),
    ]),
    direction: Type.Union([
      Type.Literal('LEFT'),
      Type.Literal('RIGHT'),
      Type.Literal('TOP'),
      Type.Literal('BOTTOM'),
    ]),
    duration: Type.Number({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema,
    matchLayers: Type.Optional(
      Type.Boolean({
        description:
          'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
      }),
    ),
  },
  {
    ref: 'DirectionalTransition',
    description: 'Describes an animation used when navigating in a prototype.',
  },
)

export type DirectionalTransition = Static<typeof DirectionalTransitionSchema>

export const TransitionSchema = Type.Union([SimpleTransitionSchema, DirectionalTransitionSchema], {
  ref: 'Transition',
})

export type Transition = Static<typeof TransitionSchema>

export const NodeActionSchema = Type.Object(
  {
    type: Type.Literal('NODE'),
    destinationId: Type.Union([Type.String(), Type.Null()]),
    navigation: NavigationSchema,
    transition: Type.Union([TransitionSchema, Type.Null()]),
    preserveScrollPosition: Type.Optional(
      Type.Boolean({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      }),
    ),
    overlayRelativePosition: Type.Optional(VectorSchema),
    resetVideoPosition: Type.Optional(
      Type.Boolean({
        description:
          'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
      }),
    ),
    resetScrollPosition: Type.Optional(
      Type.Boolean({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      }),
    ),
    resetInteractiveComponents: Type.Optional(
      Type.Boolean({
        description:
          'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
      }),
    ),
  },
  {
    ref: 'NodeAction',
    description: 'An action that navigates to a specific node in the Figma viewer.',
  },
)

export type NodeAction = Static<typeof NodeActionSchema>

export const ActionSchema = Type.Cyclic(
  {
    ConditionalBlockSchema: Type.Object(
      {
        condition: Type.Optional(VariableDataSchema),
        actions: Type.Array(Type.Ref('ActionSchema')),
      },
      {
        description:
          'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
      },
    ),
    ConditionalActionSchema: Type.Object(
      {
        type: Type.Literal('CONDITIONAL'),
        conditionalBlocks: Type.Array(Type.Ref('ConditionalBlockSchema')),
      },
      {
        description:
          'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
      },
    ),
    ActionSchema: Type.Union(
      [
        Type.Object({ type: Type.Union([Type.Literal('BACK'), Type.Literal('CLOSE')]) }),
        OpenURLActionSchema,
        UpdateMediaRuntimeActionSchema,
        SetVariableActionSchema,
        SetVariableModeActionSchema,
        Type.Ref('ConditionalActionSchema'),
        NodeActionSchema,
      ],
      { description: 'An action that is performed when a trigger is activated.' },
    ),
  },
  'ActionSchema',
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const ConditionalActionSchema = Type.Cyclic(
  {
    ConditionalBlockSchema: Type.Object(
      {
        condition: Type.Optional(VariableDataSchema),
        actions: Type.Array(Type.Ref('ActionSchema')),
      },
      {
        description:
          'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
      },
    ),
    ActionSchema: Type.Union(
      [
        Type.Object({ type: Type.Union([Type.Literal('BACK'), Type.Literal('CLOSE')]) }),
        OpenURLActionSchema,
        UpdateMediaRuntimeActionSchema,
        SetVariableActionSchema,
        SetVariableModeActionSchema,
        Type.Ref('ConditionalActionSchema'),
        NodeActionSchema,
      ],
      { description: 'An action that is performed when a trigger is activated.' },
    ),
    ConditionalActionSchema: Type.Object(
      {
        type: Type.Literal('CONDITIONAL'),
        conditionalBlocks: Type.Array(Type.Ref('ConditionalBlockSchema')),
      },
      {
        description:
          'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
      },
    ),
  },
  'ConditionalActionSchema',
  { ref: 'ConditionalAction' },
)

export type ConditionalAction = Static<typeof ConditionalActionSchema>

export const ConditionalBlockSchema = Type.Cyclic(
  {
    ConditionalActionSchema: Type.Object(
      {
        type: Type.Literal('CONDITIONAL'),
        conditionalBlocks: Type.Array(Type.Ref('ConditionalBlockSchema')),
      },
      {
        description:
          'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
      },
    ),
    ActionSchema: Type.Union(
      [
        Type.Object({ type: Type.Union([Type.Literal('BACK'), Type.Literal('CLOSE')]) }),
        OpenURLActionSchema,
        UpdateMediaRuntimeActionSchema,
        SetVariableActionSchema,
        SetVariableModeActionSchema,
        Type.Ref('ConditionalActionSchema'),
        NodeActionSchema,
      ],
      { description: 'An action that is performed when a trigger is activated.' },
    ),
    ConditionalBlockSchema: Type.Object(
      {
        condition: Type.Optional(VariableDataSchema),
        actions: Type.Array(Type.Ref('ActionSchema')),
      },
      {
        description:
          'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
      },
    ),
  },
  'ConditionalBlockSchema',
  { ref: 'ConditionalBlock' },
)

export type ConditionalBlock = Static<typeof ConditionalBlockSchema>

export const InteractionSchema = Type.Object(
  {
    trigger: Type.Union([TriggerSchema, Type.Null()], {
      description: 'The user event that initiates the interaction.',
    }),
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description: 'The actions that are performed when the trigger is activated.',
      }),
    ),
  },
  {
    ref: 'Interaction',
    description:
      'An interaction in the Figma viewer, containing a trigger and one or more actions.',
  },
)

export type Interaction = Static<typeof InteractionSchema>

export const TransitionSourceTraitSchema = Type.Object(
  {
    transitionNodeID: Type.Optional(
      Type.String({ description: 'Node ID of node to transition to in prototyping' }),
    ),
    transitionDuration: Type.Optional(
      Type.Number({
        description:
          'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
      }),
    ),
    transitionEasing: Type.Optional(EasingTypeSchema),
    interactions: Type.Optional(Type.Array(InteractionSchema)),
  },
  { ref: 'TransitionSourceTrait' },
)

export type TransitionSourceTrait = Static<typeof TransitionSourceTraitSchema>

export const LayoutGridSchema = Type.Object(
  {
    pattern: Type.Union([Type.Literal('COLUMNS'), Type.Literal('ROWS'), Type.Literal('GRID')], {
      description:
        'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
    }),
    sectionSize: Type.Number({
      description: 'Width of column grid or height of row grid or square grid spacing.',
    }),
    visible: Type.Boolean({ description: 'Is the grid currently visible?' }),
    color: RGBASchema,
    alignment: Type.Union(
      [Type.Literal('MIN'), Type.Literal('MAX'), Type.Literal('STRETCH'), Type.Literal('CENTER')],
      {
        description:
          'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
      },
    ),
    gutterSize: Type.Number({ description: 'Spacing in between columns and rows' }),
    offset: Type.Number({ description: 'Spacing before the first column or row' }),
    count: Type.Number({ description: 'Number of columns or rows' }),
    boundVariables: Type.Optional(
      Type.Object(
        {
          gutterSize: Type.Optional(VariableAliasSchema),
          numSections: Type.Optional(VariableAliasSchema),
          sectionSize: Type.Optional(VariableAliasSchema),
          offset: Type.Optional(VariableAliasSchema),
        },
        { description: 'The variables bound to a particular field on this layout grid' },
      ),
    ),
  },
  { ref: 'LayoutGrid', description: 'Guides to align and place objects within a frames.' },
)

export type LayoutGrid = Static<typeof LayoutGridSchema>

export const HasFramePropertiesTraitSchema = Type.Object(
  {
    clipsContent: Type.Boolean({
      description: 'Whether or not this node clip content outside of its bounds',
    }),
    background: Type.Optional(
      Type.Array(PaintSchema, {
        description:
          'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
        deprecated: true,
      }),
    ),
    backgroundColor: Type.Optional(RGBASchema),
    layoutGrids: Type.Optional(
      Type.Array(LayoutGridSchema, {
        description:
          'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
      }),
    ),
    overflowDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_SCROLLING'),
          Type.Literal('VERTICAL_SCROLLING'),
          Type.Literal('HORIZONTAL_AND_VERTICAL_SCROLLING'),
          Type.Literal('NONE'),
        ],
        {
          description: 'Whether a node has primary axis scrolling, horizontal or vertical.',
          default: 'NONE',
        },
      ),
    ),
    layoutMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('HORIZONTAL'),
          Type.Literal('VERTICAL'),
          Type.Literal('GRID'),
        ],
        {
          description: 'Whether this layer uses auto-layout to position its children.',
          default: 'NONE',
        },
      ),
    ),
    primaryAxisSizingMode: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('AUTO')], {
        description:
          'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
        default: 'AUTO',
      }),
    ),
    counterAxisSizingMode: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('AUTO')], {
        description:
          'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
        default: 'AUTO',
      }),
    ),
    primaryAxisAlignItems: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIN'),
          Type.Literal('CENTER'),
          Type.Literal('MAX'),
          Type.Literal('SPACE_BETWEEN'),
        ],
        {
          description:
            "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
          default: 'MIN',
        },
      ),
    ),
    counterAxisAlignItems: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIN'),
          Type.Literal('CENTER'),
          Type.Literal('MAX'),
          Type.Literal('BASELINE'),
        ],
        {
          description:
            "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
          default: 'MIN',
        },
      ),
    ),
    paddingLeft: Type.Optional(
      Type.Number({
        description:
          'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
        default: 0,
      }),
    ),
    paddingRight: Type.Optional(
      Type.Number({
        description:
          'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
        default: 0,
      }),
    ),
    paddingTop: Type.Optional(
      Type.Number({
        description:
          'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
        default: 0,
      }),
    ),
    paddingBottom: Type.Optional(
      Type.Number({
        description:
          'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
        default: 0,
      }),
    ),
    itemSpacing: Type.Optional(
      Type.Number({
        description:
          'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
        default: 0,
      }),
    ),
    itemReverseZIndex: Type.Optional(
      Type.Boolean({
        description:
          'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
        default: false,
      }),
    ),
    strokesIncludedInLayout: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
        default: false,
      }),
    ),
    layoutWrap: Type.Optional(
      Type.Union([Type.Literal('NO_WRAP'), Type.Literal('WRAP')], {
        description: 'Whether this auto-layout frame has wrapping enabled.',
      }),
    ),
    counterAxisSpacing: Type.Optional(
      Type.Number({
        description:
          'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
      }),
    ),
    counterAxisAlignContent: Type.Optional(
      Type.Union([Type.Literal('AUTO'), Type.Literal('SPACE_BETWEEN')], {
        description:
          'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
        default: 'AUTO',
      }),
    ),
  },
  { ref: 'HasFramePropertiesTrait' },
)

export type HasFramePropertiesTrait = Static<typeof HasFramePropertiesTraitSchema>

export const CornerTraitSchema = Type.Object(
  {
    cornerRadius: Type.Optional(
      Type.Number({
        description: 'Radius of each corner if a single radius is set for all corners',
        default: 0,
      }),
    ),
    cornerSmoothing: Type.Optional(
      Type.Number({
        description:
          'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
      }),
    ),
    rectangleCornerRadii: Type.Optional(
      Type.Array(Type.Number(), {
        minItems: 4,
        maxItems: 4,
        description:
          'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
      }),
    ),
  },
  { ref: 'CornerTrait' },
)

export type CornerTrait = Static<typeof CornerTraitSchema>

export const StrokeWeightsSchema = Type.Object(
  {
    top: Type.Number({ description: 'The top stroke weight.' }),
    right: Type.Number({ description: 'The right stroke weight.' }),
    bottom: Type.Number({ description: 'The bottom stroke weight.' }),
    left: Type.Number({ description: 'The left stroke weight.' }),
  },
  { ref: 'StrokeWeights', description: 'Individual stroke weights' },
)

export type StrokeWeights = Static<typeof StrokeWeightsSchema>

export const IndividualStrokesTraitSchema = Type.Object(
  { individualStrokeWeights: Type.Optional(StrokeWeightsSchema) },
  { ref: 'IndividualStrokesTrait' },
)

export type IndividualStrokesTrait = Static<typeof IndividualStrokesTraitSchema>

export const VariableWidthStrokesTraitSchema = Type.Object({}, { ref: 'VariableWidthStrokesTrait' })

export type VariableWidthStrokesTrait = Static<typeof VariableWidthStrokesTraitSchema>

export const ComplexStrokesTraitSchema = Type.Object({}, { ref: 'ComplexStrokesTrait' })

export type ComplexStrokesTrait = Static<typeof ComplexStrokesTraitSchema>

export const DevStatusTraitSchema = Type.Object(
  {
    devStatus: Type.Optional(
      Type.Object(
        {
          type: Type.Union([
            Type.Literal('NONE'),
            Type.Literal('READY_FOR_DEV'),
            Type.Literal('COMPLETED'),
          ]),
          description: Type.Optional(
            Type.String({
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
  },
  { ref: 'DevStatusTrait' },
)

export type DevStatusTrait = Static<typeof DevStatusTraitSchema>

export const AnnotationsTraitSchema = Type.Object({}, { ref: 'AnnotationsTrait' })

export type AnnotationsTrait = Static<typeof AnnotationsTraitSchema>

export const ComponentPropertyTypeSchema = Type.Union(
  [
    Type.Literal('BOOLEAN'),
    Type.Literal('INSTANCE_SWAP'),
    Type.Literal('TEXT'),
    Type.Literal('VARIANT'),
    Type.Literal('SLOT'),
  ],
  { ref: 'ComponentPropertyType', description: 'Component property type.' },
)

export type ComponentPropertyType = Static<typeof ComponentPropertyTypeSchema>

export const SlotContentIdSchema = Type.Object(
  {
    guid: Type.Object(
      { sessionID: Type.Integer(), localID: Type.Integer() },
      { description: 'Identifier for the slot content.' },
    ),
  },
  { ref: 'SlotContentId', description: 'Identifier for the content of a slot component property.' },
)

export type SlotContentId = Static<typeof SlotContentIdSchema>

export const InstanceSwapPreferredValueSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('COMPONENT'), Type.Literal('COMPONENT_SET')], {
      description: 'Type of node for this preferred value.',
    }),
    key: Type.String({ description: 'Key of this component or component set.' }),
  },
  { ref: 'InstanceSwapPreferredValue', description: 'Instance swap preferred value.' },
)

export type InstanceSwapPreferredValue = Static<typeof InstanceSwapPreferredValueSchema>

export const SlotSettingsSchema = Type.Object(
  {
    stretchChildOnInsert: Type.Optional(
      Type.Boolean({ description: 'Whether layers inserted into the slot fill its counter axis.' }),
    ),
    displayEmptyByDefault: Type.Optional(
      Type.Boolean({ description: 'Whether an empty slot is shown by default.' }),
    ),
    minChildren: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Minimum number of children allowed in the slot. null means no minimum.',
        }),
        Type.Null(),
      ]),
    ),
    maxChildren: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum number of children allowed in the slot. null means no maximum.',
        }),
        Type.Null(),
      ]),
    ),
    allowPreferredValuesOnly: Type.Optional(
      Type.Boolean({ description: 'Whether slot contents are limited to preferred values.' }),
    ),
  },
  {
    ref: 'SlotSettings',
    description: 'Slot-specific configuration for a SLOT component property.',
  },
)

export type SlotSettings = Static<typeof SlotSettingsSchema>

export const ComponentPropertyDefinitionSchema = Type.Object(
  {
    type: ComponentPropertyTypeSchema,
    defaultValue: Type.Union([Type.Boolean(), Type.String(), SlotContentIdSchema], {
      description: 'Initial value of this property for instances.',
    }),
    variantOptions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All possible values for this property. Only exists on VARIANT properties.',
      }),
    ),
    preferredValues: Type.Optional(
      Type.Array(InstanceSwapPreferredValueSchema, {
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      }),
    ),
    slotSettings: Type.Optional(SlotSettingsSchema),
  },
  { ref: 'ComponentPropertyDefinition', description: 'A property of a component.' },
)

export type ComponentPropertyDefinition = Static<typeof ComponentPropertyDefinitionSchema>

export const ComponentPropertiesTraitSchema = Type.Object(
  {
    componentPropertyDefinitions: Type.Optional(
      Type.Record(Type.String(), ComponentPropertyDefinitionSchema, {
        description:
          'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
      }),
    ),
  },
  { ref: 'ComponentPropertiesTrait' },
)

export type ComponentPropertiesTrait = Static<typeof ComponentPropertiesTraitSchema>

export const ConnectorEndpointSchema = Type.Union(
  [
    Type.Object({
      endpointNodeId: Type.Optional(
        Type.String({ description: 'Node ID that this endpoint attaches to.' }),
      ),
      position: Type.Optional(VectorSchema),
    }),
    Type.Object({
      endpointNodeId: Type.Optional(
        Type.String({ description: 'Node ID that this endpoint attaches to.' }),
      ),
      magnet: Type.Optional(
        Type.Union(
          [
            Type.Literal('AUTO'),
            Type.Literal('TOP'),
            Type.Literal('BOTTOM'),
            Type.Literal('LEFT'),
            Type.Literal('RIGHT'),
            Type.Literal('CENTER'),
          ],
          { description: 'The magnet type is a string enum.' },
        ),
      ),
    }),
  ],
  {
    ref: 'ConnectorEndpoint',
    description: 'Stores canvas location for a connector start/end point.',
  },
)

export type ConnectorEndpoint = Static<typeof ConnectorEndpointSchema>

export const ConnectorLineTypeSchema = Type.Union(
  [Type.Literal('STRAIGHT'), Type.Literal('ELBOWED'), Type.Literal('CURVED')],
  { ref: 'ConnectorLineType', description: 'Connector line type.' },
)

export type ConnectorLineType = Static<typeof ConnectorLineTypeSchema>

export const ConnectorTextBackgroundSchema = Type.Intersect(
  [CornerTraitSchema, MinimalFillsTraitSchema],
  { ref: 'ConnectorTextBackground' },
)

export type ConnectorTextBackground = Static<typeof ConnectorTextBackgroundSchema>

export const HasTextSublayerTraitSchema = Type.Object(
  { characters: Type.String({ description: 'Text contained within a text box.' }) },
  { ref: 'HasTextSublayerTrait' },
)

export type HasTextSublayerTrait = Static<typeof HasTextSublayerTraitSchema>

export const ConnectorNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('CONNECTOR', {
        description: 'The type of this node, represented by the string literal "CONNECTOR"',
      }),
      connectorStart: ConnectorEndpointSchema,
      connectorEnd: ConnectorEndpointSchema,
      connectorStartStrokeCap: Type.Optional(
        Type.Union(
          [
            Type.Literal('NONE'),
            Type.Literal('LINE_ARROW'),
            Type.Literal('TRIANGLE_ARROW'),
            Type.Literal('DIAMOND_FILLED'),
            Type.Literal('CIRCLE_FILLED'),
            Type.Literal('TRIANGLE_FILLED'),
          ],
          {
            description: 'A string enum describing the end cap of the start of the connector.',
            default: 'NONE',
          },
        ),
      ),
      connectorEndStrokeCap: Type.Optional(
        Type.Union(
          [
            Type.Literal('NONE'),
            Type.Literal('LINE_ARROW'),
            Type.Literal('TRIANGLE_ARROW'),
            Type.Literal('DIAMOND_FILLED'),
            Type.Literal('CIRCLE_FILLED'),
            Type.Literal('TRIANGLE_FILLED'),
          ],
          {
            description: 'A string enum describing the end cap of the end of the connector.',
            default: 'NONE',
          },
        ),
      ),
      connectorLineType: ConnectorLineTypeSchema,
      textBackground: Type.Optional(ConnectorTextBackgroundSchema),
    }),
    IsLayerTraitSchema,
    HasLayoutTraitSchema,
    HasBlendModeAndOpacityTraitSchema,
    HasEffectsTraitSchema,
    HasExportSettingsTraitSchema,
    HasTextSublayerTraitSchema,
    MinimalStrokesTraitSchema,
  ],
  { ref: 'ConnectorNode' },
)

export type ConnectorNode = Static<typeof ConnectorNodeSchema>

export const ArcDataSchema = Type.Object(
  {
    startingAngle: Type.Optional(
      Type.Number({ description: 'Start of the sweep in radians.', default: 0 }),
    ),
    endingAngle: Type.Optional(
      Type.Number({ description: 'End of the sweep in radians.', default: 0 }),
    ),
    innerRadius: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'Inner radius value between 0 and 1',
        default: 0,
      }),
    ),
  },
  {
    ref: 'ArcData',
    description:
      'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
  },
)

export type ArcData = Static<typeof ArcDataSchema>

export const DefaultShapeTraitsSchema = Type.Intersect(
  [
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
  ],
  { ref: 'DefaultShapeTraits' },
)

export type DefaultShapeTraits = Static<typeof DefaultShapeTraitsSchema>

export const EllipseNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('ELLIPSE', {
        description: 'The type of this node, represented by the string literal "ELLIPSE"',
      }),
      arcData: ArcDataSchema,
    }),
    DefaultShapeTraitsSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'EllipseNode' },
)

export type EllipseNode = Static<typeof EllipseNodeSchema>

export const EmbedNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('EMBED', {
        description: 'The type of this node, represented by the string literal "EMBED"',
      }),
    }),
    IsLayerTraitSchema,
    HasExportSettingsTraitSchema,
  ],
  { ref: 'EmbedNode' },
)

export type EmbedNode = Static<typeof EmbedNodeSchema>

export const ComponentPropertySchema = Type.Object(
  {
    type: ComponentPropertyTypeSchema,
    value: Type.Union([Type.Boolean(), Type.String(), SlotContentIdSchema], {
      description: 'Value of the property for this component instance.',
    }),
    preferredValues: Type.Optional(
      Type.Array(InstanceSwapPreferredValueSchema, {
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      }),
    ),
    boundVariables: Type.Optional(
      Type.Object(
        { value: Type.Optional(VariableAliasSchema) },
        { description: 'The variables bound to a particular field on this component property' },
      ),
    ),
  },
  { ref: 'ComponentProperty', description: 'A property of a component.' },
)

export type ComponentProperty = Static<typeof ComponentPropertySchema>

export const OverridesSchema = Type.Object(
  {
    id: Type.String({ description: 'A unique ID for a node.' }),
    overriddenFields: Type.Array(Type.String(), { description: 'An array of properties.' }),
  },
  {
    ref: 'Overrides',
    description: 'Fields directly overridden on an instance. Inherited overrides are not included.',
  },
)

export type Overrides = Static<typeof OverridesSchema>

export const LineNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('LINE', {
        description: 'The type of this node, represented by the string literal "LINE"',
      }),
    }),
    DefaultShapeTraitsSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'LineNode' },
)

export type LineNode = Static<typeof LineNodeSchema>

export const LinkUnfurlNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('LINK_UNFURL', {
        description: 'The type of this node, represented by the string literal "LINK_UNFURL"',
      }),
    }),
    IsLayerTraitSchema,
    HasExportSettingsTraitSchema,
  ],
  { ref: 'LinkUnfurlNode' },
)

export type LinkUnfurlNode = Static<typeof LinkUnfurlNodeSchema>

export const RectangularShapeTraitsSchema = Type.Intersect(
  [
    DefaultShapeTraitsSchema,
    CornerTraitSchema,
    IndividualStrokesTraitSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'RectangularShapeTraits' },
)

export type RectangularShapeTraits = Static<typeof RectangularShapeTraitsSchema>

export const RectangleNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('RECTANGLE', {
        description: 'The type of this node, represented by the string literal "RECTANGLE"',
      }),
    }),
    RectangularShapeTraitsSchema,
  ],
  { ref: 'RectangleNode' },
)

export type RectangleNode = Static<typeof RectangleNodeSchema>

export const CornerRadiusShapeTraitsSchema = Type.Intersect(
  [DefaultShapeTraitsSchema, CornerTraitSchema],
  { ref: 'CornerRadiusShapeTraits' },
)

export type CornerRadiusShapeTraits = Static<typeof CornerRadiusShapeTraitsSchema>

export const RegularPolygonNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('REGULAR_POLYGON', {
        description: 'The type of this node, represented by the string literal "REGULAR_POLYGON"',
      }),
    }),
    CornerRadiusShapeTraitsSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'RegularPolygonNode' },
)

export type RegularPolygonNode = Static<typeof RegularPolygonNodeSchema>

export const ShapeTypeSchema = Type.Union(
  [
    Type.Literal('SQUARE'),
    Type.Literal('ELLIPSE'),
    Type.Literal('ROUNDED_RECTANGLE'),
    Type.Literal('DIAMOND'),
    Type.Literal('TRIANGLE_UP'),
    Type.Literal('TRIANGLE_DOWN'),
    Type.Literal('PARALLELOGRAM_RIGHT'),
    Type.Literal('PARALLELOGRAM_LEFT'),
    Type.Literal('ENG_DATABASE'),
    Type.Literal('ENG_QUEUE'),
    Type.Literal('ENG_FILE'),
    Type.Literal('ENG_FOLDER'),
    Type.Literal('TRAPEZOID'),
    Type.Literal('PREDEFINED_PROCESS'),
    Type.Literal('SHIELD'),
    Type.Literal('DOCUMENT_SINGLE'),
    Type.Literal('DOCUMENT_MULTIPLE'),
    Type.Literal('MANUAL_INPUT'),
    Type.Literal('HEXAGON'),
    Type.Literal('CHEVRON'),
    Type.Literal('PENTAGON'),
    Type.Literal('OCTAGON'),
    Type.Literal('STAR'),
    Type.Literal('PLUS'),
    Type.Literal('ARROW_LEFT'),
    Type.Literal('ARROW_RIGHT'),
    Type.Literal('SUMMING_JUNCTION'),
    Type.Literal('OR'),
    Type.Literal('SPEECH_BUBBLE'),
    Type.Literal('INTERNAL_STORAGE'),
  ],
  { ref: 'ShapeType', description: 'Geometric shape type.' },
)

export type ShapeType = Static<typeof ShapeTypeSchema>

export const ShapeWithTextNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('SHAPE_WITH_TEXT', {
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
  ],
  { ref: 'ShapeWithTextNode' },
)

export type ShapeWithTextNode = Static<typeof ShapeWithTextNodeSchema>

export const SliceNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('SLICE', {
        description: 'The type of this node, represented by the string literal "SLICE"',
      }),
    }),
    IsLayerTraitSchema,
  ],
  { ref: 'SliceNode' },
)

export type SliceNode = Static<typeof SliceNodeSchema>

export const StarNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('STAR', {
        description: 'The type of this node, represented by the string literal "STAR"',
      }),
    }),
    CornerRadiusShapeTraitsSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'StarNode' },
)

export type StarNode = Static<typeof StarNodeSchema>

export const StickyNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('STICKY', {
        description: 'The type of this node, represented by the string literal "STICKY"',
      }),
      authorVisible: Type.Optional(
        Type.Boolean({ description: 'If true, author name is visible.', default: false }),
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
  ],
  { ref: 'StickyNode' },
)

export type StickyNode = Static<typeof StickyNodeSchema>

export const TableCellNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('TABLE_CELL', {
        description: 'The type of this node, represented by the string literal "TABLE_CELL"',
      }),
    }),
    IsLayerTraitSchema,
    MinimalFillsTraitSchema,
    HasLayoutTraitSchema,
    HasTextSublayerTraitSchema,
  ],
  { ref: 'TableCellNode' },
)

export type TableCellNode = Static<typeof TableCellNodeSchema>

export const HyperlinkSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('URL'), Type.Literal('NODE')], {
      description: 'The type of hyperlink. Can be either `URL` or `NODE`.',
    }),
    url: Type.Optional(
      Type.String({ description: 'The URL that the hyperlink points to, if `type` is `URL`.' }),
    ),
    nodeID: Type.Optional(
      Type.String({
        description: 'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
      }),
    ),
  },
  {
    ref: 'Hyperlink',
    description: 'A link to either a URL or another frame (node) in the document.',
  },
)

export type Hyperlink = Static<typeof HyperlinkSchema>

export const BaseTypeStyleSchema = Type.Object(
  {
    fontFamily: Type.Optional(Type.String({ description: 'Font family of text (standard name).' })),
    fontPostScriptName: Type.Optional(
      Type.Union([Type.String({ description: 'PostScript font name.' }), Type.Null()]),
    ),
    fontStyle: Type.Optional(
      Type.String({ description: 'Describes visual weight or emphasis, such as Bold or Italic.' }),
    ),
    italic: Type.Optional(
      Type.Boolean({ description: 'Whether or not text is italicized.', default: false }),
    ),
    fontWeight: Type.Optional(Type.Number({ description: 'Numeric font weight.' })),
    fontSize: Type.Optional(Type.Number({ description: 'Font size in px.' })),
    textCase: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORIGINAL'),
          Type.Literal('UPPER'),
          Type.Literal('LOWER'),
          Type.Literal('TITLE'),
          Type.Literal('SMALL_CAPS'),
          Type.Literal('SMALL_CAPS_FORCED'),
        ],
        { description: 'Text casing applied to the node, default is the original casing.' },
      ),
    ),
    textAlignHorizontal: Type.Optional(
      Type.Union(
        [
          Type.Literal('LEFT'),
          Type.Literal('RIGHT'),
          Type.Literal('CENTER'),
          Type.Literal('JUSTIFIED'),
        ],
        { description: 'Horizontal text alignment as string enum.' },
      ),
    ),
    textAlignVertical: Type.Optional(
      Type.Union([Type.Literal('TOP'), Type.Literal('CENTER'), Type.Literal('BOTTOM')], {
        description: 'Vertical text alignment as string enum.',
      }),
    ),
    letterSpacing: Type.Optional(Type.Number({ description: 'Space between characters in px.' })),
    fills: Type.Optional(
      Type.Array(PaintSchema, {
        description: 'An array of fill paints applied to the characters.',
      }),
    ),
    hyperlink: Type.Optional(HyperlinkSchema),
    opentypeFlags: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
      }),
    ),
    semanticWeight: Type.Optional(
      Type.Union([Type.Literal('BOLD'), Type.Literal('NORMAL')], {
        description:
          'Indicates how the font weight was overridden when there is a text style override.',
      }),
    ),
    semanticItalic: Type.Optional(
      Type.Union([Type.Literal('ITALIC'), Type.Literal('NORMAL')], {
        description:
          'Indicates how the font style was overridden when there is a text style override.',
      }),
    ),
  },
  { ref: 'BaseTypeStyle' },
)

export type BaseTypeStyle = Static<typeof BaseTypeStyleSchema>

export const TypeStyleSchema = Type.Intersect(
  [
    Type.Object(
      {
        paragraphSpacing: Type.Optional(
          Type.Number({
            description: 'Space between paragraphs in px, 0 if not present.',
            default: 0,
          }),
        ),
        paragraphIndent: Type.Optional(
          Type.Number({
            description: 'Paragraph indentation in px, 0 if not present.',
            default: 0,
          }),
        ),
        listSpacing: Type.Optional(
          Type.Number({
            description: 'Space between list items in px, 0 if not present.',
            default: 0,
          }),
        ),
        textDecoration: Type.Optional(
          Type.Union(
            [Type.Literal('NONE'), Type.Literal('STRIKETHROUGH'), Type.Literal('UNDERLINE')],
            {
              description: 'Text decoration applied to the node, default is none.',
              default: 'NONE',
            },
          ),
        ),
        fontVariantPosition: Type.Optional(
          Type.Union([Type.Literal('NORMAL'), Type.Literal('SUPER'), Type.Literal('SUB')], {
            description: 'Whether the text is formatted as superscript or subscript.',
            default: 'NORMAL',
          }),
        ),
        textAutoResize: Type.Optional(
          Type.Union(
            [
              Type.Literal('NONE'),
              Type.Literal('WIDTH_AND_HEIGHT'),
              Type.Literal('HEIGHT'),
              Type.Literal('TRUNCATE'),
            ],
            {
              description:
                'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
              default: 'NONE',
            },
          ),
        ),
        textTruncation: Type.Optional(
          Type.Union([Type.Literal('DISABLED'), Type.Literal('ENDING')], {
            description:
              'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
            default: 'DISABLED',
          }),
        ),
        maxLines: Type.Optional(
          Type.Number({
            description:
              'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
          }),
        ),
        lineHeightPx: Type.Optional(Type.Number({ description: 'Line height in px.' })),
        lineHeightPercent: Type.Optional(
          Type.Number({
            description:
              'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
            default: 100,
          }),
        ),
        lineHeightPercentFontSize: Type.Optional(
          Type.Number({
            description:
              'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
          }),
        ),
        lineHeightUnit: Type.Optional(
          Type.Union(
            [Type.Literal('PIXELS'), Type.Literal('FONT_SIZE_%'), Type.Literal('INTRINSIC_%')],
            { description: 'The unit of the line height value specified by the user.' },
          ),
        ),
        isOverrideOverTextStyle: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
          }),
        ),
        boundVariables: Type.Optional(
          Type.Object(
            {
              fontFamily: Type.Optional(VariableAliasSchema),
              fontSize: Type.Optional(VariableAliasSchema),
              fontStyle: Type.Optional(VariableAliasSchema),
              fontWeight: Type.Optional(VariableAliasSchema),
              letterSpacing: Type.Optional(VariableAliasSchema),
              lineHeight: Type.Optional(VariableAliasSchema),
              paragraphSpacing: Type.Optional(VariableAliasSchema),
              paragraphIndent: Type.Optional(VariableAliasSchema),
            },
            { description: 'The variables bound to a particular field on this style' },
          ),
        ),
      },
      { description: 'Metadata for character formatting.' },
    ),
    BaseTypeStyleSchema,
  ],
  { ref: 'TypeStyle' },
)

export type TypeStyle = Static<typeof TypeStyleSchema>

export const TypePropertiesTraitSchema = Type.Object(
  {
    characters: Type.String({ description: 'The raw characters in the text node.' }),
    style: TypeStyleSchema,
    characterStyleOverrides: Type.Array(Type.Number(), {
      description:
        "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
    }),
    layoutVersion: Type.Optional(
      Type.Number({
        description:
          'Internal property, preserved for backward compatibility. Avoid using this value.',
      }),
    ),
    styleOverrideTable: Type.Record(Type.String(), TypeStyleSchema, {
      description: 'Map from ID to TypeStyle for looking up style overrides.',
    }),
    lineTypes: Type.Array(
      Type.Union([Type.Literal('NONE'), Type.Literal('ORDERED'), Type.Literal('UNORDERED')]),
      {
        description:
          'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
      },
    ),
    lineIndentations: Type.Array(Type.Number(), {
      description:
        'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
    }),
  },
  { ref: 'TypePropertiesTrait' },
)

export type TypePropertiesTrait = Static<typeof TypePropertiesTraitSchema>

export const TextNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('TEXT', {
        description: 'The type of this node, represented by the string literal "TEXT"',
      }),
    }),
    DefaultShapeTraitsSchema,
    TypePropertiesTraitSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'TextNode' },
)

export type TextNode = Static<typeof TextNodeSchema>

export const TextPathTypeStyleSchema = Type.Intersect(
  [
    Type.Object(
      {
        isOverrideOverTextStyle: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
          }),
        ),
        boundVariables: Type.Optional(
          Type.Object(
            {
              fontFamily: Type.Optional(VariableAliasSchema),
              fontSize: Type.Optional(VariableAliasSchema),
              fontStyle: Type.Optional(VariableAliasSchema),
              fontWeight: Type.Optional(VariableAliasSchema),
              letterSpacing: Type.Optional(VariableAliasSchema),
            },
            { description: 'The variables bound to a particular field on this style' },
          ),
        ),
      },
      { description: 'Metadata for character formatting for styles used in text paths.' },
    ),
    BaseTypeStyleSchema,
  ],
  { ref: 'TextPathTypeStyle' },
)

export type TextPathTypeStyle = Static<typeof TextPathTypeStyleSchema>

export const TextPathPropertiesTraitSchema = Type.Object(
  {
    characters: Type.String({ description: 'The raw characters in the text path node.' }),
    style: TextPathTypeStyleSchema,
    characterStyleOverrides: Type.Array(Type.Number(), {
      description:
        "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
    }),
    layoutVersion: Type.Optional(
      Type.Number({
        description:
          'Internal property, preserved for backward compatibility. Avoid using this value.',
      }),
    ),
    styleOverrideTable: Type.Record(Type.String(), TextPathTypeStyleSchema, {
      description: 'Map from ID to TextPathTypeStyle for looking up style overrides.',
    }),
    textPathStartData: Type.Unknown(),
  },
  { ref: 'TextPathPropertiesTrait' },
)

export type TextPathPropertiesTrait = Static<typeof TextPathPropertiesTraitSchema>

export const TextPathNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('TEXT_PATH', {
        description: 'The type of this node, represented by the string literal "TEXT_PATH"',
      }),
    }),
    DefaultShapeTraitsSchema,
    TextPathPropertiesTraitSchema,
  ],
  { ref: 'TextPathNode' },
)

export type TextPathNode = Static<typeof TextPathNodeSchema>

export const TransformModifiersTraitSchema = Type.Object({}, { ref: 'TransformModifiersTrait' })

export type TransformModifiersTrait = Static<typeof TransformModifiersTraitSchema>

export const VectorNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('VECTOR', {
        description: 'The type of this node, represented by the string literal "VECTOR"',
      }),
    }),
    CornerRadiusShapeTraitsSchema,
    AnnotationsTraitSchema,
  ],
  { ref: 'VectorNode' },
)

export type VectorNode = Static<typeof VectorNodeSchema>

export const WashiTapeNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('WASHI_TAPE', {
        description: 'The type of this node, represented by the string literal "WASHI_TAPE"',
      }),
    }),
    DefaultShapeTraitsSchema,
  ],
  { ref: 'WashiTapeNode' },
)

export type WashiTapeNode = Static<typeof WashiTapeNodeSchema>

export const HasChildrenTraitSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
  },
  'HasChildrenTraitSchema',
  { ref: 'HasChildrenTrait' },
)

export type HasChildrenTrait = Static<typeof HasChildrenTraitSchema>

export const SubcanvasNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
  },
  'SubcanvasNodeSchema',
  { ref: 'SubcanvasNode' },
)

export type SubcanvasNode = Static<typeof SubcanvasNodeSchema>

export const BooleanOperationNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
  },
  'BooleanOperationNodeSchema',
  { ref: 'BooleanOperationNode' },
)

export type BooleanOperationNode = Static<typeof BooleanOperationNodeSchema>

export const ComponentNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
  },
  'ComponentNodeSchema',
  { ref: 'ComponentNode' },
)

export type ComponentNode = Static<typeof ComponentNodeSchema>

export const FrameTraitsSchema = Type.Cyclic(
  {
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
  },
  'FrameTraitsSchema',
  { ref: 'FrameTraits' },
)

export type FrameTraits = Static<typeof FrameTraitsSchema>

export const ComponentSetNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
  },
  'ComponentSetNodeSchema',
  { ref: 'ComponentSetNode' },
)

export type ComponentSetNode = Static<typeof ComponentSetNodeSchema>

export const FrameNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
  },
  'FrameNodeSchema',
  { ref: 'FrameNode' },
)

export type FrameNode = Static<typeof FrameNodeSchema>

export const GroupNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
  },
  'GroupNodeSchema',
  { ref: 'GroupNode' },
)

export type GroupNode = Static<typeof GroupNodeSchema>

export const InstanceNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
  },
  'InstanceNodeSchema',
  { ref: 'InstanceNode' },
)

export type InstanceNode = Static<typeof InstanceNodeSchema>

export const SectionNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
  },
  'SectionNodeSchema',
  { ref: 'SectionNode' },
)

export type SectionNode = Static<typeof SectionNodeSchema>

export const TableNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
  },
  'TableNodeSchema',
  { ref: 'TableNode' },
)

export type TableNode = Static<typeof TableNodeSchema>

export const TransformGroupNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
  },
  'TransformGroupNodeSchema',
  { ref: 'TransformGroupNode' },
)

export type TransformGroupNode = Static<typeof TransformGroupNodeSchema>

export const WidgetNodeSchema = Type.Cyclic(
  {
    FrameTraitsSchema: Type.Intersect([
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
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
    ComponentNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT', {
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    ComponentSetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('COMPONENT_SET', {
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      ComponentPropertiesTraitSchema,
    ]),
    FrameNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('FRAME', {
          description: 'The type of this node, represented by the string literal "FRAME"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    GroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('GROUP', {
          description: 'The type of this node, represented by the string literal "GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    InstanceNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('INSTANCE', {
          description: 'The type of this node, represented by the string literal "INSTANCE"',
        }),
        componentId: Type.String({ description: 'ID of component that this instance came from.' }),
        isExposedInstance: Type.Optional(
          Type.Boolean({
            description:
              'If true, this node has been marked as exposed to its containing component or component set.',
            default: false,
          }),
        ),
        exposedInstances: Type.Optional(
          Type.Array(Type.String(), {
            description: "IDs of instances that have been exposed to this node's level.",
          }),
        ),
        componentProperties: Type.Optional(
          Type.Record(Type.String(), ComponentPropertySchema, {
            description:
              'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
          }),
        ),
        overrides: Type.Array(OverridesSchema, {
          description:
            'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
    ]),
    SectionNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('SECTION', {
          description: 'The type of this node, represented by the string literal "SECTION"',
        }),
        sectionContentsHidden: Type.Optional(
          Type.Boolean({
            description: 'Whether the contents of the section are visible',
            default: false,
          }),
        ),
      }),
      IsLayerTraitSchema,
      HasGeometryTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      DevStatusTraitSchema,
    ]),
    TableNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TABLE', {
          description: 'The type of this node, represented by the string literal "TABLE"',
        }),
      }),
      IsLayerTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      MinimalStrokesTraitSchema,
      HasEffectsTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      HasExportSettingsTraitSchema,
    ]),
    TransformGroupNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('TRANSFORM_GROUP', {
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
      }),
      Type.Ref('FrameTraitsSchema'),
      TransformModifiersTraitSchema,
    ]),
    SubcanvasNodeSchema: Type.Union([
      Type.Intersect([
        Type.Ref('BooleanOperationNodeSchema'),
        Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT') }),
      ]),
      Type.Intersect([
        Type.Ref('ComponentSetNodeSchema'),
        Type.Object({ type: Type.Literal('COMPONENT_SET') }),
      ]),
      Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
      Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
      Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
      Type.Intersect([Type.Ref('FrameNodeSchema'), Type.Object({ type: Type.Literal('FRAME') })]),
      Type.Intersect([Type.Ref('GroupNodeSchema'), Type.Object({ type: Type.Literal('GROUP') })]),
      Type.Intersect([
        Type.Ref('InstanceNodeSchema'),
        Type.Object({ type: Type.Literal('INSTANCE') }),
      ]),
      Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
      Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
      Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
      Type.Intersect([
        RegularPolygonNodeSchema,
        Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
      ]),
      Type.Intersect([
        Type.Ref('SectionNodeSchema'),
        Type.Object({ type: Type.Literal('SECTION') }),
      ]),
      Type.Intersect([
        ShapeWithTextNodeSchema,
        Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
      ]),
      Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
      Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
      Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
      Type.Intersect([Type.Ref('TableNodeSchema'), Type.Object({ type: Type.Literal('TABLE') })]),
      Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
      Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
      Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
      Type.Intersect([
        Type.Ref('TransformGroupNodeSchema'),
        Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
      ]),
      Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
      Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
      Type.Intersect([Type.Ref('WidgetNodeSchema'), Type.Object({ type: Type.Literal('WIDGET') })]),
    ]),
    HasChildrenTraitSchema: Type.Object({
      children: Type.Array(Type.Ref('SubcanvasNodeSchema'), {
        description: 'An array of nodes that are direct children of this node',
      }),
    }),
    BooleanOperationNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('BOOLEAN_OPERATION', {
          description:
            'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
        }),
        booleanOperation: Type.Union(
          [
            Type.Literal('UNION'),
            Type.Literal('INTERSECT'),
            Type.Literal('SUBTRACT'),
            Type.Literal('EXCLUDE'),
          ],
          { description: 'A string enum indicating the type of boolean operation applied.' },
        ),
      }),
      IsLayerTraitSchema,
      HasBlendModeAndOpacityTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
      HasLayoutTraitSchema,
      HasGeometryTraitSchema,
      HasExportSettingsTraitSchema,
      HasEffectsTraitSchema,
      HasMaskTraitSchema,
      TransitionSourceTraitSchema,
    ]),
    WidgetNodeSchema: Type.Intersect([
      Type.Object({
        type: Type.Literal('WIDGET', {
          description: 'The type of this node, represented by the string literal "WIDGET"',
        }),
      }),
      IsLayerTraitSchema,
      HasExportSettingsTraitSchema,
      Type.Ref('HasChildrenTraitSchema'),
    ]),
  },
  'WidgetNodeSchema',
  { ref: 'WidgetNode' },
)

export type WidgetNode = Static<typeof WidgetNodeSchema>

export const FlowStartingPointSchema = Type.Object(
  {
    nodeId: Type.String({ description: 'Unique identifier specifying the frame.' }),
    name: Type.String({ description: 'Name of flow.' }),
  },
  {
    ref: 'FlowStartingPoint',
    description:
      'A flow starting point used when launching a prototype to enter Presentation view.',
  },
)

export type FlowStartingPoint = Static<typeof FlowStartingPointSchema>

export const SizeSchema = Type.Object(
  {
    width: Type.Number({ description: 'The width of a size.' }),
    height: Type.Number({ description: 'the height of a size.' }),
  },
  { ref: 'Size', description: 'A width and a height.' },
)

export type Size = Static<typeof SizeSchema>

export const PrototypeDeviceSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('NONE'),
      Type.Literal('PRESET'),
      Type.Literal('CUSTOM'),
      Type.Literal('PRESENTATION'),
    ]),
    size: Type.Optional(SizeSchema),
    presetIdentifier: Type.Optional(Type.String()),
    rotation: Type.Union([Type.Literal('NONE'), Type.Literal('CCW_90')]),
  },
  { ref: 'PrototypeDevice', description: 'The device used to view a prototype.' },
)

export type PrototypeDevice = Static<typeof PrototypeDeviceSchema>

export const MeasurementStartEndSchema = Type.Object(
  {
    nodeId: Type.String(),
    side: Type.Union([
      Type.Literal('TOP'),
      Type.Literal('RIGHT'),
      Type.Literal('BOTTOM'),
      Type.Literal('LEFT'),
    ]),
  },
  { ref: 'MeasurementStartEnd', description: 'The node and side a measurement is pinned to' },
)

export type MeasurementStartEnd = Static<typeof MeasurementStartEndSchema>

export const MeasurementOffsetInnerSchema = Type.Object(
  { type: Type.Literal('INNER'), relative: Type.Number() },
  {
    ref: 'MeasurementOffsetInner',
    description: 'Measurement offset relative to the inside of the start node',
  },
)

export type MeasurementOffsetInner = Static<typeof MeasurementOffsetInnerSchema>

export const MeasurementOffsetOuterSchema = Type.Object(
  { type: Type.Literal('OUTER'), fixed: Type.Number() },
  {
    ref: 'MeasurementOffsetOuter',
    description: 'Measurement offset relative to the outside of the start node',
  },
)

export type MeasurementOffsetOuter = Static<typeof MeasurementOffsetOuterSchema>

export const MeasurementSchema = Type.Object(
  {
    id: Type.String(),
    start: MeasurementStartEndSchema,
    end: MeasurementStartEndSchema,
    offset: Type.Union([MeasurementOffsetInnerSchema, MeasurementOffsetOuterSchema]),
    freeText: Type.Optional(
      Type.String({
        description: 'When manually overridden, the displayed value of the measurement',
      }),
    ),
  },
  { ref: 'Measurement', description: 'A pinned distance between two nodes in Dev Mode' },
)

export type Measurement = Static<typeof MeasurementSchema>

export const CanvasNodeSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Literal('CANVAS'),
      children: Type.Array(SubcanvasNodeSchema),
      backgroundColor: RGBASchema,
      prototypeStartNodeID: Type.Union([
        Type.String({
          description:
            'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
      flowStartingPoints: Type.Array(FlowStartingPointSchema, {
        description:
          'An array of flow starting points sorted by its position in the prototype settings panel.',
      }),
      prototypeDevice: PrototypeDeviceSchema,
      prototypeBackgrounds: Type.Optional(
        Type.Array(RGBASchema, {
          description:
            'The background color of the prototype (currently only supports a single solid color paint).',
        }),
      ),
      measurements: Type.Optional(Type.Array(MeasurementSchema)),
    }),
    IsLayerTraitSchema,
    HasExportSettingsTraitSchema,
  ],
  { ref: 'CanvasNode' },
)

export type CanvasNode = Static<typeof CanvasNodeSchema>

export const DocumentNodeSchema = Type.Intersect(
  [
    Type.Object({ type: Type.Literal('DOCUMENT'), children: Type.Array(CanvasNodeSchema) }),
    IsLayerTraitSchema,
  ],
  { ref: 'DocumentNode' },
)

export type DocumentNode = Static<typeof DocumentNodeSchema>

export const NodeSchema = Type.Union(
  [
    Type.Intersect([
      BooleanOperationNodeSchema,
      Type.Object({ type: Type.Literal('BOOLEAN_OPERATION') }),
    ]),
    Type.Intersect([ComponentNodeSchema, Type.Object({ type: Type.Literal('COMPONENT') })]),
    Type.Intersect([ComponentSetNodeSchema, Type.Object({ type: Type.Literal('COMPONENT_SET') })]),
    Type.Intersect([ConnectorNodeSchema, Type.Object({ type: Type.Literal('CONNECTOR') })]),
    Type.Intersect([EllipseNodeSchema, Type.Object({ type: Type.Literal('ELLIPSE') })]),
    Type.Intersect([EmbedNodeSchema, Type.Object({ type: Type.Literal('EMBED') })]),
    Type.Intersect([FrameNodeSchema, Type.Object({ type: Type.Literal('FRAME') })]),
    Type.Intersect([GroupNodeSchema, Type.Object({ type: Type.Literal('GROUP') })]),
    Type.Intersect([InstanceNodeSchema, Type.Object({ type: Type.Literal('INSTANCE') })]),
    Type.Intersect([LineNodeSchema, Type.Object({ type: Type.Literal('LINE') })]),
    Type.Intersect([LinkUnfurlNodeSchema, Type.Object({ type: Type.Literal('LINK_UNFURL') })]),
    Type.Intersect([RectangleNodeSchema, Type.Object({ type: Type.Literal('RECTANGLE') })]),
    Type.Intersect([
      RegularPolygonNodeSchema,
      Type.Object({ type: Type.Literal('REGULAR_POLYGON') }),
    ]),
    Type.Intersect([SectionNodeSchema, Type.Object({ type: Type.Literal('SECTION') })]),
    Type.Intersect([
      ShapeWithTextNodeSchema,
      Type.Object({ type: Type.Literal('SHAPE_WITH_TEXT') }),
    ]),
    Type.Intersect([SliceNodeSchema, Type.Object({ type: Type.Literal('SLICE') })]),
    Type.Intersect([StarNodeSchema, Type.Object({ type: Type.Literal('STAR') })]),
    Type.Intersect([StickyNodeSchema, Type.Object({ type: Type.Literal('STICKY') })]),
    Type.Intersect([TableNodeSchema, Type.Object({ type: Type.Literal('TABLE') })]),
    Type.Intersect([TableCellNodeSchema, Type.Object({ type: Type.Literal('TABLE_CELL') })]),
    Type.Intersect([TextNodeSchema, Type.Object({ type: Type.Literal('TEXT') })]),
    Type.Intersect([TextPathNodeSchema, Type.Object({ type: Type.Literal('TEXT_PATH') })]),
    Type.Intersect([
      TransformGroupNodeSchema,
      Type.Object({ type: Type.Literal('TRANSFORM_GROUP') }),
    ]),
    Type.Intersect([VectorNodeSchema, Type.Object({ type: Type.Literal('VECTOR') })]),
    Type.Intersect([WashiTapeNodeSchema, Type.Object({ type: Type.Literal('WASHI_TAPE') })]),
    Type.Intersect([WidgetNodeSchema, Type.Object({ type: Type.Literal('WIDGET') })]),
    Type.Intersect([DocumentNodeSchema, Type.Object({ type: Type.Literal('DOCUMENT') })]),
    Type.Intersect([CanvasNodeSchema, Type.Object({ type: Type.Literal('CANVAS') })]),
  ],
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const StyleTypeSchema = Type.Union(
  [Type.Literal('FILL'), Type.Literal('TEXT'), Type.Literal('EFFECT'), Type.Literal('GRID')],
  { ref: 'StyleType', description: 'The type of style' },
)

export type StyleType = Static<typeof StyleTypeSchema>

export const StyleSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the style' }),
    name: Type.String({ description: 'Name of the style' }),
    description: Type.String({ description: 'Description of the style' }),
    remote: Type.Boolean({
      description: "Whether this style is a remote style that doesn't live in this file",
    }),
    styleType: StyleTypeSchema,
  },
  {
    ref: 'Style',
    description:
      "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
  },
)

export type Style = Static<typeof StyleSchema>

export const DocumentationLinkSchema = Type.Object(
  { uri: Type.String({ description: 'Should be a valid URI (e.g. https://www.figma.com).' }) },
  {
    ref: 'DocumentationLink',
    description: 'Represents a link to documentation for a component or component set.',
  },
)

export type DocumentationLink = Static<typeof DocumentationLinkSchema>

export const ComponentSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the component' }),
    name: Type.String({ description: 'Name of the component' }),
    description: Type.String({
      description: 'The description of the component as entered in the editor',
    }),
    componentSetId: Type.Optional(
      Type.String({ description: 'The ID of the component set if the component belongs to one' }),
    ),
    documentationLinks: Type.Array(DocumentationLinkSchema, {
      description: 'An array of documentation links attached to this component',
    }),
    remote: Type.Boolean({
      description: "Whether this component is a remote component that doesn't live in this file",
    }),
  },
  {
    ref: 'Component',
    description:
      'A description of a main component. Helps you identify which component instances are attached to.',
  },
)

export type Component = Static<typeof ComponentSchema>

export const ComponentSetSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the component set' }),
    name: Type.String({ description: 'Name of the component set' }),
    description: Type.String({
      description: 'The description of the component set as entered in the editor',
    }),
    documentationLinks: Type.Optional(
      Type.Array(DocumentationLinkSchema, {
        description: 'An array of documentation links attached to this component set',
      }),
    ),
    remote: Type.Optional(
      Type.Boolean({
        description:
          "Whether this component set is a remote component set that doesn't live in this file",
      }),
    ),
  },
  {
    ref: 'ComponentSet',
    description:
      'A description of a component set, which is a node containing a set of variants of a component.',
  },
)

export type ComponentSet = Static<typeof ComponentSetSchema>

export const FrameOffsetSchema = Type.Object(
  {
    node_id: Type.String({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema,
  },
  {
    ref: 'FrameOffset',
    description: 'Position of a comment relative to the frame to which it is attached.',
  },
)

export type FrameOffset = Static<typeof FrameOffsetSchema>

export const RegionSchema = Type.Object(
  {
    x: Type.Number({ description: 'X coordinate of the position.' }),
    y: Type.Number({ description: 'Y coordinate of the position.' }),
    region_height: Type.Number({
      description: 'The height of the comment region. Must be greater than 0.',
    }),
    region_width: Type.Number({
      description: 'The width of the comment region. Must be greater than 0.',
    }),
    comment_pin_corner: Type.Optional(
      Type.Union(
        [
          Type.Literal('top-left'),
          Type.Literal('top-right'),
          Type.Literal('bottom-left'),
          Type.Literal('bottom-right'),
        ],
        {
          description:
            "The corner of the comment region to pin to the node's corner as a string enum.",
          default: 'bottom-right',
        },
      ),
    ),
  },
  { ref: 'Region', description: 'Position of a region comment on the canvas.' },
)

export type Region = Static<typeof RegionSchema>

export const FrameOffsetRegionSchema = Type.Object(
  {
    node_id: Type.String({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema,
    region_height: Type.Number({
      description: 'The height of the comment region. Must be greater than 0.',
    }),
    region_width: Type.Number({
      description: 'The width of the comment region. Must be greater than 0.',
    }),
    comment_pin_corner: Type.Optional(
      Type.Union(
        [
          Type.Literal('top-left'),
          Type.Literal('top-right'),
          Type.Literal('bottom-left'),
          Type.Literal('bottom-right'),
        ],
        {
          description:
            "The corner of the comment region to pin to the node's corner as a string enum.",
          default: 'bottom-right',
        },
      ),
    ),
  },
  {
    ref: 'FrameOffsetRegion',
    description: 'Position of a region comment relative to the frame to which it is attached.',
  },
)

export type FrameOffsetRegion = Static<typeof FrameOffsetRegionSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique stable id of the user.' }),
    handle: Type.String({ description: 'Name of the user.' }),
    img_url: Type.String({ description: "URL link to the user's profile image." }),
  },
  { ref: 'User', description: 'A description of a user.' },
)

export type User = Static<typeof UserSchema>

export const EmojiSchema = Type.String({
  ref: 'Emoji',
  description:
    'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
})

export type Emoji = Static<typeof EmojiSchema>

export const ReactionSchema = Type.Object(
  {
    user: UserSchema,
    emoji: EmojiSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time at which the reaction was left.',
    }),
  },
  { ref: 'Reaction', description: 'A reaction left by a user.' },
)

export type Reaction = Static<typeof ReactionSchema>

export const CommentSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for comment.' }),
    client_meta: Type.Union(
      [VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema],
      {
        description:
          'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
      },
    ),
    file_key: Type.String({ description: 'The file in which the comment lives' }),
    parent_id: Type.Optional(
      Type.String({ description: 'If present, the id of the comment to which this is the reply' }),
    ),
    user: UserSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time at which the comment was left',
    }),
    resolved_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'If set, the UTC ISO 8601 time the comment was resolved',
        }),
        Type.Null(),
      ]),
    ),
    message: Type.String({ description: 'The content of the comment' }),
    order_id: Type.Union([
      Type.String({
        description:
          'Only set for top level comments. The number displayed with the comment in the UI',
      }),
      Type.Null(),
    ]),
    reactions: Type.Array(ReactionSchema, { description: 'An array of reactions to the comment' }),
  },
  { ref: 'Comment', description: 'A comment or reply left by a user.' },
)

export type Comment = Static<typeof CommentSchema>

export const FrameInfoSchema = Type.Object(
  {
    nodeId: Type.Optional(
      Type.String({ description: 'The ID of the frame node within the file.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the frame node.' })),
    backgroundColor: Type.Optional(
      Type.String({ description: 'The background color of the frame node.' }),
    ),
    pageId: Type.String({ description: 'The ID of the page containing the frame node.' }),
    pageName: Type.String({ description: 'The name of the page containing the frame node.' }),
    containingStateGroup: Type.Optional(
      Type.Union(
        [
          Type.Object({
            nodeId: Type.Optional(Type.String({ description: 'The ID of the state group node.' })),
            name: Type.Optional(Type.String({ description: 'The name of the state group node.' })),
          }),
          Type.Null(),
        ],
        { description: 'Deprecated - Use containingComponentSet instead.', deprecated: true },
      ),
    ),
    containingComponentSet: Type.Optional(
      Type.Union(
        [
          Type.Object({
            nodeId: Type.Optional(
              Type.String({ description: 'The ID of the component set node.' }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the component set node.' }),
            ),
          }),
          Type.Null(),
        ],
        { description: 'The component set node that contains the frame node.' },
      ),
    ),
  },
  { ref: 'FrameInfo', description: 'Data on the frame a component resides in.' },
)

export type FrameInfo = Static<typeof FrameInfoSchema>

export const PublishedComponentSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique identifier for the component.' }),
    file_key: Type.String({
      description: 'The unique identifier of the Figma file that contains the component.',
    }),
    node_id: Type.String({
      description: 'The unique identifier of the component node within the Figma file.',
    }),
    thumbnail_url: Type.Optional(
      Type.String({ description: 'A URL to a thumbnail image of the component.' }),
    ),
    name: Type.String({ description: 'The name of the component.' }),
    description: Type.String({
      description: 'The description of the component as entered by the publisher.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the component was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the component was last updated.',
    }),
    user: UserSchema,
    containing_frame: Type.Optional(FrameInfoSchema),
  },
  {
    ref: 'PublishedComponent',
    description:
      'An arrangement of published UI elements that can be instantiated across figma files.',
  },
)

export type PublishedComponent = Static<typeof PublishedComponentSchema>

export const PublishedComponentSetSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique identifier for the component set.' }),
    file_key: Type.String({
      description: 'The unique identifier of the Figma file that contains the component set.',
    }),
    node_id: Type.String({
      description: 'The unique identifier of the component set node within the Figma file.',
    }),
    thumbnail_url: Type.Optional(
      Type.String({ description: 'A URL to a thumbnail image of the component set.' }),
    ),
    name: Type.String({ description: 'The name of the component set.' }),
    description: Type.String({
      description: 'The description of the component set as entered by the publisher.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the component set was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the component set was last updated.',
    }),
    user: UserSchema,
    containing_frame: Type.Optional(FrameInfoSchema),
  },
  {
    ref: 'PublishedComponentSet',
    description: 'A node containing a set of variants of a component.',
  },
)

export type PublishedComponentSet = Static<typeof PublishedComponentSetSchema>

export const PublishedStyleSchema = Type.Object(
  {
    key: Type.String({ description: 'The unique identifier for the style' }),
    file_key: Type.String({
      description: 'The unique identifier of the Figma file that contains the style.',
    }),
    node_id: Type.String({ description: 'ID of the style node within the figma file' }),
    style_type: StyleTypeSchema,
    thumbnail_url: Type.Optional(
      Type.String({ description: 'A URL to a thumbnail image of the style.' }),
    ),
    name: Type.String({ description: 'The name of the style.' }),
    description: Type.String({
      description: 'The description of the style as entered by the publisher.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the style was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time when the style was last updated.',
    }),
    user: UserSchema,
    sort_position: Type.String({
      description: 'A user specified order number by which the style can be sorted.',
    }),
  },
  {
    ref: 'PublishedStyle',
    description: 'A set of published properties that can be applied to nodes.',
  },
)

export type PublishedStyle = Static<typeof PublishedStyleSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the project.' }),
    name: Type.String({ description: 'The name of the project.' }),
  },
  {
    ref: 'Project',
    description: 'A Project can be identified by both the Project name, and the Project ID.',
  },
)

export type Project = Static<typeof ProjectSchema>

export const VersionSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for version' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time at which the version was created',
    }),
    label: Type.Union([
      Type.String({ description: 'The label given to the version in the editor' }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'The description of the version as entered in the editor' }),
      Type.Null(),
    ]),
    user: UserSchema,
    thumbnail_url: Type.Optional(
      Type.String({ description: 'A URL to a thumbnail image of the file version.' }),
    ),
  },
  { ref: 'Version', description: 'A version of a file' },
)

export type Version = Static<typeof VersionSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the folder.' }),
    sharing_audience_control: Type.Union(
      [
        Type.Literal('plan_view'),
        Type.Literal('plan_edit'),
        Type.Literal('invite_only'),
        Type.Literal('workspace_view'),
        Type.Literal('workspace_edit'),
      ],
      {
        description:
          'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
      },
    ),
  },
  {
    ref: 'CreateFolderRequest',
    additionalProperties: false,
    description: 'Properties for the folder to create.',
  },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const FolderSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the folder.' }),
    name: Type.String({ description: 'The name of the folder.' }),
    parent_folder_id: Type.Union([
      Type.String({
        description:
          "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
      }),
      Type.Null(),
    ]),
    sharing_audience_control: Type.Optional(
      Type.Union(
        [
          Type.Literal('plan_view'),
          Type.Literal('plan_edit'),
          Type.Literal('invite_only'),
          Type.Literal('workspace_view'),
          Type.Literal('workspace_edit'),
        ],
        { description: 'The audience that can access the folder.' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the folder was created.',
      }),
    ),
  },
  {
    ref: 'Folder',
    description:
      'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
  },
)

export type Folder = Static<typeof FolderSchema>

export const WebhookV2EventSchema = Type.Union(
  [
    Type.Literal('PING'),
    Type.Literal('FILE_UPDATE'),
    Type.Literal('FILE_VERSION_UPDATE'),
    Type.Literal('FILE_DELETE'),
    Type.Literal('LIBRARY_PUBLISH'),
    Type.Literal('FILE_COMMENT'),
    Type.Literal('DEV_MODE_STATUS_UPDATE'),
  ],
  {
    ref: 'WebhookV2Event',
    description: 'An enum representing the possible events that a webhook can subscribe to',
  },
)

export type WebhookV2Event = Static<typeof WebhookV2EventSchema>

export const WebhookV2StatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('PAUSED')], {
  ref: 'WebhookV2Status',
  description:
    'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
})

export type WebhookV2Status = Static<typeof WebhookV2StatusSchema>

export const WebhookV2Schema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the webhook' }),
    event_type: WebhookV2EventSchema,
    team_id: Type.String({
      description:
        'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
      deprecated: true,
    }),
    context: Type.String({
      description:
        'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
    }),
    context_id: Type.String({ description: 'The ID of the context this webhook is attached to' }),
    plan_api_id: Type.String({
      description: 'The plan API ID of the team or organization where this webhook was created',
    }),
    status: WebhookV2StatusSchema,
    client_id: Type.Union([
      Type.String({
        description: 'The client ID of the OAuth application that registered this webhook, if any',
      }),
      Type.Null(),
    ]),
    passcode: Type.String({
      description:
        'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
    }),
    endpoint: Type.String({
      description: 'The endpoint that will be hit when the webhook is triggered',
    }),
    description: Type.Union([
      Type.String({
        description:
          'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'WebhookV2',
    description: 'A description of an HTTP webhook (from Figma back to your application)',
  },
)

export type WebhookV2 = Static<typeof WebhookV2Schema>

export const WebhookV2RequestInfoSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the webhook' }),
    endpoint: Type.String({ description: 'The actual endpoint the request was sent to' }),
    payload: Type.Object(
      {},
      { description: 'The contents of the request that was sent to the endpoint' },
    ),
    sent_at: Type.String({
      format: 'date-time',
      description: 'UTC ISO 8601 timestamp of when the request was sent',
    }),
  },
  {
    ref: 'WebhookV2RequestInfo',
    description: 'Information regarding the request sent to a webhook endpoint',
  },
)

export type WebhookV2RequestInfo = Static<typeof WebhookV2RequestInfoSchema>

export const WebhookV2ResponseInfoSchema = Type.Union([
  Type.Object(
    {
      status: Type.String({ description: 'HTTP status code of the response' }),
      received_at: Type.String({
        format: 'date-time',
        description: 'UTC ISO 8601 timestamp of when the response was received',
      }),
    },
    {
      ref: 'WebhookV2ResponseInfo',
      description: 'Information regarding the reply sent back from a webhook endpoint',
    },
  ),
  Type.Null(),
])

export type WebhookV2ResponseInfo = Static<typeof WebhookV2ResponseInfoSchema>

export const WebhookV2RequestSchema = Type.Object(
  {
    webhook_id: Type.String({ description: 'The ID of the webhook the requests were sent to' }),
    request_info: WebhookV2RequestInfoSchema,
    response_info: WebhookV2ResponseInfoSchema,
    error_msg: Type.Union([
      Type.String({ description: 'Error message for this request. NULL if no error occurred' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'WebhookV2Request',
    description: 'Information regarding the most recent interactions sent to a webhook endpoint',
  },
)

export type WebhookV2Request = Static<typeof WebhookV2RequestSchema>

export const LibraryItemDataSchema = Type.Object(
  {
    key: Type.String({ description: 'Unique identifier for the library item' }),
    name: Type.String({ description: 'Name of the library item' }),
  },
  {
    ref: 'LibraryItemData',
    description:
      'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
  },
)

export type LibraryItemData = Static<typeof LibraryItemDataSchema>

export const CommentFragmentSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({ description: 'Comment text that is set if a fragment is text based' }),
    ),
    mention: Type.Optional(
      Type.String({ description: 'User id that is set if a fragment refers to a user mention' }),
    ),
  },
  {
    ref: 'CommentFragment',
    description:
      'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
  },
)

export type CommentFragment = Static<typeof CommentFragmentSchema>

export const WebhookBasePayloadSchema = Type.Object(
  {
    passcode: Type.String({
      description:
        'The passcode specified when the webhook was created, should match what was initially provided',
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'UTC ISO 8601 timestamp of when the event was triggered.',
    }),
    webhook_id: Type.String({ description: 'The id of the webhook that caused the callback' }),
  },
  { ref: 'WebhookBasePayload' },
)

export type WebhookBasePayload = Static<typeof WebhookBasePayloadSchema>

export const WebhookPingPayloadSchema = Type.Intersect(
  [WebhookBasePayloadSchema, Type.Object({ event_type: Type.Literal('PING') })],
  { ref: 'WebhookPingPayload' },
)

export type WebhookPingPayload = Static<typeof WebhookPingPayloadSchema>

export const WebhookFileUpdatePayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('FILE_UPDATE'),
      file_key: Type.String({ description: 'The key of the file that was updated' }),
      file_name: Type.String({ description: 'The name of the file that was updated' }),
    }),
  ],
  { ref: 'WebhookFileUpdatePayload' },
)

export type WebhookFileUpdatePayload = Static<typeof WebhookFileUpdatePayloadSchema>

export const WebhookFileDeletePayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('FILE_DELETE'),
      file_key: Type.String({ description: 'The key of the file that was deleted' }),
      file_name: Type.String({ description: 'The name of the file that was deleted' }),
      triggered_by: UserSchema,
    }),
  ],
  { ref: 'WebhookFileDeletePayload' },
)

export type WebhookFileDeletePayload = Static<typeof WebhookFileDeletePayloadSchema>

export const WebhookFileVersionUpdatePayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('FILE_VERSION_UPDATE'),
      created_at: Type.String({
        format: 'date-time',
        description: 'UTC ISO 8601 timestamp of when the version was created',
      }),
      description: Type.Optional(
        Type.String({ description: 'Description of the version in the version history' }),
      ),
      file_key: Type.String({ description: 'The key of the file that was updated' }),
      file_name: Type.String({ description: 'The name of the file that was updated' }),
      triggered_by: UserSchema,
      version_id: Type.String({ description: 'ID of the published version' }),
    }),
  ],
  { ref: 'WebhookFileVersionUpdatePayload' },
)

export type WebhookFileVersionUpdatePayload = Static<typeof WebhookFileVersionUpdatePayloadSchema>

export const WebhookLibraryPublishPayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('LIBRARY_PUBLISH'),
      created_components: Type.Array(LibraryItemDataSchema, {
        description: 'Components that were created by the library publish',
      }),
      created_styles: Type.Array(LibraryItemDataSchema, {
        description: 'Styles that were created by the library publish',
      }),
      created_variables: Type.Array(LibraryItemDataSchema, {
        description: 'Variables that were created by the library publish',
      }),
      modified_components: Type.Array(LibraryItemDataSchema, {
        description: 'Components that were modified by the library publish',
      }),
      modified_styles: Type.Array(LibraryItemDataSchema, {
        description: 'Styles that were modified by the library publish',
      }),
      modified_variables: Type.Array(LibraryItemDataSchema, {
        description: 'Variables that were modified by the library publish',
      }),
      deleted_components: Type.Array(LibraryItemDataSchema, {
        description: 'Components that were deleted by the library publish',
      }),
      deleted_styles: Type.Array(LibraryItemDataSchema, {
        description: 'Styles that were deleted by the library publish',
      }),
      deleted_variables: Type.Array(LibraryItemDataSchema, {
        description: 'Variables that were deleted by the library publish',
      }),
      description: Type.Optional(
        Type.String({ description: 'Description of the library publish' }),
      ),
      file_key: Type.String({ description: 'The key of the file that was published' }),
      file_name: Type.String({ description: 'The name of the file that was published' }),
      library_item: LibraryItemDataSchema,
      triggered_by: UserSchema,
    }),
  ],
  { ref: 'WebhookLibraryPublishPayload' },
)

export type WebhookLibraryPublishPayload = Static<typeof WebhookLibraryPublishPayloadSchema>

export const WebhookFileCommentPayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('FILE_COMMENT'),
      comment: Type.Array(CommentFragmentSchema, { description: 'Contents of the comment itself' }),
      comment_id: Type.String({ description: 'Unique identifier for comment' }),
      created_at: Type.String({
        format: 'date-time',
        description: 'The UTC ISO 8601 time at which the comment was left',
      }),
      file_key: Type.String({ description: 'The key of the file that was commented on' }),
      file_name: Type.String({ description: 'The name of the file that was commented on' }),
      mentions: Type.Optional(
        Type.Array(UserSchema, { description: 'Users that were mentioned in the comment' }),
      ),
      triggered_by: UserSchema,
    }),
  ],
  { ref: 'WebhookFileCommentPayload' },
)

export type WebhookFileCommentPayload = Static<typeof WebhookFileCommentPayloadSchema>

export const DevResourceSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of the dev resource' }),
    name: Type.String({ description: 'The name of the dev resource.' }),
    url: Type.String({ description: 'The URL of the dev resource.' }),
    file_key: Type.String({ description: 'The file key where the dev resource belongs.' }),
    node_id: Type.String({ description: 'The target node to attach the dev resource to.' }),
  },
  { ref: 'DevResource', description: 'A dev resource in a file' },
)

export type DevResource = Static<typeof DevResourceSchema>

export const WebhookDevModeStatusUpdatePayloadSchema = Type.Intersect(
  [
    WebhookBasePayloadSchema,
    Type.Object({
      event_type: Type.Literal('DEV_MODE_STATUS_UPDATE'),
      file_key: Type.String({ description: 'The key of the file that was updated' }),
      file_name: Type.String({ description: 'The name of the file that was updated' }),
      node_id: Type.String({
        description: 'The id of the node where the Dev Mode status changed. For example, "43:2"',
      }),
      related_links: Type.Array(DevResourceSchema, {
        description: 'An array of related links that have been applied to the layer in the file',
      }),
      status: Type.String({
        description: 'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"',
      }),
      triggered_by: UserSchema,
    }),
  ],
  { ref: 'WebhookDevModeStatusUpdatePayload' },
)

export type WebhookDevModeStatusUpdatePayload = Static<
  typeof WebhookDevModeStatusUpdatePayloadSchema
>

export const ActivityLogUserEntitySchema = Type.Object(
  {
    type: Type.Literal('user', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique stable id of the user.' }),
    name: Type.String({ description: 'Name of the user.' }),
    email: Type.String({ description: "Email associated with the user's account." }),
  },
  { ref: 'ActivityLogUserEntity', description: 'A Figma user' },
)

export type ActivityLogUserEntity = Static<typeof ActivityLogUserEntitySchema>

export const LinkAccessSchema = Type.Union(
  [
    Type.Literal('view'),
    Type.Literal('edit'),
    Type.Literal('org_view'),
    Type.Literal('org_edit'),
    Type.Literal('inherit'),
  ],
  { ref: 'LinkAccess', description: 'Access policy for users who have the link to the resource.' },
)

export type LinkAccess = Static<typeof LinkAccessSchema>

export const ActivityLogFileEntitySchema = Type.Object(
  {
    type: Type.Literal('file', { description: 'The type of entity.' }),
    key: Type.String({ description: 'Unique identifier of the file.' }),
    name: Type.String({ description: 'Name of the file.' }),
    editor_type: Type.Union([Type.Literal('figma'), Type.Literal('figjam')], {
      description: 'Indicates if the object is a file on Figma Design or FigJam.',
    }),
    link_access: LinkAccessSchema,
    proto_link_access: Type.Union(
      [Type.Literal('view'), Type.Literal('org_view'), Type.Literal('inherit')],
      { description: "Access policy for users who have the link to the file's prototype." },
    ),
  },
  { ref: 'ActivityLogFileEntity', description: 'A Figma Design or FigJam file' },
)

export type ActivityLogFileEntity = Static<typeof ActivityLogFileEntitySchema>

export const ActivityLogFileRepoEntitySchema = Type.Object(
  {
    type: Type.Literal('file_repo', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the file branch.' }),
    name: Type.String({ description: 'Name of the file.' }),
    main_file_key: Type.String({ description: 'Key of the main file.' }),
  },
  {
    ref: 'ActivityLogFileRepoEntity',
    description: 'A file branch that diverges from and can be merged back into the main file',
  },
)

export type ActivityLogFileRepoEntity = Static<typeof ActivityLogFileRepoEntitySchema>

export const ActivityLogProjectEntitySchema = Type.Object(
  {
    type: Type.Literal('project', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the project.' }),
    name: Type.String({ description: 'Name of the project.' }),
  },
  {
    ref: 'ActivityLogProjectEntity',
    description: 'A project that a collection of Figma files are grouped under',
  },
)

export type ActivityLogProjectEntity = Static<typeof ActivityLogProjectEntitySchema>

export const ActivityLogTeamEntitySchema = Type.Object(
  {
    type: Type.Literal('team', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the team.' }),
    name: Type.String({ description: 'Name of the team.' }),
  },
  {
    ref: 'ActivityLogTeamEntity',
    description: 'A Figma team that contains multiple users and projects',
  },
)

export type ActivityLogTeamEntity = Static<typeof ActivityLogTeamEntitySchema>

export const ActivityLogWorkspaceEntitySchema = Type.Object(
  {
    type: Type.Literal('workspace', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the workspace.' }),
    name: Type.String({ description: 'Name of the workspace.' }),
  },
  {
    ref: 'ActivityLogWorkspaceEntity',
    description:
      'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
  },
)

export type ActivityLogWorkspaceEntity = Static<typeof ActivityLogWorkspaceEntitySchema>

export const ActivityLogOrgEntitySchema = Type.Object(
  {
    type: Type.Literal('org', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the organization.' }),
    name: Type.String({ description: 'Name of the organization.' }),
  },
  { ref: 'ActivityLogOrgEntity', description: 'A Figma organization' },
)

export type ActivityLogOrgEntity = Static<typeof ActivityLogOrgEntitySchema>

export const ActivityLogPluginEntitySchema = Type.Object(
  {
    type: Type.Literal('plugin', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the plugin.' }),
    name: Type.String({ description: 'Name of the plugin.' }),
    editor_type: Type.Union([Type.Literal('figma'), Type.Literal('figjam')], {
      description: 'Indicates if the object is a plugin is available on Figma Design or FigJam.',
    }),
  },
  { ref: 'ActivityLogPluginEntity', description: 'A Figma plugin' },
)

export type ActivityLogPluginEntity = Static<typeof ActivityLogPluginEntitySchema>

export const ActivityLogWidgetEntitySchema = Type.Object(
  {
    type: Type.Literal('widget', { description: 'The type of entity.' }),
    id: Type.String({ description: 'Unique identifier of the widget.' }),
    name: Type.String({ description: 'Name of the widget.' }),
    editor_type: Type.Union([Type.Literal('figma'), Type.Literal('figjam')], {
      description: 'Indicates if the object is a widget available on Figma Design or FigJam.',
    }),
  },
  { ref: 'ActivityLogWidgetEntity', description: 'A Figma widget' },
)

export type ActivityLogWidgetEntity = Static<typeof ActivityLogWidgetEntitySchema>

export const ActivityLogSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the event.' }),
    timestamp: Type.Number({
      description: 'The timestamp of the event in seconds since the Unix epoch.',
    }),
    actor: Type.Union([
      Type.Object(
        {
          type: Type.Optional(Type.Literal('user', { description: 'The type of the user.' })),
          id: Type.Optional(Type.String({ description: 'The ID of the user.' })),
          name: Type.String({
            description:
              'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
          }),
          email: Type.Optional(Type.String({ description: 'The email of the user.' })),
        },
        { description: 'The user who performed the action.' },
      ),
      Type.Null(),
    ]),
    action: Type.Object(
      {
        type: Type.String({ description: 'The type of the action.' }),
        details: Type.Union([
          Type.Any({
            description:
              'Metadata of the action. Each action type supports its own metadata attributes.',
          }),
          Type.Null(),
        ]),
      },
      { description: 'The task or activity the actor performed.' },
    ),
    entity: Type.Union(
      [
        Type.Intersect([ActivityLogUserEntitySchema, Type.Object({ type: Type.Literal('user') })]),
        Type.Intersect([ActivityLogFileEntitySchema, Type.Object({ type: Type.Literal('file') })]),
        Type.Intersect([
          ActivityLogFileRepoEntitySchema,
          Type.Object({ type: Type.Literal('file_repo') }),
        ]),
        Type.Intersect([
          ActivityLogProjectEntitySchema,
          Type.Object({ type: Type.Literal('project') }),
        ]),
        Type.Intersect([ActivityLogTeamEntitySchema, Type.Object({ type: Type.Literal('team') })]),
        Type.Intersect([
          ActivityLogWorkspaceEntitySchema,
          Type.Object({ type: Type.Literal('workspace') }),
        ]),
        Type.Intersect([ActivityLogOrgEntitySchema, Type.Object({ type: Type.Literal('org') })]),
        Type.Intersect([
          ActivityLogPluginEntitySchema,
          Type.Object({ type: Type.Literal('plugin') }),
        ]),
        Type.Intersect([
          ActivityLogWidgetEntitySchema,
          Type.Object({ type: Type.Literal('widget') }),
        ]),
      ],
      {
        description:
          'The resource the actor took the action on. It can be a user, file, project or other resource types.',
      },
    ),
    context: Type.Object(
      {
        client_name: Type.Union([
          Type.String({
            description: 'The third-party application that triggered the event, if applicable.',
          }),
          Type.Null(),
        ]),
        ip_address: Type.String({
          description: 'The IP address from of the client that sent the event request.',
        }),
        is_figma_support_team_action: Type.Boolean({
          description: "If Figma's Support team triggered the event. This is either true or false.",
        }),
        org_id: Type.String({
          description: 'The id of the organization where the event took place.',
        }),
        team_id: Type.Union([
          Type.String({
            description:
              'The id of the team where the event took place -- if this took place in a specific team.',
          }),
          Type.Null(),
        ]),
      },
      { description: 'Contextual information about the event.' },
    ),
  },
  { ref: 'ActivityLog', description: 'An event returned by the Activity Logs API.' },
)

export type ActivityLog = Static<typeof ActivityLogSchema>

export const DeveloperLogActionSchema = Type.Object(
  {
    event_name: Type.String({
      description: 'The route path (for REST API requests) or tool name (for MCP server calls).',
    }),
    event_source: Type.Union([Type.Literal('rest_api'), Type.Literal('mcp_server')], {
      description: 'The source of the event.',
    }),
  },
  { ref: 'DeveloperLogAction', description: 'The API endpoint or tool that was called.' },
)

export type DeveloperLogAction = Static<typeof DeveloperLogActionSchema>

export const DeveloperLogActorSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        Type.Null(),
      ]),
    ),
    user_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        Type.Null(),
      ]),
    ),
    user_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        }),
        Type.Null(),
      ]),
    ),
    token_name: Type.String({
      description: 'The name of the token, or the OAuth app name for OAuth tokens.',
    }),
    token_type: Type.Union(
      [
        Type.Literal('developer_token'),
        Type.Literal('plan_access_token'),
        Type.Literal('oauth_token'),
      ],
      { description: 'The type of token used for authentication.' },
    ),
  },
  { ref: 'DeveloperLogActor', description: 'The token used and associated user for the request.' },
)

export type DeveloperLogActor = Static<typeof DeveloperLogActorSchema>

export const DeveloperLogResourceSchema = Type.Object(
  {
    id_or_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('file'), Type.Literal('team'), Type.Literal('project')], {
          description:
            'The type of resource; null for requests without an associated resource (e.g. activity logs).',
        }),
        Type.Null(),
      ]),
    ),
    org_id: Type.String({
      description:
        'The ID of the organization associated with the request (e.g. that owns the resource).',
    }),
  },
  { ref: 'DeveloperLogResource', description: 'The resource accessed by the request.' },
)

export type DeveloperLogResource = Static<typeof DeveloperLogResourceSchema>

export const DeveloperLogContextSchema = Type.Object(
  {
    ip_address: Type.String({ description: 'The IP address of the client that made the request.' }),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'The city of the client, if available.' }),
        Type.Null(),
      ]),
    ),
    country_region: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region of the client, if available.' }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'The country of the client, if available.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DeveloperLogContext', description: 'Context about the request.' },
)

export type DeveloperLogContext = Static<typeof DeveloperLogContextSchema>

export const DeveloperLogSchema = Type.Object(
  {
    uuid: Type.String({ description: 'The unique identifier of the log entry.' }),
    timestamp: Type.String({ description: 'The ISO 8601 timestamp of when the request was made.' }),
    action: DeveloperLogActionSchema,
    actor: DeveloperLogActorSchema,
    resource: DeveloperLogResourceSchema,
    context: DeveloperLogContextSchema,
  },
  {
    ref: 'DeveloperLog',
    description:
      'A log entry from the Developer Log, representing a REST API or MCP server request.',
  },
)

export type DeveloperLog = Static<typeof DeveloperLogSchema>

export const AiUsageDailyRowSchema = Type.Object(
  {
    plan_id: Type.String({ description: 'The id of the plan the usage belongs to.' }),
    user_id: Type.String({ description: 'The id of the Figma user that consumed the credits.' }),
    user_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
        }),
        Type.Null(),
      ]),
    ),
    day: Type.String({
      description: 'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
    }),
    editor_type: Type.Union(
      [
        Type.Literal('design'),
        Type.Literal('figjam'),
        Type.Literal('slides'),
        Type.Literal('sites'),
        Type.Literal('buzz'),
        Type.Literal('make'),
        Type.Literal('not_applicable'),
      ],
      {
        description:
          'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
      },
    ),
    seat_credits_sum: Type.Integer({
      description:
        'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
    }),
    plan_credits_sum: Type.Integer({
      description:
        'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
    }),
    workspace_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        }),
        Type.Null(),
      ]),
    ),
    workspace_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        }),
        Type.Null(),
      ]),
    ),
    team_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
        }),
        Type.Null(),
      ]),
    ),
    team_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
        }),
        Type.Null(),
      ]),
    ),
    license_group_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        }),
        Type.Null(),
      ]),
    ),
    license_group_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        }),
        Type.Null(),
      ]),
    ),
    metering_period_start: Type.String({
      description:
        'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
    }),
    metering_period_end: Type.String({
      description:
        'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
    }),
  },
  {
    ref: 'AiUsageDailyRow',
    description: 'A single per-user, per-day AI credit usage aggregate for the plan.',
  },
)

export type AiUsageDailyRow = Static<typeof AiUsageDailyRowSchema>

export const PaymentStatusSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('UNPAID'), Type.Literal('PAID'), Type.Literal('TRIAL')], {
        description:
          'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
      }),
    ),
  },
  { ref: 'PaymentStatus', description: "An object describing the user's payment status." },
)

export type PaymentStatus = Static<typeof PaymentStatusSchema>

export const PaymentInformationSchema = Type.Object(
  {
    user_id: Type.String({
      description:
        'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
    }),
    resource_id: Type.String({
      description:
        'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
    }),
    resource_type: Type.Union(
      [Type.Literal('PLUGIN'), Type.Literal('WIDGET'), Type.Literal('COMMUNITY_FILE')],
      { description: 'The type of the resource.' },
    ),
    payment_status: PaymentStatusSchema,
    date_of_purchase: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
      }),
    ),
  },
  {
    ref: 'PaymentInformation',
    description:
      "An object describing a user's payment information for a plugin, widget, or Community file.",
  },
)

export type PaymentInformation = Static<typeof PaymentInformationSchema>

export const VariableScopeSchema = Type.Union(
  [
    Type.Literal('ALL_SCOPES'),
    Type.Literal('TEXT_CONTENT'),
    Type.Literal('CORNER_RADIUS'),
    Type.Literal('WIDTH_HEIGHT'),
    Type.Literal('GAP'),
    Type.Literal('ALL_FILLS'),
    Type.Literal('FRAME_FILL'),
    Type.Literal('SHAPE_FILL'),
    Type.Literal('TEXT_FILL'),
    Type.Literal('STROKE_COLOR'),
    Type.Literal('STROKE_FLOAT'),
    Type.Literal('EFFECT_FLOAT'),
    Type.Literal('EFFECT_COLOR'),
    Type.Literal('OPACITY'),
    Type.Literal('COLOR_OPACITY'),
    Type.Literal('FONT_FAMILY'),
    Type.Literal('FONT_STYLE'),
    Type.Literal('FONT_WEIGHT'),
    Type.Literal('FONT_SIZE'),
    Type.Literal('LINE_HEIGHT'),
    Type.Literal('LETTER_SPACING'),
    Type.Literal('PARAGRAPH_SPACING'),
    Type.Literal('PARAGRAPH_INDENT'),
    Type.Literal('FONT_VARIATIONS'),
  ],
  {
    ref: 'VariableScope',
    description:
      'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
  },
)

export type VariableScope = Static<typeof VariableScopeSchema>

export const VariableCodeSyntaxSchema = Type.Object(
  {
    WEB: Type.Optional(Type.String()),
    ANDROID: Type.Optional(Type.String()),
    iOS: Type.Optional(Type.String()),
  },
  {
    ref: 'VariableCodeSyntax',
    description:
      'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
  },
)

export type VariableCodeSyntax = Static<typeof VariableCodeSyntaxSchema>

export const VariableComposedColorSchema = Type.Union(
  [
    Type.Object({ color: Type.Union([RGBSchema, RGBASchema]), opacity: VariableAliasSchema }),
    Type.Object({
      color: VariableAliasSchema,
      opacity: Type.Union([Type.Number(), VariableAliasSchema]),
    }),
  ],
  { ref: 'VariableComposedColor', description: 'A color with an independently authored opacity.' },
)

export type VariableComposedColor = Static<typeof VariableComposedColorSchema>

export const VariableValueSchema = Type.Union(
  [
    Type.Boolean(),
    Type.Number(),
    Type.String(),
    RGBSchema,
    RGBASchema,
    VariableAliasSchema,
    VariableComposedColorSchema,
    Type.Null(),
  ],
  {
    ref: 'VariableValue',
    description:
      "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  },
)

export type VariableValue = Static<typeof VariableValueSchema>

export const LocalVariableCollectionSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of this variable collection.' }),
    name: Type.String({ description: 'The name of this variable collection.' }),
    key: Type.String({ description: 'The key of this variable collection.' }),
    modes: Type.Array(
      Type.Object({
        modeId: Type.String({ description: 'The unique identifier of this mode.' }),
        parentModeId: Type.Optional(
          Type.String({
            description:
              "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
          }),
        ),
        name: Type.String({ description: 'The name of this mode.' }),
      }),
      { description: 'The modes of this variable collection.' },
    ),
    defaultModeId: Type.String({ description: 'The id of the default mode.' }),
    remote: Type.Boolean({ description: 'Whether this variable collection is remote.' }),
    isExtension: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable collection is an extension of another variable collection.',
      }),
    ),
    parentVariableCollectionId: Type.Optional(
      Type.String({
        description:
          'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
      }),
    ),
    rootVariableCollectionId: Type.Optional(
      Type.String({
        description:
          "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
      }),
    ),
    variableOverrides: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), VariableValueSchema), {
        description:
          'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
      }),
    ),
    hiddenFromPublishing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    variableIds: Type.Array(Type.String(), {
      description:
        'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
    }),
  },
  {
    ref: 'LocalVariableCollection',
    description: 'A grouping of related Variable objects each with the same modes.',
  },
)

export type LocalVariableCollection = Static<typeof LocalVariableCollectionSchema>

export const LocalVariableSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of this variable.' }),
    name: Type.String({ description: 'The name of this variable.' }),
    key: Type.String({ description: 'The key of this variable.' }),
    variableCollectionId: Type.String({
      description: 'The id of the variable collection that contains this variable.',
    }),
    resolvedType: VariableResolvedDataTypeSchema,
    valuesByMode: Type.Record(
      Type.String(),
      Type.Union([
        Type.Boolean(),
        Type.Number(),
        Type.String(),
        RGBASchema,
        VariableAliasSchema,
        VariableComposedColorSchema,
      ]),
      { description: 'The values for each mode of this variable.' },
    ),
    remote: Type.Boolean({ description: 'Whether this variable is remote.' }),
    description: Type.String({ description: 'The description of this variable.' }),
    hiddenFromPublishing: Type.Boolean({
      description:
        'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
    }),
    scopes: Type.Array(VariableScopeSchema, {
      description:
        'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
    }),
    codeSyntax: VariableCodeSyntaxSchema,
    deletedButReferenced: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
        default: false,
      }),
    ),
  },
  {
    ref: 'LocalVariable',
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  },
)

export type LocalVariable = Static<typeof LocalVariableSchema>

export const PublishedVariableCollectionSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of this variable collection.' }),
    subscribed_id: Type.String({
      description:
        'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
    }),
    name: Type.String({ description: 'The name of this variable collection.' }),
    key: Type.String({ description: 'The key of this variable collection.' }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
    }),
  },
  {
    ref: 'PublishedVariableCollection',
    description: 'A grouping of related Variable objects each with the same modes.',
  },
)

export type PublishedVariableCollection = Static<typeof PublishedVariableCollectionSchema>

export const PublishedVariableSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of this variable.' }),
    subscribed_id: Type.String({
      description:
        'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
    }),
    name: Type.String({ description: 'The name of this variable.' }),
    key: Type.String({ description: 'The key of this variable.' }),
    variableCollectionId: Type.String({
      description: 'The id of the variable collection that contains this variable.',
    }),
    resolvedDataType: VariableResolvedDataTypeSchema,
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The UTC ISO 8601 time at which the variable was last updated.',
    }),
  },
  {
    ref: 'PublishedVariable',
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  },
)

export type PublishedVariable = Static<typeof PublishedVariableSchema>

export const VariableCollectionCreateSchema = Type.Object(
  {
    action: Type.Literal('CREATE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: Type.Optional(Type.String({ description: 'A temporary id for this variable collection.' })),
    name: Type.String({ description: 'The name of this variable collection.' }),
    initialModeId: Type.Optional(
      Type.String({
        description:
          'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
      }),
    ),
    hiddenFromPublishing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    parentVariableCollectionId: Type.Optional(
      Type.String({
        description:
          'The id of the parent variable collection that this variable collection is extending from.',
      }),
    ),
    initialModeIdToParentModeIdMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
      }),
    ),
  },
  {
    ref: 'VariableCollectionCreate',
    description: 'An object that contains details about creating a `VariableCollection`.',
  },
)

export type VariableCollectionCreate = Static<typeof VariableCollectionCreateSchema>

export const VariableCollectionUpdateSchema = Type.Object(
  {
    action: Type.Literal('UPDATE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: Type.String({ description: 'The id of the variable collection to update.' }),
    name: Type.Optional(Type.String({ description: 'The name of this variable collection.' })),
    hiddenFromPublishing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
  },
  {
    ref: 'VariableCollectionUpdate',
    description: 'An object that contains details about updating a `VariableCollection`.',
  },
)

export type VariableCollectionUpdate = Static<typeof VariableCollectionUpdateSchema>

export const VariableCollectionDeleteSchema = Type.Object(
  {
    action: Type.Literal('DELETE', {
      description: 'The action to perform for the variable collection.',
    }),
    id: Type.String({ description: 'The id of the variable collection to delete.' }),
  },
  {
    ref: 'VariableCollectionDelete',
    description: 'An object that contains details about deleting a `VariableCollection`.',
  },
)

export type VariableCollectionDelete = Static<typeof VariableCollectionDeleteSchema>

export const VariableCollectionChangeSchema = Type.Union(
  [
    Type.Intersect([
      VariableCollectionCreateSchema,
      Type.Object({ action: Type.Literal('CREATE') }),
    ]),
    Type.Intersect([
      VariableCollectionUpdateSchema,
      Type.Object({ action: Type.Literal('UPDATE') }),
    ]),
    Type.Intersect([
      VariableCollectionDeleteSchema,
      Type.Object({ action: Type.Literal('DELETE') }),
    ]),
  ],
  { ref: 'VariableCollectionChange' },
)

export type VariableCollectionChange = Static<typeof VariableCollectionChangeSchema>

export const VariableModeCreateSchema = Type.Object(
  {
    action: Type.Literal('CREATE', { description: 'The action to perform for the variable mode.' }),
    id: Type.Optional(Type.String({ description: 'A temporary id for this variable mode.' })),
    name: Type.String({ description: 'The name of this variable mode.' }),
    variableCollectionId: Type.String({
      description:
        'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
    }),
  },
  {
    ref: 'VariableModeCreate',
    description: 'An object that contains details about creating a `VariableMode`.',
  },
)

export type VariableModeCreate = Static<typeof VariableModeCreateSchema>

export const VariableModeUpdateSchema = Type.Object(
  {
    action: Type.Literal('UPDATE', { description: 'The action to perform for the variable mode.' }),
    id: Type.String({ description: 'The id of the variable mode to update.' }),
    name: Type.Optional(Type.String({ description: 'The name of this variable mode.' })),
    variableCollectionId: Type.String({
      description:
        'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
    }),
  },
  {
    ref: 'VariableModeUpdate',
    description: 'An object that contains details about updating a `VariableMode`.',
  },
)

export type VariableModeUpdate = Static<typeof VariableModeUpdateSchema>

export const VariableModeDeleteSchema = Type.Object(
  {
    action: Type.Literal('DELETE', { description: 'The action to perform for the variable mode.' }),
    id: Type.String({
      description:
        'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
    }),
  },
  {
    ref: 'VariableModeDelete',
    description: 'An object that contains details about deleting a `VariableMode`.',
  },
)

export type VariableModeDelete = Static<typeof VariableModeDeleteSchema>

export const VariableModeChangeSchema = Type.Union(
  [
    Type.Intersect([VariableModeCreateSchema, Type.Object({ action: Type.Literal('CREATE') })]),
    Type.Intersect([VariableModeUpdateSchema, Type.Object({ action: Type.Literal('UPDATE') })]),
    Type.Intersect([VariableModeDeleteSchema, Type.Object({ action: Type.Literal('DELETE') })]),
  ],
  { ref: 'VariableModeChange' },
)

export type VariableModeChange = Static<typeof VariableModeChangeSchema>

export const VariableCreateSchema = Type.Object(
  {
    action: Type.Literal('CREATE', { description: 'The action to perform for the variable.' }),
    id: Type.Optional(Type.String({ description: 'A temporary id for this variable.' })),
    name: Type.String({ description: 'The name of this variable.' }),
    variableCollectionId: Type.String({
      description:
        'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
    }),
    resolvedType: VariableResolvedDataTypeSchema,
    description: Type.Optional(Type.String({ description: 'The description of this variable.' })),
    hiddenFromPublishing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    scopes: Type.Optional(
      Type.Array(VariableScopeSchema, {
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      }),
    ),
    codeSyntax: Type.Optional(VariableCodeSyntaxSchema),
  },
  {
    ref: 'VariableCreate',
    description: 'An object that contains details about creating a `Variable`.',
  },
)

export type VariableCreate = Static<typeof VariableCreateSchema>

export const VariableUpdateSchema = Type.Object(
  {
    action: Type.Literal('UPDATE', { description: 'The action to perform for the variable.' }),
    id: Type.String({ description: 'The id of the variable to update.' }),
    name: Type.Optional(Type.String({ description: 'The name of this variable.' })),
    description: Type.Optional(Type.String({ description: 'The description of this variable.' })),
    hiddenFromPublishing: Type.Optional(
      Type.Boolean({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
        default: false,
      }),
    ),
    scopes: Type.Optional(
      Type.Array(VariableScopeSchema, {
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      }),
    ),
    codeSyntax: Type.Optional(VariableCodeSyntaxSchema),
  },
  {
    ref: 'VariableUpdate',
    description: 'An object that contains details about updating a `Variable`.',
  },
)

export type VariableUpdate = Static<typeof VariableUpdateSchema>

export const VariableDeleteSchema = Type.Object(
  {
    action: Type.Literal('DELETE', { description: 'The action to perform for the variable.' }),
    id: Type.String({ description: 'The id of the variable to delete.' }),
  },
  {
    ref: 'VariableDelete',
    description: 'An object that contains details about deleting a `Variable`.',
  },
)

export type VariableDelete = Static<typeof VariableDeleteSchema>

export const VariableChangeSchema = Type.Union(
  [
    Type.Intersect([VariableCreateSchema, Type.Object({ action: Type.Literal('CREATE') })]),
    Type.Intersect([VariableUpdateSchema, Type.Object({ action: Type.Literal('UPDATE') })]),
    Type.Intersect([VariableDeleteSchema, Type.Object({ action: Type.Literal('DELETE') })]),
  ],
  { ref: 'VariableChange' },
)

export type VariableChange = Static<typeof VariableChangeSchema>

export const VariableModeValueSchema = Type.Object(
  {
    variableId: Type.String({
      description: 'The target variable. You can use the temporary id of a variable.',
    }),
    modeId: Type.String({
      description:
        'Must correspond to a mode in the variable collection that contains the target variable.',
    }),
    value: VariableValueSchema,
  },
  {
    ref: 'VariableModeValue',
    description:
      'An object that represents a value for a given mode of a variable. All properties are required.',
  },
)

export type VariableModeValue = Static<typeof VariableModeValueSchema>

export const LibraryAnalyticsComponentActionsByAssetSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    component_key: Type.String({ description: 'Unique, stable id of the component.' }),
    component_name: Type.String({ description: 'Name of the component.' }),
    component_set_key: Type.Optional(
      Type.String({
        description: 'Unique, stable id of the component set that this component belongs to.',
      }),
    ),
    component_set_name: Type.Optional(
      Type.String({ description: 'Name of the component set that this component belongs to.' }),
    ),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsComponentActionsByAsset',
    description: 'Library analytics component actions data broken down by asset.',
  },
)

export type LibraryAnalyticsComponentActionsByAsset = Static<
  typeof LibraryAnalyticsComponentActionsByAssetSchema
>

export const LibraryAnalyticsComponentActionsByTeamSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: Type.String({ description: 'The name of the team using the library.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsComponentActionsByTeam',
    description: 'Library analytics action data broken down by team.',
  },
)

export type LibraryAnalyticsComponentActionsByTeam = Static<
  typeof LibraryAnalyticsComponentActionsByTeamSchema
>

export const LibraryAnalyticsComponentUsagesByAssetSchema = Type.Object(
  {
    component_key: Type.String({ description: 'Unique, stable id of the component.' }),
    component_name: Type.String({ description: 'Name of the component.' }),
    component_set_key: Type.Optional(
      Type.String({
        description: 'Unique, stable id of the component set that this component belongs to.',
      }),
    ),
    component_set_name: Type.Optional(
      Type.String({ description: 'Name of the component set that this component belongs to.' }),
    ),
    usages: Type.Number({
      description: 'The number of instances of the component within the organization.',
    }),
    teams_using: Type.Number({
      description: 'The number of teams using the component within the organization.',
    }),
    files_using: Type.Number({
      description: 'The number of files using the component within the organization.',
    }),
  },
  {
    ref: 'LibraryAnalyticsComponentUsagesByAsset',
    description: 'Library analytics component usage data broken down by component.',
  },
)

export type LibraryAnalyticsComponentUsagesByAsset = Static<
  typeof LibraryAnalyticsComponentUsagesByAssetSchema
>

export const LibraryAnalyticsComponentUsagesByFileSchema = Type.Object(
  {
    file_name: Type.String({ description: 'The name of the file using the library.' }),
    team_name: Type.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: Type.Number({
      description: 'The number of component instances from the library used within the file.',
    }),
  },
  {
    ref: 'LibraryAnalyticsComponentUsagesByFile',
    description: 'Library analytics component usage data broken down by file.',
  },
)

export type LibraryAnalyticsComponentUsagesByFile = Static<
  typeof LibraryAnalyticsComponentUsagesByFileSchema
>

export const LibraryAnalyticsStyleActionsByAssetSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    style_key: Type.String({ description: 'Unique, stable id of the style.' }),
    style_name: Type.String({ description: 'The name of the style.' }),
    style_type: Type.String({ description: 'The type of the style.' }),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsStyleActionsByAsset',
    description: 'Library analytics style actions data broken down by asset.',
  },
)

export type LibraryAnalyticsStyleActionsByAsset = Static<
  typeof LibraryAnalyticsStyleActionsByAssetSchema
>

export const LibraryAnalyticsStyleActionsByTeamSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: Type.String({ description: 'The name of the team using the library.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsStyleActionsByTeam',
    description: 'Library analytics style action data broken down by team.',
  },
)

export type LibraryAnalyticsStyleActionsByTeam = Static<
  typeof LibraryAnalyticsStyleActionsByTeamSchema
>

export const LibraryAnalyticsStyleUsagesByAssetSchema = Type.Object(
  {
    style_key: Type.String({ description: 'Unique, stable id of the style.' }),
    style_name: Type.String({ description: 'The name of the style.' }),
    style_type: Type.String({ description: 'The type of the style.' }),
    usages: Type.Number({
      description: 'The number of usages of the style within the organization.',
    }),
    teams_using: Type.Number({
      description: 'The number of teams using the style within the organization.',
    }),
    files_using: Type.Number({
      description: 'The number of files using the style within the organization.',
    }),
  },
  {
    ref: 'LibraryAnalyticsStyleUsagesByAsset',
    description: 'Library analytics style usage data broken down by component.',
  },
)

export type LibraryAnalyticsStyleUsagesByAsset = Static<
  typeof LibraryAnalyticsStyleUsagesByAssetSchema
>

export const LibraryAnalyticsStyleUsagesByFileSchema = Type.Object(
  {
    file_name: Type.String({ description: 'The name of the file using the library.' }),
    team_name: Type.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: Type.Number({
      description: 'The number of times styles from this library are used within the file.',
    }),
  },
  {
    ref: 'LibraryAnalyticsStyleUsagesByFile',
    description: 'Library analytics style usage data broken down by file.',
  },
)

export type LibraryAnalyticsStyleUsagesByFile = Static<
  typeof LibraryAnalyticsStyleUsagesByFileSchema
>

export const LibraryAnalyticsVariableActionsByAssetSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    variable_key: Type.String({ description: 'Unique, stable id of the variable.' }),
    variable_name: Type.String({ description: 'The name of the variable.' }),
    variable_type: Type.String({ description: 'The type of the variable.' }),
    collection_key: Type.String({
      description: 'Unique, stable id of the collection the variable belongs to.',
    }),
    collection_name: Type.String({
      description: 'The name of the collection the variable belongs to.',
    }),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsVariableActionsByAsset',
    description: 'Library analytics variable actions data broken down by asset.',
  },
)

export type LibraryAnalyticsVariableActionsByAsset = Static<
  typeof LibraryAnalyticsVariableActionsByAssetSchema
>

export const LibraryAnalyticsVariableActionsByTeamSchema = Type.Object(
  {
    week: Type.String({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: Type.String({ description: 'The name of the team using the library.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the team belongs to.' }),
    ),
    detachments: Type.Number({ description: 'The number of detach events for this period.' }),
    insertions: Type.Number({ description: 'The number of insertion events for this period.' }),
  },
  {
    ref: 'LibraryAnalyticsVariableActionsByTeam',
    description: 'Library analytics variable action data broken down by team.',
  },
)

export type LibraryAnalyticsVariableActionsByTeam = Static<
  typeof LibraryAnalyticsVariableActionsByTeamSchema
>

export const LibraryAnalyticsVariableUsagesByAssetSchema = Type.Object(
  {
    variable_key: Type.String({ description: 'Unique, stable id of the variable.' }),
    variable_name: Type.String({ description: 'The name of the variable.' }),
    variable_type: Type.String({ description: 'The type of the variable.' }),
    collection_key: Type.String({
      description: 'Unique, stable id of the collection the variable belongs to.',
    }),
    collection_name: Type.String({
      description: 'The name of the collection the variable belongs to.',
    }),
    usages: Type.Number({
      description: 'The number of usages of the variable within the organization.',
    }),
    teams_using: Type.Number({
      description: 'The number of teams using the variable within the organization.',
    }),
    files_using: Type.Number({
      description: 'The number of files using the variable within the organization.',
    }),
  },
  {
    ref: 'LibraryAnalyticsVariableUsagesByAsset',
    description: 'Library analytics variable usage data broken down by component.',
  },
)

export type LibraryAnalyticsVariableUsagesByAsset = Static<
  typeof LibraryAnalyticsVariableUsagesByAssetSchema
>

export const LibraryAnalyticsVariableUsagesByFileSchema = Type.Object(
  {
    file_name: Type.String({ description: 'The name of the file using the library.' }),
    team_name: Type.String({ description: 'The name of the team the file belongs to.' }),
    workspace_name: Type.Optional(
      Type.String({ description: 'The name of the workspace that the file belongs to.' }),
    ),
    usages: Type.Number({
      description: 'The number of times variables from this library are used within the file.',
    }),
  },
  {
    ref: 'LibraryAnalyticsVariableUsagesByFile',
    description: 'Library analytics variable usage data broken down by file.',
  },
)

export type LibraryAnalyticsVariableUsagesByFile = Static<
  typeof LibraryAnalyticsVariableUsagesByFileSchema
>

export const ResponsePaginationSchema = Type.Object(
  {
    prev_page: Type.Optional(
      Type.String({ description: 'A URL that calls the previous page of the response.' }),
    ),
    next_page: Type.Optional(
      Type.String({ description: 'A URL that calls the next page of the response.' }),
    ),
  },
  {
    ref: 'ResponsePagination',
    description:
      'If pagination is needed due to the length of the response, identifies the next and previous pages.',
  },
)

export type ResponsePagination = Static<typeof ResponsePaginationSchema>

export const ResponseCursorSchema = Type.Object(
  { before: Type.Optional(Type.Number()), after: Type.Optional(Type.Number()) },
  { ref: 'ResponseCursor', description: 'Pagination cursor' },
)

export type ResponseCursor = Static<typeof ResponseCursorSchema>

export const ErrorResponsePayloadWithErrMessageSchema = Type.Object(
  {
    status: Type.Number({ description: 'Status code' }),
    err: Type.String({ description: 'A string describing the error' }),
  },
  {
    ref: 'ErrorResponsePayloadWithErrMessage',
    description: 'A response indicating an error occurred.',
  },
)

export type ErrorResponsePayloadWithErrMessage = Static<
  typeof ErrorResponsePayloadWithErrMessageSchema
>

export const ErrorResponsePayloadWithErrorBooleanSchema = Type.Object(
  {
    error: Type.Literal(true, {
      description: 'For erroneous requests, this value is always `true`.',
    }),
    status: Type.Number({ description: 'Status code' }),
    message: Type.String({ description: 'A string describing the error' }),
  },
  {
    ref: 'ErrorResponsePayloadWithErrorBoolean',
    description: 'A response indicating an error occurred.',
  },
)

export type ErrorResponsePayloadWithErrorBoolean = Static<
  typeof ErrorResponsePayloadWithErrorBooleanSchema
>

export const RoleSchema = Type.Union(
  [Type.Literal('owner'), Type.Literal('editor'), Type.Literal('viewer')],
  {
    ref: 'Role',
    description: 'The role of the user making the API request in relation to the resource.',
  },
)

export type Role = Static<typeof RoleSchema>

export const CreateTeamRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the team.' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'A description of the team.' }), Type.Null()]),
    ),
    sharing_audience_control: Type.Union(
      [
        Type.Literal('org_view'),
        Type.Literal('org_edit'),
        Type.Literal('invite_only'),
        Type.Literal('workspace_view'),
        Type.Literal('workspace_edit'),
      ],
      {
        description:
          'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
      },
    ),
    org_discoverability: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('hidden'), Type.Literal('discoverable')], {
          description:
            'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
        }),
        Type.Null(),
      ]),
    ),
    workspace_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The workspace in which to create the team. Required for workspace audiences.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateTeamRequest',
    additionalProperties: false,
    description: 'Properties for the team to create.',
  },
)

export type CreateTeamRequest = Static<typeof CreateTeamRequestSchema>

export const InviteTeamMembersRequestSchema = Type.Object(
  {
    emails: Type.Array(Type.String({ format: 'email' }), {
      minItems: 1,
      maxItems: 99,
      description: 'The email addresses to invite.',
    }),
    role: Type.Union([Type.Literal('viewer'), Type.Literal('editor'), Type.Literal('admin')], {
      description: 'The role to grant each invited member. Existing roles are never downgraded.',
    }),
  },
  {
    ref: 'InviteTeamMembersRequest',
    additionalProperties: false,
    description: 'Members to invite to a team and the role to assign them.',
  },
)

export type InviteTeamMembersRequest = Static<typeof InviteTeamMembersRequestSchema>

export const TeamSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the team.' }),
    name: Type.String({ description: 'The name of the team.' }),
    description: Type.Union([
      Type.String({ description: 'A description of the team.' }),
      Type.Null(),
    ]),
    sharing_audience_control: Type.Union(
      [
        Type.Literal('org_view'),
        Type.Literal('org_edit'),
        Type.Literal('invite_only'),
        Type.Literal('workspace_view'),
        Type.Literal('workspace_edit'),
      ],
      { description: 'The audience that can discover and join the team.' },
    ),
    org_discoverability: Type.Union([
      Type.Union([Type.Literal('hidden'), Type.Literal('discoverable')], {
        description: 'Whether organization members can discover an invite-only team.',
      }),
      Type.Null(),
    ]),
    workspace_id: Type.Union([
      Type.String({ description: 'The workspace containing the team.' }),
      Type.Null(),
    ]),
    owner_user_id: Type.Union([
      Type.String({ description: 'The ID of the user who owns the team.' }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The time at which the team was created.',
    }),
  },
  { ref: 'Team', description: 'A Figma team.' },
)

export type Team = Static<typeof TeamSchema>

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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: 'The name of the file as it appears in the editor.' }),
            role: RoleSchema,
            lastModified: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the file was last modified.',
            }),
            editorType: Type.Union([Type.Literal('figma'), Type.Literal('figjam')], {
              description: 'The type of editor associated with this file.',
            }),
            thumbnailUrl: Type.Optional(
              Type.String({ description: 'A URL to a thumbnail image of the file.' }),
            ),
            version: Type.String({
              description:
                'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
            }),
            document: DocumentNodeSchema,
            components: Type.Record(Type.String(), ComponentSchema, {
              description: 'A mapping from component IDs to component metadata.',
            }),
            componentSets: Type.Record(Type.String(), ComponentSetSchema, {
              description: 'A mapping from component set IDs to component set metadata.',
            }),
            schemaVersion: Type.Optional(
              Type.Number({
                description: 'The version of the file schema that this file uses.',
                default: 0,
              }),
            ),
            styles: Type.Record(Type.String(), StyleSchema, {
              description: 'A mapping from style IDs to style metadata.',
            }),
            linkAccess: Type.Optional(
              Type.String({ description: 'The share permission level of the file link.' }),
            ),
            mainFileKey: Type.Optional(
              Type.String({
                description:
                  'The key of the main file for this file. If present, this file is a component or component set.',
              }),
            ),
            branches: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.String({ description: 'The key of the branch.' }),
                  name: Type.String({ description: 'The name of the branch.' }),
                  thumbnail_url: Type.String({
                    description: 'A URL to a thumbnail image of the branch.',
                  }),
                  last_modified: Type.String({
                    format: 'date-time',
                    description: 'The UTC ISO 8601 time at which the branch was last modified.',
                  }),
                }),
                { description: 'A list of branches for this file.' },
              ),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetFileNodesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: 'The name of the file as it appears in the editor.' }),
            role: RoleSchema,
            lastModified: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the file was last modified.',
            }),
            editorType: Type.Union([Type.Literal('figma'), Type.Literal('figjam')], {
              description: 'The type of editor associated with this file.',
            }),
            thumbnailUrl: Type.String({ description: 'A URL to a thumbnail image of the file.' }),
            version: Type.String({
              description:
                'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
            }),
            nodes: Type.Record(
              Type.String(),
              Type.Object({
                document: NodeSchema,
                components: Type.Record(Type.String(), ComponentSchema, {
                  description: 'A mapping from component IDs to component metadata.',
                }),
                componentSets: Type.Record(Type.String(), ComponentSetSchema, {
                  description: 'A mapping from component set IDs to component set metadata.',
                }),
                schemaVersion: Type.Optional(
                  Type.Number({
                    description: 'The version of the file schema that this file uses.',
                    default: 0,
                  }),
                ),
                styles: Type.Record(Type.String(), StyleSchema, {
                  description: 'A mapping from style IDs to style metadata.',
                }),
              }),
              { description: 'A mapping from node IDs to node metadata.' },
            ),
          }),
        ),
      ),
    },
  },
}
export const GetImagesResponseResponse = {
  description: 'Response from the GET /v1/images/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            err: Type.Null({
              description: 'For successful requests, this value is always `null`.',
            }),
            images: Type.Record(
              Type.String(),
              Type.Union([
                Type.String({ format: 'uri', description: 'A URL to the requested image.' }),
                Type.Null(),
              ]),
              { description: 'A map from node IDs to URLs of the rendered images.' },
            ),
          }),
        ),
      ),
    },
  },
}
export const GetImageFillsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            status: Type.Literal(200, { description: 'Status code' }),
            meta: Type.Object({
              images: Type.Record(
                Type.String(),
                Type.String({ format: 'uri', description: 'A URL to the requested image fill.' }),
                { description: 'A map of image references to URLs of the image fills.' },
              ),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFileMetaResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            file: Type.Object(
              {
                name: Type.String({ description: 'The name of the file.' }),
                folder_name: Type.Optional(
                  Type.String({ description: 'The name of the project containing the file.' }),
                ),
                last_touched_at: Type.String({
                  format: 'date-time',
                  description: 'The UTC ISO 8601 time at which the file content was last modified.',
                }),
                creator: UserSchema,
                last_touched_by: Type.Optional(UserSchema),
                thumbnail_url: Type.Optional(
                  Type.String({ description: 'A URL to a thumbnail image of the file.' }),
                ),
                editorType: Type.Union(
                  [
                    Type.Literal('figma'),
                    Type.Literal('figjam'),
                    Type.Literal('slides'),
                    Type.Literal('buzz'),
                    Type.Literal('sites'),
                    Type.Literal('make'),
                  ],
                  { description: 'The type of editor associated with this file.' },
                ),
                role: Type.Optional(RoleSchema),
                link_access: Type.Optional(LinkAccessSchema),
                url: Type.Optional(Type.String({ description: 'The URL of the file.' })),
                version: Type.Optional(
                  Type.String({
                    description:
                      'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
                  }),
                ),
              },
              { description: 'The file metadata.' },
            ),
          }),
        ),
      ),
    },
  },
}
export const PostFileDuplicateResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            file_key: Type.String({ description: 'The key of the newly created standalone file.' }),
            name: Type.String({ description: 'The name of the duplicated file.' }),
            folder_id: Type.String({
              description: 'The ID of the folder containing the duplicated file.',
            }),
            editor_type: Type.Union(
              [
                Type.Literal('figma'),
                Type.Literal('figjam'),
                Type.Literal('slides'),
                Type.Literal('buzz'),
                Type.Literal('make'),
              ],
              { description: 'The type of editor associated with the duplicated file.' },
            ),
            created_at: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the duplicated file was created.',
            }),
          }),
        ),
      ),
    },
  },
}
export const PostFileDuplicateErrorResponseResponse = {
  description: 'The request failed. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Union([
            ErrorResponsePayloadWithErrMessageSchema,
            ErrorResponsePayloadWithErrorBooleanSchema,
          ]),
        ),
      ),
    },
  },
}
export const GetTeamProjectsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/projects endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: "The team's name." }),
            projects: Type.Array(ProjectSchema, { description: 'An array of projects.' }),
          }),
        ),
      ),
    },
  },
}
export const GetProjectMetaResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            id: Type.String({ description: 'The unique identifier of the project.' }),
            name: Type.String({ description: 'The name of the project.' }),
            thumbnail_url: Type.Union([
              Type.String({
                description:
                  'A URL to a thumbnail image of the project. May be null if the project has no files.',
              }),
              Type.Null(),
            ]),
            file_count: Type.Integer({ description: 'The number of files in the project.' }),
            updated_at: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the project was last updated.',
            }),
            created_at: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the project was created.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetProjectFilesResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: "The project's name." }),
            files: Type.Array(
              Type.Object({
                key: Type.String({ description: "The file's key." }),
                name: Type.String({ description: "The file's name." }),
                thumbnail_url: Type.Optional(
                  Type.String({ description: "The file's thumbnail URL." }),
                ),
                last_modified: Type.String({
                  format: 'date-time',
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
              }),
              { description: 'An array of files.' },
            ),
          }),
        ),
      ),
    },
  },
}
export const CreateFolderResponseResponse = {
  description: 'Response containing the created Folder resource.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            FolderSchema,
            Type.Object({
              sharing_audience_control: Type.Union(
                [
                  Type.Literal('plan_view'),
                  Type.Literal('plan_edit'),
                  Type.Literal('invite_only'),
                  Type.Literal('workspace_view'),
                  Type.Literal('workspace_edit'),
                ],
                { description: 'The audience that can access the folder.' },
              ),
              created_at: Type.String({
                format: 'date-time',
                description: 'The time at which the folder was created.',
              }),
            }),
          ]),
        ),
      ),
    },
  },
}
export const GetTeamFoldersResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: "The team's name." }),
            folders: Type.Array(FolderSchema, {
              description:
                "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFolderFoldersResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: "The parent folder's name." }),
            folders: Type.Array(FolderSchema, {
              description:
                "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFolderMetaResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            id: Type.String({ description: 'The ID of the folder.' }),
            name: Type.String({ description: 'The name of the folder.' }),
            thumbnail_url: Type.Union([
              Type.String({
                description:
                  'A URL to a thumbnail image of the folder. Null if the folder has no files.',
              }),
              Type.Null(),
            ]),
            file_count: Type.Integer({ description: 'The number of files in the folder.' }),
            updated_at: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the folder was last updated.',
            }),
            created_at: Type.String({
              format: 'date-time',
              description: 'The UTC ISO 8601 time at which the folder was created.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFolderFilesResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ description: "The folder's name." }),
            files: Type.Array(
              Type.Object({
                key: Type.String({ description: "The file's key." }),
                name: Type.String({ description: "The file's name." }),
                thumbnail_url: Type.Optional(
                  Type.String({ description: "The file's thumbnail URL." }),
                ),
                last_modified: Type.String({
                  format: 'date-time',
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
                branches: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.String({ description: "The branch's file key." }),
                      name: Type.String({ description: "The branch's name." }),
                      thumbnail_url: Type.Optional(
                        Type.String({ description: "The branch's thumbnail URL." }),
                      ),
                      last_modified: Type.String({
                        format: 'date-time',
                        description: 'The UTC ISO 8601 time at which the branch was last modified.',
                      }),
                    }),
                    {
                      description:
                        "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
                    },
                  ),
                ),
              }),
              { description: 'An array of the files directly in the folder.' },
            ),
          }),
        ),
      ),
    },
  },
}
export const GetFileVersionsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            versions: Type.Array(VersionSchema, { description: 'An array of versions.' }),
            pagination: ResponsePaginationSchema,
          }),
        ),
      ),
    },
  },
}
export const GetCommentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            comments: Type.Array(CommentSchema, { description: 'An array of comments.' }),
          }),
        ),
      ),
    },
  },
}
export const PostCommentResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/comments endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommentSchema)) } },
}
export const DeleteCommentResponseResponse = {
  description: 'Response from the DELETE /v1/files/{file_key}/comments/{comment_id} endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetCommentReactionsResponseResponse = {
  description:
    'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            reactions: Type.Array(ReactionSchema, { description: 'An array of reactions.' }),
            pagination: ResponsePaginationSchema,
          }),
        ),
      ),
    },
  },
}
export const PostCommentReactionResponseResponse = {
  description:
    'Response from the POST /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
          }),
        ),
      ),
    },
  },
}
export const DeleteCommentReactionResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetMeResponseResponse = {
  description: 'Response from the GET /v1/me endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            UserSchema,
            Type.Object({
              email: Type.String({
                description:
                  "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
              }),
            }),
          ]),
        ),
      ),
    },
  },
}
export const GetTeamComponentsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              components: Type.Array(PublishedComponentSchema),
              cursor: Type.Optional(ResponseCursorSchema),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFileComponentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({ components: Type.Array(PublishedComponentSchema) }),
          }),
        ),
      ),
    },
  },
}
export const GetComponentResponseResponse = {
  description: 'Response from the GET /v1/components/{key} endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: PublishedComponentSchema,
          }),
        ),
      ),
    },
  },
}
export const GetTeamComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              component_sets: Type.Array(PublishedComponentSetSchema),
              cursor: Type.Optional(ResponseCursorSchema),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFileComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({ component_sets: Type.Array(PublishedComponentSetSchema) }),
          }),
        ),
      ),
    },
  },
}
export const GetComponentSetResponseResponse = {
  description: 'Response from the GET /v1/component_sets/{key} endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: PublishedComponentSetSchema,
          }),
        ),
      ),
    },
  },
}
export const GetTeamStylesResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              styles: Type.Array(PublishedStyleSchema),
              cursor: Type.Optional(ResponseCursorSchema),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetFileStylesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({ styles: Type.Array(PublishedStyleSchema) }),
          }),
        ),
      ),
    },
  },
}
export const GetStyleResponseResponse = {
  description: 'Response from the GET /v1/styles/{key} endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The status of the request.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: PublishedStyleSchema,
          }),
        ),
      ),
    },
  },
}
export const PostWebhookResponseResponse = {
  description: 'Response from the POST /v2/webhooks endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookV2Schema)) } },
}
export const GetWebhookResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookV2Schema)) } },
}
export const GetWebhooksResponseResponse = {
  description: 'Response from the GET /v2/webhooks endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            webhooks: Type.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
            pagination: Type.Optional(ResponsePaginationSchema),
          }),
        ),
      ),
    },
  },
}
export const PutWebhookResponseResponse = {
  description: 'Response from the PUT /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookV2Schema)) } },
}
export const DeleteWebhookResponseResponse = {
  description: 'Response from the DELETE /v2/webhooks/{webhook_id} endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookV2Schema)) } },
}
export const GetTeamWebhooksResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/webhooks endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            webhooks: Type.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
          }),
        ),
      ),
    },
  },
}
export const GetWebhookRequestsResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            requests: Type.Array(WebhookV2RequestSchema, {
              description: 'An array of webhook requests.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetActivityLogsResponseResponse = {
  description: 'Response from the GET /v1/activity_logs endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Optional(Type.Literal(200, { description: 'The response status code.' })),
            error: Type.Optional(
              Type.Literal(false, {
                description: 'For successful requests, this value is always `false`.',
              }),
            ),
            meta: Type.Optional(
              Type.Object({
                activity_logs: Type.Optional(
                  Type.Array(ActivityLogSchema, {
                    description:
                      'An array of activity logs sorted by timestamp in ascending order by default.',
                  }),
                ),
                cursor: Type.Optional(
                  Type.String({ description: 'Encodes the last event (the most recent event)' }),
                ),
                next_page: Type.Optional(
                  Type.Boolean({ description: 'Whether there is a next page of events' }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostDeveloperLogsResponseResponse = {
  description: 'Response from the POST /v1/developer_logs endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The response status code.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              items: Type.Array(DeveloperLogSchema, {
                description:
                  'An array of developer log entries sorted by timestamp in descending order.',
              }),
              cursor: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
                  }),
                  Type.Null(),
                ]),
              ),
              has_more: Type.Boolean({
                description: 'Whether there are more results available after this page.',
              }),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetAiUsageDailyResponseResponse = {
  description: 'Response from the GET /v1/ai_usage/daily endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Array(AiUsageDailyRowSchema, {
              description:
                'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
            }),
            next_cursor: Type.String({
              description:
                'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
            }),
            has_next_page: Type.Boolean({
              description: 'Whether there is a next page of results to fetch.',
            }),
          }),
        ),
      ),
    },
  },
}
export const GetPaymentsResponseResponse = {
  description: 'Response from the GET /v1/payments endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The response status code.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: PaymentInformationSchema,
          }),
        ),
      ),
    },
  },
}
export const GetLocalVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The response status code.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              variables: Type.Record(Type.String(), LocalVariableSchema, {
                description: 'A map of variable ids to variables',
              }),
              variableCollections: Type.Record(Type.String(), LocalVariableCollectionSchema, {
                description: 'A map of variable collection ids to variable collections',
              }),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetPublishedVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/published endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The response status code.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              variables: Type.Record(Type.String(), PublishedVariableSchema, {
                description: 'A map of variable ids to variables',
              }),
              variableCollections: Type.Record(Type.String(), PublishedVariableCollectionSchema, {
                description: 'A map of variable collection ids to variable collections',
              }),
            }),
          }),
        ),
      ),
    },
  },
}
export const PostVariablesResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/variables endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            status: Type.Literal(200, { description: 'The response status code.' }),
            error: Type.Literal(false, {
              description: 'For successful requests, this value is always `false`.',
            }),
            meta: Type.Object({
              tempIdToRealId: Type.Record(Type.String(), Type.String(), {
                description:
                  'A map of temporary ids in the request to the real ids of the newly created objects',
              }),
            }),
          }),
        ),
      ),
    },
  },
}
export const GetDevResourcesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            dev_resources: Type.Array(DevResourceSchema, {
              description: 'An array of dev resources.',
            }),
          }),
        ),
      ),
    },
  },
}
export const PostDevResourcesResponseResponse = {
  description: 'Response from the POST /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            links_created: Type.Array(DevResourceSchema, {
              description: 'An array of links created.',
            }),
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  file_key: Type.Optional(
                    Type.Union([Type.String({ description: 'The file key.' }), Type.Null()]),
                  ),
                  node_id: Type.Optional(
                    Type.Union([Type.String({ description: 'The node id.' }), Type.Null()]),
                  ),
                  error: Type.String({ description: 'The error message.' }),
                }),
                { description: 'An array of errors.' },
              ),
            ),
          }),
        ),
      ),
    },
  },
}
export const PutDevResourcesResponseResponse = {
  description: 'Response from the PUT /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            links_updated: Type.Optional(
              Type.Array(DevResourceSchema, { description: 'An array of links updated.' }),
            ),
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(Type.String({ description: 'The id of the dev resource.' })),
                  error: Type.String({ description: 'The error message.' }),
                }),
                { description: 'An array of errors.' },
              ),
            ),
            links_created: Type.Unknown(),
          }),
        ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsComponentActionsByAssetSchema),
                Type.Array(LibraryAnalyticsComponentActionsByTeamSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetLibraryAnalyticsComponentUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsComponentUsagesByAssetSchema),
                Type.Array(LibraryAnalyticsComponentUsagesByFileSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetLibraryAnalyticsStyleActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsStyleActionsByAssetSchema),
                Type.Array(LibraryAnalyticsStyleActionsByTeamSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetLibraryAnalyticsStyleUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsStyleUsagesByAssetSchema),
                Type.Array(LibraryAnalyticsStyleUsagesByFileSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetLibraryAnalyticsVariableActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsVariableActionsByAssetSchema),
                Type.Array(LibraryAnalyticsVariableActionsByTeamSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetLibraryAnalyticsVariableUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            rows: Type.Union(
              [
                Type.Array(LibraryAnalyticsVariableUsagesByAssetSchema),
                Type.Array(LibraryAnalyticsVariableUsagesByFileSchema),
              ],
              { description: 'An array of analytics data.' },
            ),
            next_page: Type.Boolean({
              description: 'Whether there is a next page of data that can be fetched.',
            }),
            cursor: Type.Optional(
              Type.String({
                description:
                  'The cursor to use to fetch the next page of data. Not present if next_page is false.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const GetOEmbedResponseResponse = {
  description: 'Response from the GET /v1/oembed endpoint.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            version: Type.String({
              description: 'The oEmbed specification version. Always "1.0".',
            }),
            type: Type.String({ description: 'The oEmbed response type. Always "rich".' }),
            title: Type.String({
              description: 'The title of the Figma file or published Make site.',
            }),
            key: Type.Optional(
              Type.String({
                description: 'The key of the Figma file. Not present for published Makes',
              }),
            ),
            url: Type.String({ description: 'The canonical URL of the resource.' }),
            provider_name: Type.String({
              description: 'The name of the content provider. Always "Figma" or "Make".',
            }),
            provider_url: Type.String({
              description:
                'The URL of the content provider\'s website. Always "https://www.figma.com".',
            }),
            cache_age: Type.Integer({
              description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
            }),
            width: Type.Integer({ description: 'Width of the embed in pixels.' }),
            height: Type.Integer({ description: 'Height of the embed in pixels.' }),
            html: Type.String({
              description:
                'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
            }),
            is_published_site: Type.Optional(
              Type.Boolean({
                description: 'Only present and "true" when the resource is a published Make.',
              }),
            ),
            folder_name: Type.Optional(
              Type.String({
                description:
                  'The name of the folder containing the file, if the file resides in a folder.',
              }),
            ),
            thumbnail_url: Type.Optional(
              Type.String({ description: 'URL of a thumbnail image for the file.' }),
            ),
            thumbnail_width: Type.Optional(
              Type.Integer({ description: 'Width of the thumbnail image in pixels.' }),
            ),
            thumbnail_height: Type.Optional(
              Type.Integer({ description: 'Height of the thumbnail image in pixels.' }),
            ),
          }),
        ),
      ),
    },
  },
}
export const BadRequestErrorResponseWithErrMessageResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(400, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const BadRequestErrorResponseWithErrorBooleanResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(400, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrorBooleanResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(401, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrMessageResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(401, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrMessageResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(403, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrorBooleanResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(403, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrMessageResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(404, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrorBooleanResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(404, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrMessageResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(429, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrorBooleanResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(429, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const NotImplementedErrorResponseWithErrMessageResponse = {
  description: 'The server does not support the functionality required to fulfill the request.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(501, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrMessageResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrMessageSchema,
            Type.Object({ status: Type.Literal(500, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrorBooleanResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ErrorResponsePayloadWithErrorBooleanSchema,
            Type.Object({ status: Type.Literal(500, { description: 'Status code' }) }),
          ]),
        ),
      ),
    },
  },
}
export const TeamResponseResponse = {
  description: 'Response containing a Team resource.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
}
export const InviteTeamMembersResponseResponse = {
  description:
    'Response from the POST /v1/teams/{team_id}/invites endpoint. Per-address failures return HTTP 200. Always inspect `errors`; `invites` may be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            invites: Type.Array(
              Type.Object({
                email: Type.String({
                  format: 'email',
                  description: 'The normalized email address that was invited.',
                }),
                role: Type.Union(
                  [Type.Literal('viewer'), Type.Literal('editor'), Type.Literal('admin')],
                  {
                    description:
                      'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
                  },
                ),
              }),
              {
                description:
                  'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
              },
            ),
            errors: Type.Array(
              Type.Object({
                email: Type.String({
                  format: 'email',
                  description: 'The normalized email address that could not be invited.',
                }),
                error: Type.String({ description: 'A human-readable explanation of the failure.' }),
              }),
              {
                description:
                  'The email addresses that could not be invited. The other addresses in the request are still processed.',
              },
            ),
          }),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Union([
            ErrorResponsePayloadWithErrMessageSchema,
            ErrorResponsePayloadWithErrorBooleanSchema,
          ]),
        ),
      ),
    },
  },
}
