import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const VariableAliasSchema = v.pipe(
  v.object({
    type: v.literal('VARIABLE_ALIAS'),
    id: v.pipe(
      v.string(),
      v.description(
        'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
      ),
    ),
  }),
  v.description('Contains a variable alias'),
)

export type VariableAlias = v.InferOutput<typeof VariableAliasSchema>

export const IsLayerTraitSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('A string uniquely identifying this node within the document.'),
  ),
  name: v.pipe(v.string(), v.description('The name given to the node by the user in the tool.')),
  type: v.pipe(v.string(), v.description('The type of the node')),
  visible: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether or not the node is visible on the canvas.'),
  ),
  locked: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, layer is locked and cannot be edited'),
  ),
  isFixed: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the layer is fixed while the parent is scrolling'),
    v.metadata({ deprecated: true }),
  ),
  scrollBehavior: v.pipe(
    v.optional(v.picklist(['SCROLLS', 'FIXED', 'STICKY_SCROLLS']), 'SCROLLS'),
    v.description('How layer should be treated when the frame is resized'),
  ),
  rotation: v.pipe(v.optional(v.number(), 0), v.description('The rotation of the node, if not 0.')),
  componentPropertyReferences: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
      ),
    ),
  ),
  pluginData: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
      ),
    ),
  ),
  sharedPluginData: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
      ),
    ),
  ),
  boundVariables: v.optional(
    v.pipe(
      v.partial(
        v.object({
          size: v.partial(v.object({ x: VariableAliasSchema, y: VariableAliasSchema })),
          individualStrokeWeights: v.partial(
            v.object({
              top: VariableAliasSchema,
              bottom: VariableAliasSchema,
              left: VariableAliasSchema,
              right: VariableAliasSchema,
            }),
          ),
          characters: VariableAliasSchema,
          itemSpacing: VariableAliasSchema,
          paddingLeft: VariableAliasSchema,
          paddingRight: VariableAliasSchema,
          paddingTop: VariableAliasSchema,
          paddingBottom: VariableAliasSchema,
          visible: VariableAliasSchema,
          topLeftRadius: VariableAliasSchema,
          topRightRadius: VariableAliasSchema,
          bottomLeftRadius: VariableAliasSchema,
          bottomRightRadius: VariableAliasSchema,
          minWidth: VariableAliasSchema,
          maxWidth: VariableAliasSchema,
          minHeight: VariableAliasSchema,
          maxHeight: VariableAliasSchema,
          counterAxisSpacing: VariableAliasSchema,
          opacity: VariableAliasSchema,
          fontFamily: v.array(VariableAliasSchema),
          fontSize: v.array(VariableAliasSchema),
          fontStyle: v.array(VariableAliasSchema),
          fontWeight: v.array(VariableAliasSchema),
          letterSpacing: v.array(VariableAliasSchema),
          lineHeight: v.array(VariableAliasSchema),
          paragraphSpacing: v.array(VariableAliasSchema),
          paragraphIndent: v.array(VariableAliasSchema),
          fills: v.array(VariableAliasSchema),
          strokes: v.array(VariableAliasSchema),
          componentProperties: v.record(v.string(), VariableAliasSchema),
          textRangeFills: v.array(VariableAliasSchema),
          effects: v.array(VariableAliasSchema),
          layoutGrids: v.array(VariableAliasSchema),
          rectangleCornerRadii: v.partial(
            v.object({
              RECTANGLE_TOP_LEFT_CORNER_RADIUS: VariableAliasSchema,
              RECTANGLE_TOP_RIGHT_CORNER_RADIUS: VariableAliasSchema,
              RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS: VariableAliasSchema,
              RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS: VariableAliasSchema,
            }),
          ),
        }),
      ),
      v.description(
        'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
      ),
    ),
  ),
  explicitVariableModes: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
      ),
    ),
  ),
})

export type IsLayerTrait = v.InferOutput<typeof IsLayerTraitSchema>

export const BlendModeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
  ),
)

export type BlendMode = v.InferOutput<typeof BlendModeSchema>

export const HasBlendModeAndOpacityTraitSchema = v.object({
  blendMode: v.pipe(
    BlendModeSchema,
    v.description(
      'How this node blends with nodes behind it in the scene (see blend mode section for more details)',
    ),
  ),
  opacity: v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
    v.description('Opacity of the node'),
  ),
})

export type HasBlendModeAndOpacityTrait = v.InferOutput<typeof HasBlendModeAndOpacityTraitSchema>

export const RectangleSchema = v.pipe(
  v.object({
    x: v.pipe(v.number(), v.description('X coordinate of top left corner of the rectangle.')),
    y: v.pipe(v.number(), v.description('Y coordinate of top left corner of the rectangle.')),
    width: v.pipe(v.number(), v.description('Width of the rectangle.')),
    height: v.pipe(v.number(), v.description('Height of the rectangle.')),
  }),
  v.description('A rectangle that expresses a bounding box in absolute coordinates.'),
)

export type Rectangle = v.InferOutput<typeof RectangleSchema>

export const LayoutConstraintSchema = v.pipe(
  v.object({
    vertical: v.pipe(
      v.picklist(['TOP', 'BOTTOM', 'CENTER', 'TOP_BOTTOM', 'SCALE']),
      v.description(
        'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
      ),
    ),
    horizontal: v.pipe(
      v.picklist(['LEFT', 'RIGHT', 'CENTER', 'LEFT_RIGHT', 'SCALE']),
      v.description(
        'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
      ),
    ),
  }),
  v.description('Layout constraint relative to containing Frame'),
)

export type LayoutConstraint = v.InferOutput<typeof LayoutConstraintSchema>

export const TransformSchema = v.pipe(
  v.pipe(v.array(v.pipe(v.array(v.number()), v.length(3))), v.length(2)),
  v.description(
    'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
  ),
)

export type Transform = v.InferOutput<typeof TransformSchema>

export const VectorSchema = v.pipe(
  v.object({
    x: v.pipe(v.number(), v.description('X coordinate of the vector.')),
    y: v.pipe(v.number(), v.description('Y coordinate of the vector.')),
  }),
  v.description('A 2d vector.'),
)

export type Vector = v.InferOutput<typeof VectorSchema>

export const HasLayoutTraitSchema = v.object({
  absoluteBoundingBox: v.pipe(
    v.union([RectangleSchema, v.null()]),
    v.description('Bounding box of the node in absolute space coordinates.'),
  ),
  absoluteRenderBounds: v.pipe(
    v.union([RectangleSchema, v.null()]),
    v.description(
      "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
    ),
  ),
  preserveRatio: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Keep height and width constrained to same ratio.'),
  ),
  constraints: v.optional(
    v.pipe(
      LayoutConstraintSchema,
      v.description('Horizontal and vertical layout constraints for node.'),
    ),
  ),
  relativeTransform: v.optional(
    v.pipe(
      TransformSchema,
      v.description(
        'The top two rows of a matrix that represents the 2D transform of this node relative to its parent. The bottom row of the matrix is implicitly always (0, 0, 1). Use to transform coordinates in geometry. Only present if `geometry=paths` is passed.',
      ),
    ),
  ),
  size: v.optional(
    v.pipe(
      VectorSchema,
      v.description(
        'Width and height of element. This is different from the width and height of the bounding box in that the absolute bounding box represents the element after scaling and rotation. Only present if `geometry=paths` is passed.',
      ),
    ),
  ),
  layoutAlign: v.optional(
    v.pipe(
      v.picklist(['INHERIT', 'STRETCH', 'MIN', 'CENTER', 'MAX']),
      v.description(
        '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
      ),
    ),
  ),
  layoutGrow: v.pipe(
    v.optional(v.union([v.literal(0), v.literal(1)]), 0),
    v.description(
      "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
    ),
  ),
  layoutPositioning: v.pipe(
    v.optional(v.picklist(['AUTO', 'ABSOLUTE']), 'AUTO'),
    v.description(
      "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
    ),
  ),
  minWidth: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    ),
  ),
  maxWidth: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    ),
  ),
  minHeight: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    ),
  ),
  maxHeight: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    ),
  ),
  layoutSizingHorizontal: v.optional(
    v.pipe(
      v.picklist(['FIXED', 'HUG', 'FILL']),
      v.description(
        'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      ),
    ),
  ),
  layoutSizingVertical: v.optional(
    v.pipe(
      v.picklist(['FIXED', 'HUG', 'FILL']),
      v.description(
        'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
      ),
    ),
  ),
  gridRowCount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridColumnCount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridRowGap: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    ),
  ),
  gridColumnGap: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    ),
  ),
  gridColumnsSizing: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridRowsSizing: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridChildHorizontalAlign: v.optional(
    v.pipe(
      v.picklist(['AUTO', 'MIN', 'CENTER', 'MAX']),
      v.description(
        'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridChildVerticalAlign: v.optional(
    v.pipe(
      v.picklist(['AUTO', 'MIN', 'CENTER', 'MAX']),
      v.description(
        'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
      ),
    ),
  ),
  gridRowSpan: v.pipe(
    v.optional(v.number(), 1),
    v.description(
      'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    ),
  ),
  gridColumnSpan: v.pipe(
    v.optional(v.number(), 1),
    v.description(
      'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    ),
  ),
  gridRowAnchorIndex: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    ),
  ),
  gridColumnAnchorIndex: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    ),
  ),
})

export type HasLayoutTrait = v.InferOutput<typeof HasLayoutTraitSchema>

export const RGBASchema = v.pipe(
  v.object({
    r: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Red channel value, between 0 and 1.'),
    ),
    g: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Green channel value, between 0 and 1.'),
    ),
    b: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Blue channel value, between 0 and 1.'),
    ),
    a: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Alpha channel value, between 0 and 1.'),
    ),
  }),
  v.description('An RGBA color'),
)

export type RGBA = v.InferOutput<typeof RGBASchema>

export const BasePaintSchema = v.object({
  visible: v.pipe(v.optional(v.boolean(), true), v.description('Is the paint enabled?')),
  opacity: v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
    v.description(
      'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
    ),
  ),
  blendMode: v.pipe(
    BlendModeSchema,
    v.description('How this node blends with nodes behind it in the scene'),
  ),
})

export type BasePaint = v.InferOutput<typeof BasePaintSchema>

export const SolidPaintSchema = v.intersect([
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('SOLID'),
        v.description(
          'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
        ),
      ),
      color: v.pipe(RGBASchema, v.description('Solid color of the paint')),
      boundVariables: v.optional(
        v.pipe(
          v.partial(v.object({ color: VariableAliasSchema })),
          v.description('The variables bound to a particular field on this paint'),
        ),
      ),
    }),
    v.description('A solid color'),
  ),
  BasePaintSchema,
])

export type SolidPaint = v.InferOutput<typeof SolidPaintSchema>

export const ColorStopSchema = v.pipe(
  v.object({
    position: v.pipe(
      v.number(),
      v.description('Value between 0 and 1 representing position along gradient axis.'),
    ),
    color: v.pipe(RGBASchema, v.description('Color attached to corresponding position.')),
    boundVariables: v.optional(
      v.pipe(
        v.partial(v.object({ color: VariableAliasSchema })),
        v.description('The variables bound to a particular gradient stop'),
      ),
    ),
  }),
  v.description(
    'A single color stop with its position along the gradient axis, color, and bound variables if any',
  ),
)

export type ColorStop = v.InferOutput<typeof ColorStopSchema>

export const GradientPaintSchema = v.intersect([
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['GRADIENT_LINEAR', 'GRADIENT_RADIAL', 'GRADIENT_ANGULAR', 'GRADIENT_DIAMOND']),
        v.description(
          "The string literal representing the paint's type. Always check the `type` before reading other properties.",
        ),
      ),
      gradientHandlePositions: v.pipe(
        v.array(VectorSchema),
        v.description(
          'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
        ),
      ),
      gradientStops: v.pipe(
        v.array(ColorStopSchema),
        v.description(
          'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
        ),
      ),
    }),
    v.description('A gradient'),
  ),
  BasePaintSchema,
])

export type GradientPaint = v.InferOutput<typeof GradientPaintSchema>

export const ImageFiltersSchema = v.pipe(
  v.object({
    exposure: v.optional(v.number(), 0),
    contrast: v.optional(v.number(), 0),
    saturation: v.optional(v.number(), 0),
    temperature: v.optional(v.number(), 0),
    tint: v.optional(v.number(), 0),
    highlights: v.optional(v.number(), 0),
    shadows: v.optional(v.number(), 0),
  }),
  v.description('Image filters to apply to the node.'),
)

export type ImageFilters = v.InferOutput<typeof ImageFiltersSchema>

export const ImagePaintSchema = v.intersect([
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('IMAGE'),
        v.description(
          'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
        ),
      ),
      scaleMode: v.pipe(
        v.picklist(['FILL', 'FIT', 'TILE', 'STRETCH']),
        v.description('Image scaling mode.'),
      ),
      imageRef: v.pipe(
        v.string(),
        v.description(
          'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
        ),
      ),
      imageTransform: v.optional(
        v.pipe(
          TransformSchema,
          v.description(
            'Affine transform applied to the image, only present if `scaleMode` is `STRETCH`',
          ),
        ),
      ),
      scalingFactor: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
          ),
        ),
      ),
      filters: v.optional(
        v.pipe(
          ImageFiltersSchema,
          v.description(
            'Defines what image filters have been applied to this paint, if any. If this property is not defined, no filters have been applied.',
          ),
        ),
      ),
      rotation: v.pipe(v.optional(v.number(), 0), v.description('Image rotation, in degrees.')),
      gifRef: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
          ),
        ),
      ),
    }),
    v.description('An image'),
  ),
  BasePaintSchema,
])

export type ImagePaint = v.InferOutput<typeof ImagePaintSchema>

export const PatternPaintSchema = v.intersect([
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('PATTERN'),
        v.description(
          'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
        ),
      ),
      sourceNodeId: v.pipe(
        v.string(),
        v.description('The node id of the source node for the pattern'),
      ),
      tileType: v.pipe(
        v.picklist(['RECTANGULAR', 'HORIZONTAL_HEXAGONAL', 'VERTICAL_HEXAGONAL']),
        v.description('The tile type for the pattern'),
      ),
      scalingFactor: v.pipe(v.number(), v.description('The scaling factor for the pattern')),
      spacing: v.pipe(VectorSchema, v.description('The spacing for the pattern')),
      horizontalAlignment: v.pipe(
        v.picklist(['START', 'CENTER', 'END']),
        v.description('The horizontal alignment for the pattern'),
      ),
      verticalAlignment: v.pipe(
        v.picklist(['START', 'CENTER', 'END']),
        v.description('The vertical alignment for the pattern'),
      ),
    }),
    v.description('A pattern'),
  ),
  BasePaintSchema,
])

export type PatternPaint = v.InferOutput<typeof PatternPaintSchema>

export const PaintSchema = v.union([
  SolidPaintSchema,
  GradientPaintSchema,
  ImagePaintSchema,
  PatternPaintSchema,
])

export type Paint = v.InferOutput<typeof PaintSchema>

export const MinimalFillsTraitSchema = v.object({
  fills: v.pipe(
    v.array(PaintSchema),
    v.description('An array of fill paints applied to the node.'),
  ),
  styles: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
      ),
    ),
  ),
})

export type MinimalFillsTrait = v.InferOutput<typeof MinimalFillsTraitSchema>

export const MinimalStrokesTraitSchema = v.object({
  strokes: v.optional(
    v.pipe(v.array(PaintSchema), v.description('An array of stroke paints applied to the node.')),
  ),
  strokeWeight: v.pipe(
    v.optional(v.number(), 1),
    v.description('The weight of strokes on the node.'),
  ),
  strokeAlign: v.optional(
    v.pipe(
      v.picklist(['INSIDE', 'OUTSIDE', 'CENTER']),
      v.description(
        'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
      ),
    ),
  ),
  strokeJoin: v.pipe(
    v.optional(v.picklist(['MITER', 'BEVEL', 'ROUND']), 'MITER'),
    v.description(
      'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
    ),
  ),
  strokeDashes: v.optional(
    v.pipe(
      v.array(v.number()),
      v.description(
        'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
      ),
    ),
  ),
})

export type MinimalStrokesTrait = v.InferOutput<typeof MinimalStrokesTraitSchema>

export const PaintOverrideSchema = v.pipe(
  v.partial(
    v.object({
      fills: v.pipe(v.array(PaintSchema), v.description('Paints applied to characters.')),
      inheritFillStyleId: v.pipe(
        v.string(),
        v.description('ID of style node, if any, that this inherits fill data from.'),
      ),
    }),
  ),
  v.description('Paint metadata to override default paints.'),
)

export type PaintOverride = v.InferOutput<typeof PaintOverrideSchema>

export const PathSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description('A series of path commands that encodes how to draw the path.'),
    ),
    windingRule: v.pipe(
      v.picklist(['NONZERO', 'EVENODD']),
      v.description(
        'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
      ),
    ),
    overrideID: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
        ),
      ),
    ),
  }),
  v.description('Defines a single path'),
)

export type Path = v.InferOutput<typeof PathSchema>

export const HasGeometryTraitSchema = v.intersect([
  MinimalFillsTraitSchema,
  MinimalStrokesTraitSchema,
  v.object({
    fillOverrideTable: v.optional(
      v.pipe(
        v.record(v.string(), v.union([PaintOverrideSchema, v.null()])),
        v.description(
          'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
        ),
      ),
    ),
    fillGeometry: v.optional(
      v.pipe(
        v.array(PathSchema),
        v.description(
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
        ),
      ),
    ),
    strokeGeometry: v.optional(
      v.pipe(
        v.array(PathSchema),
        v.description(
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
        ),
      ),
    ),
    strokeCap: v.pipe(
      v.optional(
        v.picklist([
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
        ]),
        'NONE',
      ),
      v.description('A string enum describing the end caps of vector paths.'),
    ),
    strokeMiterAngle: v.pipe(
      v.optional(v.number(), 28.96),
      v.description(
        'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
      ),
    ),
  }),
])

export type HasGeometryTrait = v.InferOutput<typeof HasGeometryTraitSchema>

export const ConstraintSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['SCALE', 'WIDTH', 'HEIGHT']),
      v.description(
        'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
      ),
    ),
    value: v.pipe(v.number(), v.description('See type property for effect of this field.')),
  }),
  v.description('Sizing constraint for exports.'),
)

export type Constraint = v.InferOutput<typeof ConstraintSchema>

export const ExportSettingSchema = v.pipe(
  v.object({
    suffix: v.string(),
    format: v.picklist(['JPG', 'PNG', 'SVG', 'PDF']),
    constraint: ConstraintSchema,
  }),
  v.description('An export setting.'),
)

export type ExportSetting = v.InferOutput<typeof ExportSettingSchema>

export const HasExportSettingsTraitSchema = v.partial(
  v.object({
    exportSettings: v.pipe(
      v.array(ExportSettingSchema),
      v.description('An array of export settings representing images to export from the node.'),
    ),
  }),
)

export type HasExportSettingsTrait = v.InferOutput<typeof HasExportSettingsTraitSchema>

export const BaseShadowEffectSchema = v.pipe(
  v.object({
    color: v.pipe(RGBASchema, v.description('The color of the shadow')),
    blendMode: v.pipe(BlendModeSchema, v.description('Blend mode of the shadow')),
    offset: v.pipe(
      VectorSchema,
      v.description('How far the shadow is projected in the x and y directions'),
    ),
    radius: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Radius of the blur effect (applies to shadows as well)'),
    ),
    spread: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
      ),
    ),
    visible: v.pipe(v.boolean(), v.description('Whether this shadow is visible.')),
    boundVariables: v.optional(
      v.pipe(
        v.partial(
          v.object({
            radius: VariableAliasSchema,
            spread: VariableAliasSchema,
            color: VariableAliasSchema,
            offsetX: VariableAliasSchema,
            offsetY: VariableAliasSchema,
          }),
        ),
        v.description('The variables bound to a particular field on this shadow effect'),
      ),
    ),
  }),
  v.description('Base properties shared by all shadow effects'),
)

export type BaseShadowEffect = v.InferOutput<typeof BaseShadowEffectSchema>

export const DropShadowEffectSchema = v.intersect([
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('DROP_SHADOW'),
        v.description(
          "A string literal representing the effect's type. Always check the type before reading other properties.",
        ),
      ),
      showShadowBehindNode: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to show the shadow behind translucent or transparent pixels'),
      ),
    }),
    v.description('A drop shadow effect'),
  ),
  BaseShadowEffectSchema,
])

export type DropShadowEffect = v.InferOutput<typeof DropShadowEffectSchema>

export const InnerShadowEffectSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('INNER_SHADOW'),
          v.description(
            "A string literal representing the effect's type. Always check the type before reading other properties.",
          ),
        ),
      }),
    ),
    v.description('An inner shadow effect'),
  ),
  BaseShadowEffectSchema,
])

export type InnerShadowEffect = v.InferOutput<typeof InnerShadowEffectSchema>

export const BaseBlurEffectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['LAYER_BLUR', 'BACKGROUND_BLUR']),
      v.description(
        "A string literal representing the effect's type. Always check the type before reading other properties.",
      ),
    ),
    visible: v.pipe(v.boolean(), v.description('Whether this blur is active.')),
    radius: v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Radius of the blur effect')),
    boundVariables: v.optional(
      v.pipe(
        v.partial(v.object({ radius: VariableAliasSchema })),
        v.description('The variables bound to a particular field on this blur effect'),
      ),
    ),
  }),
  v.description('Base properties shared by all blur effects'),
)

export type BaseBlurEffect = v.InferOutput<typeof BaseBlurEffectSchema>

export const NormalBlurEffectSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        blurType: v.pipe(
          v.literal('NORMAL'),
          v.description(
            "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
          ),
        ),
      }),
    ),
    v.description('A normal blur effect'),
  ),
  BaseBlurEffectSchema,
])

export type NormalBlurEffect = v.InferOutput<typeof NormalBlurEffectSchema>

export const ProgressiveBlurEffectSchema = v.intersect([
  v.pipe(
    v.object({
      blurType: v.pipe(
        v.literal('PROGRESSIVE'),
        v.description(
          "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
        ),
      ),
      startRadius: v.pipe(v.number(), v.description('The starting radius of the progressive blur')),
      startOffset: v.pipe(
        VectorSchema,
        v.description('The starting offset of the progressive blur'),
      ),
      endOffset: v.pipe(VectorSchema, v.description('The ending offset of the progressive blur')),
    }),
    v.description('A progressive blur effect'),
  ),
  BaseBlurEffectSchema,
])

export type ProgressiveBlurEffect = v.InferOutput<typeof ProgressiveBlurEffectSchema>

export const BlurEffectSchema = v.union([NormalBlurEffectSchema, ProgressiveBlurEffectSchema])

export type BlurEffect = v.InferOutput<typeof BlurEffectSchema>

export const TextureEffectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('TEXTURE'),
      v.description(
        "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
      ),
    ),
    visible: v.pipe(v.boolean(), v.description('Whether the texture effect is visible.')),
    noiseSize: v.pipe(v.number(), v.description('The size of the texture effect')),
    radius: v.pipe(v.number(), v.description('The radius of the texture effect')),
    clipToShape: v.pipe(v.boolean(), v.description('Whether the texture is clipped to the shape')),
  }),
  v.description('A texture effect'),
)

export type TextureEffect = v.InferOutput<typeof TextureEffectSchema>

export const BaseNoiseEffectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('NOISE'),
      v.description(
        "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
      ),
    ),
    color: v.pipe(RGBASchema, v.description('The color of the noise effect')),
    visible: v.pipe(v.boolean(), v.description('Whether the noise effect is visible.')),
    blendMode: v.pipe(BlendModeSchema, v.description('Blend mode of the noise effect')),
    noiseSize: v.pipe(v.number(), v.description('The size of the noise effect')),
    density: v.pipe(v.number(), v.description('The density of the noise effect')),
  }),
  v.description('A noise effect'),
)

export type BaseNoiseEffect = v.InferOutput<typeof BaseNoiseEffectSchema>

export const MonotoneNoiseEffectSchema = v.intersect([
  v.pipe(
    v.object({
      noiseType: v.pipe(
        v.literal('MONOTONE'),
        v.description("The string literal 'MONOTONE' representing the noise type."),
      ),
    }),
    v.description('A monotone noise effect'),
  ),
  BaseNoiseEffectSchema,
])

export type MonotoneNoiseEffect = v.InferOutput<typeof MonotoneNoiseEffectSchema>

export const MultitoneNoiseEffectSchema = v.intersect([
  v.pipe(
    v.object({
      noiseType: v.pipe(
        v.literal('MULTITONE'),
        v.description("The string literal 'MULTITONE' representing the noise type."),
      ),
      opacity: v.pipe(v.number(), v.description('The opacity of the noise effect')),
    }),
    v.description('A multitone noise effect'),
  ),
  BaseNoiseEffectSchema,
])

export type MultitoneNoiseEffect = v.InferOutput<typeof MultitoneNoiseEffectSchema>

export const DuotoneNoiseEffectSchema = v.intersect([
  v.pipe(
    v.object({
      noiseType: v.pipe(
        v.literal('DUOTONE'),
        v.description("The string literal 'DUOTONE' representing the noise type."),
      ),
      secondaryColor: v.pipe(RGBASchema, v.description('The secondary color of the noise effect')),
    }),
    v.description('A duotone noise effect'),
  ),
  BaseNoiseEffectSchema,
])

export type DuotoneNoiseEffect = v.InferOutput<typeof DuotoneNoiseEffectSchema>

export const NoiseEffectSchema = v.union([
  MonotoneNoiseEffectSchema,
  MultitoneNoiseEffectSchema,
  DuotoneNoiseEffectSchema,
])

export type NoiseEffect = v.InferOutput<typeof NoiseEffectSchema>

export const EffectSchema = v.union([
  v.intersect([DropShadowEffectSchema, v.object({ type: v.literal('DROP_SHADOW') })]),
  v.intersect([InnerShadowEffectSchema, v.object({ type: v.literal('INNER_SHADOW') })]),
  v.intersect([
    BlurEffectSchema,
    v.object({ type: v.picklist(['LAYER_BLUR', 'BACKGROUND_BLUR']) }),
  ]),
  v.intersect([TextureEffectSchema, v.object({ type: v.literal('TEXTURE') })]),
  v.intersect([NoiseEffectSchema, v.object({ type: v.literal('NOISE') })]),
])

export type Effect = v.InferOutput<typeof EffectSchema>

export const HasEffectsTraitSchema = v.object({
  effects: v.pipe(
    v.array(EffectSchema),
    v.description(
      'An array of effects attached to this node (see effects section for more details)',
    ),
  ),
})

export type HasEffectsTrait = v.InferOutput<typeof HasEffectsTraitSchema>

export const HasMaskTraitSchema = v.object({
  isMask: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Does this node mask sibling nodes in front of it?'),
  ),
  maskType: v.optional(
    v.pipe(
      v.picklist(['ALPHA', 'VECTOR', 'LUMINANCE']),
      v.description(
        "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
      ),
    ),
  ),
  isMaskOutline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True if maskType is VECTOR. This field is deprecated; use maskType instead.'),
    v.metadata({ deprecated: true }),
  ),
})

export type HasMaskTrait = v.InferOutput<typeof HasMaskTraitSchema>

export const EasingTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
  ),
)

export type EasingType = v.InferOutput<typeof EasingTypeSchema>

export const AfterTimeoutTriggerSchema = v.object({
  type: v.literal('AFTER_TIMEOUT'),
  timeout: v.number(),
})

export type AfterTimeoutTrigger = v.InferOutput<typeof AfterTimeoutTriggerSchema>

export const OnKeyDownTriggerSchema = v.object({
  type: v.literal('ON_KEY_DOWN'),
  device: v.picklist(['KEYBOARD', 'XBOX_ONE', 'PS4', 'SWITCH_PRO', 'UNKNOWN_CONTROLLER']),
  keyCodes: v.array(v.number()),
})

export type OnKeyDownTrigger = v.InferOutput<typeof OnKeyDownTriggerSchema>

export const OnMediaHitTriggerSchema = v.object({
  type: v.literal('ON_MEDIA_HIT'),
  mediaHitTime: v.number(),
})

export type OnMediaHitTrigger = v.InferOutput<typeof OnMediaHitTriggerSchema>

export const TriggerSchema = v.pipe(
  v.union([
    v.object({ type: v.picklist(['ON_CLICK', 'ON_HOVER', 'ON_PRESS', 'ON_DRAG']) }),
    AfterTimeoutTriggerSchema,
    v.object({
      type: v.picklist(['MOUSE_ENTER', 'MOUSE_LEAVE', 'MOUSE_UP', 'MOUSE_DOWN']),
      delay: v.number(),
      deprecatedVersion: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
          ),
        ),
      ),
    }),
    OnKeyDownTriggerSchema,
    OnMediaHitTriggerSchema,
    v.object({ type: v.literal('ON_MEDIA_END') }),
  ]),
  v.description(
    'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  ),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const OpenURLActionSchema = v.pipe(
  v.object({ type: v.literal('URL'), url: v.string() }),
  v.description('An action that opens a URL.'),
)

export type OpenURLAction = v.InferOutput<typeof OpenURLActionSchema>

export const UpdateMediaRuntimeActionSchema = v.pipe(
  v.union([
    v.pipe(
      v.object({
        type: v.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: v.nullable(v.string()),
        mediaAction: v.picklist([
          'PLAY',
          'PAUSE',
          'TOGGLE_PLAY_PAUSE',
          'MUTE',
          'UNMUTE',
          'TOGGLE_MUTE_UNMUTE',
        ]),
      }),
      v.description(
        'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
      ),
    ),
    v.pipe(
      v.object({
        type: v.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: v.optional(v.nullable(v.string())),
        mediaAction: v.picklist(['SKIP_FORWARD', 'SKIP_BACKWARD']),
        amountToSkip: v.number(),
      }),
      v.description(
        'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
      ),
    ),
    v.pipe(
      v.object({
        type: v.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: v.optional(v.nullable(v.string())),
        mediaAction: v.literal('SKIP_TO'),
        newTimestamp: v.number(),
      }),
      v.description(
        'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
      ),
    ),
  ]),
  v.description(
    'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  ),
)

export type UpdateMediaRuntimeAction = v.InferOutput<typeof UpdateMediaRuntimeActionSchema>

export const VariableDataTypeSchema = v.pipe(
  v.picklist(['BOOLEAN', 'FLOAT', 'STRING', 'COLOR', 'VARIABLE_ALIAS', 'EXPRESSION']),
  v.description('Defines the types of data a VariableData object can hold'),
)

export type VariableDataType = v.InferOutput<typeof VariableDataTypeSchema>

export const VariableResolvedDataTypeSchema = v.pipe(
  v.picklist(['BOOLEAN', 'FLOAT', 'STRING', 'COLOR']),
  v.description('Defines the types of data a VariableData object can eventually equal'),
)

export type VariableResolvedDataType = v.InferOutput<typeof VariableResolvedDataTypeSchema>

export const RGBSchema = v.pipe(
  v.object({
    r: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Red channel value, between 0 and 1.'),
    ),
    g: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Green channel value, between 0 and 1.'),
    ),
    b: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Blue channel value, between 0 and 1.'),
    ),
  }),
  v.description('An RGB color'),
)

export type RGB = v.InferOutput<typeof RGBSchema>

export const ExpressionFunctionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Defines the list of operators available to use in an Expression.'),
)

export type ExpressionFunction = v.InferOutput<typeof ExpressionFunctionSchema>

type VariableDataType2 = {
  type?: v.InferOutput<typeof VariableDataTypeSchema> | undefined
  resolvedType?: v.InferOutput<typeof VariableResolvedDataTypeSchema> | undefined
  value?:
    | (
        | boolean
        | number
        | string
        | v.InferOutput<typeof RGBSchema>
        | v.InferOutput<typeof RGBASchema>
        | v.InferOutput<typeof VariableAliasSchema>
        | v.InferOutput<typeof ExpressionSchema>
      )
    | undefined
}

export const VariableDataSchema: v.GenericSchema<VariableDataType2> = v.pipe(
  v.partial(
    v.object({
      type: VariableDataTypeSchema,
      resolvedType: VariableResolvedDataTypeSchema,
      value: v.union([
        v.boolean(),
        v.number(),
        v.string(),
        RGBSchema,
        RGBASchema,
        VariableAliasSchema,
        v.lazy(() => ExpressionSchema),
      ]),
    }),
  ),
  v.description('A value to set a variable to during prototyping.'),
)

export type VariableData = v.InferOutput<typeof VariableDataSchema>

type ExpressionType = {
  expressionFunction: v.InferOutput<typeof ExpressionFunctionSchema>
  expressionArguments: v.InferOutput<typeof VariableDataSchema>[]
}

export const ExpressionSchema: v.GenericSchema<ExpressionType> = v.pipe(
  v.object({
    expressionFunction: ExpressionFunctionSchema,
    expressionArguments: v.array(v.lazy(() => VariableDataSchema)),
  }),
  v.description(
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  ),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const SetVariableActionSchema = v.pipe(
  v.object({
    type: v.literal('SET_VARIABLE'),
    variableId: v.nullable(v.string()),
    variableValue: v.optional(VariableDataSchema),
  }),
  v.description('Sets a variable to a specific value.'),
)

export type SetVariableAction = v.InferOutput<typeof SetVariableActionSchema>

export const SetVariableModeActionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.literal('SET_VARIABLE_MODE'),
      variableCollectionId: v.optional(v.nullable(v.string())),
      variableModeId: v.optional(v.nullable(v.string())),
    }),
    v.check((input) => ['variableId', 'variableMode'].every((key) => Object.hasOwn(input, key))),
  ),
  v.description('Sets a variable to a specific mode.'),
)

export type SetVariableModeAction = v.InferOutput<typeof SetVariableModeActionSchema>

export const NavigationSchema = v.pipe(
  v.picklist(['NAVIGATE', 'SWAP', 'OVERLAY', 'SCROLL_TO', 'CHANGE_TO']),
  v.description(
    'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
  ),
)

export type Navigation = v.InferOutput<typeof NavigationSchema>

export const EasingSchema = v.pipe(
  v.object({
    type: v.pipe(EasingTypeSchema, v.description('The type of easing curve.')),
    easingFunctionCubicBezier: v.optional(
      v.pipe(
        v.object({
          x1: v.pipe(v.number(), v.description('The x component of the first control point.')),
          y1: v.pipe(v.number(), v.description('The y component of the first control point.')),
          x2: v.pipe(v.number(), v.description('The x component of the second control point.')),
          y2: v.pipe(v.number(), v.description('The y component of the second control point.')),
        }),
        v.description('A cubic bezier curve that defines the easing.'),
      ),
    ),
    easingFunctionSpring: v.optional(
      v.pipe(
        v.object({ mass: v.number(), stiffness: v.number(), damping: v.number() }),
        v.description('A spring function that defines the easing.'),
      ),
    ),
  }),
  v.description('Describes an easing curve.'),
)

export type Easing = v.InferOutput<typeof EasingSchema>

export const SimpleTransitionSchema = v.pipe(
  v.object({
    type: v.picklist(['DISSOLVE', 'SMART_ANIMATE', 'SCROLL_ANIMATE']),
    duration: v.pipe(v.number(), v.description('The duration of the transition in milliseconds.')),
    easing: v.pipe(EasingSchema, v.description('The easing curve of the transition.')),
  }),
  v.description('Describes an animation used when navigating in a prototype.'),
)

export type SimpleTransition = v.InferOutput<typeof SimpleTransitionSchema>

export const DirectionalTransitionSchema = v.pipe(
  v.object({
    type: v.picklist(['MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT']),
    direction: v.picklist(['LEFT', 'RIGHT', 'TOP', 'BOTTOM']),
    duration: v.pipe(v.number(), v.description('The duration of the transition in milliseconds.')),
    easing: v.pipe(EasingSchema, v.description('The easing curve of the transition.')),
    matchLayers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
        ),
      ),
    ),
  }),
  v.description('Describes an animation used when navigating in a prototype.'),
)

export type DirectionalTransition = v.InferOutput<typeof DirectionalTransitionSchema>

export const TransitionSchema = v.union([SimpleTransitionSchema, DirectionalTransitionSchema])

export type Transition = v.InferOutput<typeof TransitionSchema>

export const NodeActionSchema = v.pipe(
  v.object({
    type: v.literal('NODE'),
    destinationId: v.nullable(v.string()),
    navigation: NavigationSchema,
    transition: v.union([TransitionSchema, v.null()]),
    preserveScrollPosition: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
        ),
      ),
    ),
    overlayRelativePosition: v.optional(
      v.pipe(
        VectorSchema,
        v.description(
          'Applicable only when `navigation` is `"OVERLAY"` and the destination is a frame with `overlayPosition` equal to `"MANUAL"`. This value represents the offset by which the overlay is opened relative to this node.',
        ),
      ),
    ),
    resetVideoPosition: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
        ),
      ),
    ),
    resetScrollPosition: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
        ),
      ),
    ),
    resetInteractiveComponents: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
        ),
      ),
    ),
  }),
  v.description('An action that navigates to a specific node in the Figma viewer.'),
)

export type NodeAction = v.InferOutput<typeof NodeActionSchema>

type ActionType =
  | { type: 'BACK' | 'CLOSE' }
  | v.InferOutput<typeof OpenURLActionSchema>
  | v.InferOutput<typeof UpdateMediaRuntimeActionSchema>
  | v.InferOutput<typeof SetVariableActionSchema>
  | v.InferOutput<typeof SetVariableModeActionSchema>
  | v.InferOutput<typeof ConditionalActionSchema>
  | v.InferOutput<typeof NodeActionSchema>

export const ActionSchema: v.GenericSchema<ActionType> = v.pipe(
  v.union([
    v.object({ type: v.picklist(['BACK', 'CLOSE']) }),
    OpenURLActionSchema,
    UpdateMediaRuntimeActionSchema,
    SetVariableActionSchema,
    SetVariableModeActionSchema,
    v.lazy(() => ConditionalActionSchema),
    NodeActionSchema,
  ]),
  v.description('An action that is performed when a trigger is activated.'),
)

export type Action = v.InferOutput<typeof ActionSchema>

type ConditionalActionType = {
  type: 'CONDITIONAL'
  conditionalBlocks: v.InferOutput<typeof ConditionalBlockSchema>[]
}

export const ConditionalActionSchema: v.GenericSchema<ConditionalActionType> = v.pipe(
  v.object({
    type: v.literal('CONDITIONAL'),
    conditionalBlocks: v.array(v.lazy(() => ConditionalBlockSchema)),
  }),
  v.description(
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ),
)

export type ConditionalAction = v.InferOutput<typeof ConditionalActionSchema>

type ConditionalBlockType = {
  condition?: v.InferOutput<typeof VariableDataSchema> | undefined
  actions: v.InferOutput<typeof ActionSchema>[]
}

export const ConditionalBlockSchema: v.GenericSchema<ConditionalBlockType> = v.pipe(
  v.object({
    condition: v.optional(VariableDataSchema),
    actions: v.array(v.lazy(() => ActionSchema)),
  }),
  v.description(
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ),
)

export type ConditionalBlock = v.InferOutput<typeof ConditionalBlockSchema>

export const InteractionSchema = v.pipe(
  v.object({
    trigger: v.pipe(
      v.union([TriggerSchema, v.null()]),
      v.description('The user event that initiates the interaction.'),
    ),
    actions: v.optional(
      v.pipe(
        v.array(ActionSchema),
        v.description('The actions that are performed when the trigger is activated.'),
      ),
    ),
  }),
  v.description(
    'An interaction in the Figma viewer, containing a trigger and one or more actions.',
  ),
)

export type Interaction = v.InferOutput<typeof InteractionSchema>

export const TransitionSourceTraitSchema = v.partial(
  v.object({
    transitionNodeID: v.pipe(
      v.string(),
      v.description('Node ID of node to transition to in prototyping'),
    ),
    transitionDuration: v.pipe(
      v.number(),
      v.description(
        'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
      ),
    ),
    transitionEasing: v.pipe(
      EasingTypeSchema,
      v.description('The easing curve used in the prototyping transition on this node.'),
    ),
    interactions: v.array(
      v.pipe(
        InteractionSchema,
        v.description(
          'An array of the interactions on this node, each containing a trigger and one or more actions.',
        ),
      ),
    ),
  }),
)

export type TransitionSourceTrait = v.InferOutput<typeof TransitionSourceTraitSchema>

export const LayoutGridSchema = v.pipe(
  v.object({
    pattern: v.pipe(
      v.picklist(['COLUMNS', 'ROWS', 'GRID']),
      v.description(
        'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
      ),
    ),
    sectionSize: v.pipe(
      v.number(),
      v.description('Width of column grid or height of row grid or square grid spacing.'),
    ),
    visible: v.pipe(v.boolean(), v.description('Is the grid currently visible?')),
    color: v.pipe(RGBASchema, v.description('Color of the grid')),
    alignment: v.pipe(
      v.picklist(['MIN', 'MAX', 'STRETCH', 'CENTER']),
      v.description(
        'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
      ),
    ),
    gutterSize: v.pipe(v.number(), v.description('Spacing in between columns and rows')),
    offset: v.pipe(v.number(), v.description('Spacing before the first column or row')),
    count: v.pipe(v.number(), v.description('Number of columns or rows')),
    boundVariables: v.optional(
      v.pipe(
        v.partial(
          v.object({
            gutterSize: VariableAliasSchema,
            numSections: VariableAliasSchema,
            sectionSize: VariableAliasSchema,
            offset: VariableAliasSchema,
          }),
        ),
        v.description('The variables bound to a particular field on this layout grid'),
      ),
    ),
  }),
  v.description('Guides to align and place objects within a frames.'),
)

export type LayoutGrid = v.InferOutput<typeof LayoutGridSchema>

export const HasFramePropertiesTraitSchema = v.object({
  clipsContent: v.pipe(
    v.boolean(),
    v.description('Whether or not this node clip content outside of its bounds'),
  ),
  background: v.optional(
    v.pipe(
      v.array(PaintSchema),
      v.description(
        'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  backgroundColor: v.optional(
    v.pipe(
      RGBASchema,
      v.description(
        'Background color of the node. This is deprecated, as frames now support more than a solid color as a background. Please use the `fills` field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  layoutGrids: v.optional(
    v.pipe(
      v.array(LayoutGridSchema),
      v.description(
        'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
      ),
    ),
  ),
  overflowDirection: v.pipe(
    v.optional(
      v.picklist([
        'HORIZONTAL_SCROLLING',
        'VERTICAL_SCROLLING',
        'HORIZONTAL_AND_VERTICAL_SCROLLING',
        'NONE',
      ]),
      'NONE',
    ),
    v.description('Whether a node has primary axis scrolling, horizontal or vertical.'),
  ),
  layoutMode: v.pipe(
    v.optional(v.picklist(['NONE', 'HORIZONTAL', 'VERTICAL', 'GRID']), 'NONE'),
    v.description('Whether this layer uses auto-layout to position its children.'),
  ),
  primaryAxisSizingMode: v.pipe(
    v.optional(v.picklist(['FIXED', 'AUTO']), 'AUTO'),
    v.description(
      'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    ),
  ),
  counterAxisSizingMode: v.pipe(
    v.optional(v.picklist(['FIXED', 'AUTO']), 'AUTO'),
    v.description(
      'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    ),
  ),
  primaryAxisAlignItems: v.pipe(
    v.optional(v.picklist(['MIN', 'CENTER', 'MAX', 'SPACE_BETWEEN']), 'MIN'),
    v.description(
      "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
    ),
  ),
  counterAxisAlignItems: v.pipe(
    v.optional(v.picklist(['MIN', 'CENTER', 'MAX', 'BASELINE']), 'MIN'),
    v.description(
      "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
    ),
  ),
  paddingLeft: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
    ),
  ),
  paddingRight: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
    ),
  ),
  paddingTop: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
    ),
  ),
  paddingBottom: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
    ),
  ),
  itemSpacing: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
    ),
  ),
  itemReverseZIndex: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
    ),
  ),
  strokesIncludedInLayout: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
    ),
  ),
  layoutWrap: v.optional(
    v.pipe(
      v.picklist(['NO_WRAP', 'WRAP']),
      v.description('Whether this auto-layout frame has wrapping enabled.'),
    ),
  ),
  counterAxisSpacing: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
      ),
    ),
  ),
  counterAxisAlignContent: v.pipe(
    v.optional(v.picklist(['AUTO', 'SPACE_BETWEEN']), 'AUTO'),
    v.description(
      'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
    ),
  ),
})

export type HasFramePropertiesTrait = v.InferOutput<typeof HasFramePropertiesTraitSchema>

export const CornerTraitSchema = v.object({
  cornerRadius: v.pipe(
    v.optional(v.number(), 0),
    v.description('Radius of each corner if a single radius is set for all corners'),
  ),
  cornerSmoothing: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
      ),
    ),
  ),
  rectangleCornerRadii: v.optional(
    v.pipe(
      v.pipe(v.array(v.number()), v.length(4)),
      v.description(
        'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
      ),
    ),
  ),
})

export type CornerTrait = v.InferOutput<typeof CornerTraitSchema>

export const StrokeWeightsSchema = v.pipe(
  v.object({
    top: v.pipe(v.number(), v.description('The top stroke weight.')),
    right: v.pipe(v.number(), v.description('The right stroke weight.')),
    bottom: v.pipe(v.number(), v.description('The bottom stroke weight.')),
    left: v.pipe(v.number(), v.description('The left stroke weight.')),
  }),
  v.description('Individual stroke weights'),
)

export type StrokeWeights = v.InferOutput<typeof StrokeWeightsSchema>

export const IndividualStrokesTraitSchema = v.partial(
  v.object({
    individualStrokeWeights: v.pipe(
      StrokeWeightsSchema,
      v.description(
        'An object including the top, bottom, left, and right stroke weights. Only returned if individual stroke weights are used.',
      ),
    ),
  }),
)

export type IndividualStrokesTrait = v.InferOutput<typeof IndividualStrokesTraitSchema>

export const VariableWidthStrokesTraitSchema = v.partial(v.object({}))

export type VariableWidthStrokesTrait = v.InferOutput<typeof VariableWidthStrokesTraitSchema>

export const ComplexStrokesTraitSchema = v.partial(v.object({}))

export type ComplexStrokesTrait = v.InferOutput<typeof ComplexStrokesTraitSchema>

export const DevStatusTraitSchema = v.partial(
  v.object({
    devStatus: v.pipe(
      v.object({
        type: v.picklist(['NONE', 'READY_FOR_DEV', 'COMPLETED']),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional field where the designer can add more information about the design and what has changed.',
            ),
          ),
        ),
      }),
      v.description(
        'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
      ),
    ),
  }),
)

export type DevStatusTrait = v.InferOutput<typeof DevStatusTraitSchema>

export const AnnotationsTraitSchema = v.partial(v.object({}))

export type AnnotationsTrait = v.InferOutput<typeof AnnotationsTraitSchema>

export const ComponentPropertyTypeSchema = v.pipe(
  v.picklist(['BOOLEAN', 'INSTANCE_SWAP', 'TEXT', 'VARIANT', 'SLOT']),
  v.description('Component property type.'),
)

export type ComponentPropertyType = v.InferOutput<typeof ComponentPropertyTypeSchema>

export const SlotContentIdSchema = v.pipe(
  v.object({
    guid: v.pipe(
      v.object({
        sessionID: v.pipe(v.number(), v.integer()),
        localID: v.pipe(v.number(), v.integer()),
      }),
      v.description('Identifier for the slot content.'),
    ),
  }),
  v.description('Identifier for the content of a slot component property.'),
)

export type SlotContentId = v.InferOutput<typeof SlotContentIdSchema>

export const InstanceSwapPreferredValueSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['COMPONENT', 'COMPONENT_SET']),
      v.description('Type of node for this preferred value.'),
    ),
    key: v.pipe(v.string(), v.description('Key of this component or component set.')),
  }),
  v.description('Instance swap preferred value.'),
)

export type InstanceSwapPreferredValue = v.InferOutput<typeof InstanceSwapPreferredValueSchema>

export const SlotSettingsSchema = v.pipe(
  v.partial(
    v.object({
      stretchChildOnInsert: v.pipe(
        v.boolean(),
        v.description('Whether layers inserted into the slot fill its counter axis.'),
      ),
      displayEmptyByDefault: v.pipe(
        v.boolean(),
        v.description('Whether an empty slot is shown by default.'),
      ),
      minChildren: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Minimum number of children allowed in the slot. null means no minimum.'),
      ),
      maxChildren: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Maximum number of children allowed in the slot. null means no maximum.'),
      ),
      allowPreferredValuesOnly: v.pipe(
        v.boolean(),
        v.description('Whether slot contents are limited to preferred values.'),
      ),
    }),
  ),
  v.description('Slot-specific configuration for a SLOT component property.'),
)

export type SlotSettings = v.InferOutput<typeof SlotSettingsSchema>

export const ComponentPropertyDefinitionSchema = v.pipe(
  v.object({
    type: v.pipe(ComponentPropertyTypeSchema, v.description('Type of this component property.')),
    defaultValue: v.pipe(
      v.union([v.boolean(), v.string(), SlotContentIdSchema]),
      v.description('Initial value of this property for instances.'),
    ),
    variantOptions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('All possible values for this property. Only exists on VARIANT properties.'),
      ),
    ),
    preferredValues: v.optional(
      v.pipe(
        v.array(InstanceSwapPreferredValueSchema),
        v.description(
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
        ),
      ),
    ),
    slotSettings: v.optional(
      v.pipe(SlotSettingsSchema, v.description('Settings for a SLOT property.')),
    ),
  }),
  v.description('A property of a component.'),
)

export type ComponentPropertyDefinition = v.InferOutput<typeof ComponentPropertyDefinitionSchema>

export const ComponentPropertiesTraitSchema = v.partial(
  v.object({
    componentPropertyDefinitions: v.pipe(
      v.record(v.string(), ComponentPropertyDefinitionSchema),
      v.description(
        'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
      ),
    ),
  }),
)

export type ComponentPropertiesTrait = v.InferOutput<typeof ComponentPropertiesTraitSchema>

export const ConnectorEndpointSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        endpointNodeId: v.pipe(
          v.string(),
          v.description('Node ID that this endpoint attaches to.'),
        ),
        position: v.pipe(
          VectorSchema,
          v.description('The position of the endpoint relative to the node.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        endpointNodeId: v.pipe(
          v.string(),
          v.description('Node ID that this endpoint attaches to.'),
        ),
        magnet: v.pipe(
          v.picklist(['AUTO', 'TOP', 'BOTTOM', 'LEFT', 'RIGHT', 'CENTER']),
          v.description('The magnet type is a string enum.'),
        ),
      }),
    ),
  ]),
  v.description('Stores canvas location for a connector start/end point.'),
)

export type ConnectorEndpoint = v.InferOutput<typeof ConnectorEndpointSchema>

export const ConnectorLineTypeSchema = v.pipe(
  v.picklist(['STRAIGHT', 'ELBOWED', 'CURVED']),
  v.description('Connector line type.'),
)

export type ConnectorLineType = v.InferOutput<typeof ConnectorLineTypeSchema>

export const ConnectorTextBackgroundSchema = v.intersect([
  CornerTraitSchema,
  MinimalFillsTraitSchema,
])

export type ConnectorTextBackground = v.InferOutput<typeof ConnectorTextBackgroundSchema>

export const HasTextSublayerTraitSchema = v.object({
  characters: v.pipe(v.string(), v.description('Text contained within a text box.')),
})

export type HasTextSublayerTrait = v.InferOutput<typeof HasTextSublayerTraitSchema>

export const ConnectorNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('CONNECTOR'),
      v.description('The type of this node, represented by the string literal "CONNECTOR"'),
    ),
    connectorStart: v.pipe(
      ConnectorEndpointSchema,
      v.description('The starting point of the connector.'),
    ),
    connectorEnd: v.pipe(
      ConnectorEndpointSchema,
      v.description('The ending point of the connector.'),
    ),
    connectorStartStrokeCap: v.pipe(
      v.optional(
        v.picklist([
          'NONE',
          'LINE_ARROW',
          'TRIANGLE_ARROW',
          'DIAMOND_FILLED',
          'CIRCLE_FILLED',
          'TRIANGLE_FILLED',
        ]),
        'NONE',
      ),
      v.description('A string enum describing the end cap of the start of the connector.'),
    ),
    connectorEndStrokeCap: v.pipe(
      v.optional(
        v.picklist([
          'NONE',
          'LINE_ARROW',
          'TRIANGLE_ARROW',
          'DIAMOND_FILLED',
          'CIRCLE_FILLED',
          'TRIANGLE_FILLED',
        ]),
        'NONE',
      ),
      v.description('A string enum describing the end cap of the end of the connector.'),
    ),
    connectorLineType: v.pipe(ConnectorLineTypeSchema, v.description('Connector line type.')),
    textBackground: v.optional(
      v.pipe(ConnectorTextBackgroundSchema, v.description('Connector text background.')),
    ),
  }),
  IsLayerTraitSchema,
  HasLayoutTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  HasEffectsTraitSchema,
  HasExportSettingsTraitSchema,
  HasTextSublayerTraitSchema,
  MinimalStrokesTraitSchema,
])

export type ConnectorNode = v.InferOutput<typeof ConnectorNodeSchema>

export const ArcDataSchema = v.pipe(
  v.object({
    startingAngle: v.pipe(
      v.optional(v.number(), 0),
      v.description('Start of the sweep in radians.'),
    ),
    endingAngle: v.pipe(v.optional(v.number(), 0), v.description('End of the sweep in radians.')),
    innerRadius: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0),
      v.description('Inner radius value between 0 and 1'),
    ),
  }),
  v.description(
    'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
  ),
)

export type ArcData = v.InferOutput<typeof ArcDataSchema>

export const DefaultShapeTraitsSchema = v.intersect([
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

export type DefaultShapeTraits = v.InferOutput<typeof DefaultShapeTraitsSchema>

export const EllipseNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('ELLIPSE'),
      v.description('The type of this node, represented by the string literal "ELLIPSE"'),
    ),
    arcData: ArcDataSchema,
  }),
  DefaultShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export type EllipseNode = v.InferOutput<typeof EllipseNodeSchema>

export const EmbedNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('EMBED'),
      v.description('The type of this node, represented by the string literal "EMBED"'),
    ),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export type EmbedNode = v.InferOutput<typeof EmbedNodeSchema>

export const ComponentPropertySchema = v.pipe(
  v.object({
    type: v.pipe(ComponentPropertyTypeSchema, v.description('Type of this component property.')),
    value: v.pipe(
      v.union([v.boolean(), v.string(), SlotContentIdSchema]),
      v.description('Value of the property for this component instance.'),
    ),
    preferredValues: v.optional(
      v.pipe(
        v.array(InstanceSwapPreferredValueSchema),
        v.description(
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
        ),
      ),
    ),
    boundVariables: v.optional(
      v.pipe(
        v.partial(v.object({ value: VariableAliasSchema })),
        v.description('The variables bound to a particular field on this component property'),
      ),
    ),
  }),
  v.description('A property of a component.'),
)

export type ComponentProperty = v.InferOutput<typeof ComponentPropertySchema>

export const OverridesSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('A unique ID for a node.')),
    overriddenFields: v.pipe(v.array(v.string()), v.description('An array of properties.')),
  }),
  v.description('Fields directly overridden on an instance. Inherited overrides are not included.'),
)

export type Overrides = v.InferOutput<typeof OverridesSchema>

export const LineNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('LINE'),
      v.description('The type of this node, represented by the string literal "LINE"'),
    ),
  }),
  DefaultShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export type LineNode = v.InferOutput<typeof LineNodeSchema>

export const LinkUnfurlNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('LINK_UNFURL'),
      v.description('The type of this node, represented by the string literal "LINK_UNFURL"'),
    ),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export type LinkUnfurlNode = v.InferOutput<typeof LinkUnfurlNodeSchema>

export const RectangularShapeTraitsSchema = v.intersect([
  DefaultShapeTraitsSchema,
  CornerTraitSchema,
  IndividualStrokesTraitSchema,
  AnnotationsTraitSchema,
])

export type RectangularShapeTraits = v.InferOutput<typeof RectangularShapeTraitsSchema>

export const RectangleNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('RECTANGLE'),
      v.description('The type of this node, represented by the string literal "RECTANGLE"'),
    ),
  }),
  RectangularShapeTraitsSchema,
])

export type RectangleNode = v.InferOutput<typeof RectangleNodeSchema>

export const CornerRadiusShapeTraitsSchema = v.intersect([
  DefaultShapeTraitsSchema,
  CornerTraitSchema,
])

export type CornerRadiusShapeTraits = v.InferOutput<typeof CornerRadiusShapeTraitsSchema>

export const RegularPolygonNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('REGULAR_POLYGON'),
      v.description('The type of this node, represented by the string literal "REGULAR_POLYGON"'),
    ),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export type RegularPolygonNode = v.InferOutput<typeof RegularPolygonNodeSchema>

export const ShapeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Geometric shape type.'),
)

export type ShapeType = v.InferOutput<typeof ShapeTypeSchema>

export const ShapeWithTextNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('SHAPE_WITH_TEXT'),
      v.description('The type of this node, represented by the string literal "SHAPE_WITH_TEXT"'),
    ),
    shapeType: v.pipe(
      ShapeTypeSchema,
      v.description(
        'Geometric shape type. Most shape types have the same name as their tooltip but there are a few exceptions. ENG_DATABASE: Cylinder, ENG_QUEUE: Horizontal cylinder, ENG_FILE: File, ENG_FOLDER: Folder.',
      ),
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
  CornerTraitSchema,
  MinimalStrokesTraitSchema,
])

export type ShapeWithTextNode = v.InferOutput<typeof ShapeWithTextNodeSchema>

export const SliceNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('SLICE'),
      v.description('The type of this node, represented by the string literal "SLICE"'),
    ),
  }),
  IsLayerTraitSchema,
])

export type SliceNode = v.InferOutput<typeof SliceNodeSchema>

export const StarNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('STAR'),
      v.description('The type of this node, represented by the string literal "STAR"'),
    ),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export type StarNode = v.InferOutput<typeof StarNodeSchema>

export const StickyNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('STICKY'),
      v.description('The type of this node, represented by the string literal "STICKY"'),
    ),
    authorVisible: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, author name is visible.'),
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

export type StickyNode = v.InferOutput<typeof StickyNodeSchema>

export const TableCellNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('TABLE_CELL'),
      v.description('The type of this node, represented by the string literal "TABLE_CELL"'),
    ),
  }),
  IsLayerTraitSchema,
  MinimalFillsTraitSchema,
  HasLayoutTraitSchema,
  HasTextSublayerTraitSchema,
])

export type TableCellNode = v.InferOutput<typeof TableCellNodeSchema>

export const HyperlinkSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['URL', 'NODE']),
      v.description('The type of hyperlink. Can be either `URL` or `NODE`.'),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL that the hyperlink points to, if `type` is `URL`.'),
      ),
    ),
    nodeID: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the node that the hyperlink points to, if `type` is `NODE`.'),
      ),
    ),
  }),
  v.description('A link to either a URL or another frame (node) in the document.'),
)

export type Hyperlink = v.InferOutput<typeof HyperlinkSchema>

export const BaseTypeStyleSchema = v.object({
  fontFamily: v.optional(v.pipe(v.string(), v.description('Font family of text (standard name).'))),
  fontPostScriptName: v.optional(
    v.pipe(v.nullable(v.string()), v.description('PostScript font name.')),
  ),
  fontStyle: v.optional(
    v.pipe(
      v.string(),
      v.description('Describes visual weight or emphasis, such as Bold or Italic.'),
    ),
  ),
  italic: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether or not text is italicized.'),
  ),
  fontWeight: v.optional(v.pipe(v.number(), v.description('Numeric font weight.'))),
  fontSize: v.optional(v.pipe(v.number(), v.description('Font size in px.'))),
  textCase: v.optional(
    v.pipe(
      v.picklist(['ORIGINAL', 'UPPER', 'LOWER', 'TITLE', 'SMALL_CAPS', 'SMALL_CAPS_FORCED']),
      v.description('Text casing applied to the node, default is the original casing.'),
    ),
  ),
  textAlignHorizontal: v.optional(
    v.pipe(
      v.picklist(['LEFT', 'RIGHT', 'CENTER', 'JUSTIFIED']),
      v.description('Horizontal text alignment as string enum.'),
    ),
  ),
  textAlignVertical: v.optional(
    v.pipe(
      v.picklist(['TOP', 'CENTER', 'BOTTOM']),
      v.description('Vertical text alignment as string enum.'),
    ),
  ),
  letterSpacing: v.optional(v.pipe(v.number(), v.description('Space between characters in px.'))),
  fills: v.optional(
    v.pipe(
      v.array(PaintSchema),
      v.description('An array of fill paints applied to the characters.'),
    ),
  ),
  hyperlink: v.optional(v.pipe(HyperlinkSchema, v.description('Link to a URL or frame.'))),
  opentypeFlags: v.optional(
    v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
      ),
    ),
  ),
  semanticWeight: v.optional(
    v.pipe(
      v.picklist(['BOLD', 'NORMAL']),
      v.description(
        'Indicates how the font weight was overridden when there is a text style override.',
      ),
    ),
  ),
  semanticItalic: v.optional(
    v.pipe(
      v.picklist(['ITALIC', 'NORMAL']),
      v.description(
        'Indicates how the font style was overridden when there is a text style override.',
      ),
    ),
  ),
})

export type BaseTypeStyle = v.InferOutput<typeof BaseTypeStyleSchema>

export const TypeStyleSchema = v.intersect([
  v.pipe(
    v.object({
      paragraphSpacing: v.pipe(
        v.optional(v.number(), 0),
        v.description('Space between paragraphs in px, 0 if not present.'),
      ),
      paragraphIndent: v.pipe(
        v.optional(v.number(), 0),
        v.description('Paragraph indentation in px, 0 if not present.'),
      ),
      listSpacing: v.pipe(
        v.optional(v.number(), 0),
        v.description('Space between list items in px, 0 if not present.'),
      ),
      textDecoration: v.pipe(
        v.optional(v.picklist(['NONE', 'STRIKETHROUGH', 'UNDERLINE']), 'NONE'),
        v.description('Text decoration applied to the node, default is none.'),
      ),
      fontVariantPosition: v.pipe(
        v.optional(v.picklist(['NORMAL', 'SUPER', 'SUB']), 'NORMAL'),
        v.description('Whether the text is formatted as superscript or subscript.'),
      ),
      textAutoResize: v.pipe(
        v.optional(v.picklist(['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE']), 'NONE'),
        v.description(
          'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
        ),
      ),
      textTruncation: v.pipe(
        v.optional(v.picklist(['DISABLED', 'ENDING']), 'DISABLED'),
        v.description(
          'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
        ),
      ),
      maxLines: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
          ),
        ),
      ),
      lineHeightPx: v.optional(v.pipe(v.number(), v.description('Line height in px.'))),
      lineHeightPercent: v.pipe(
        v.optional(v.number(), 100),
        v.description(
          'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
        ),
      ),
      lineHeightPercentFontSize: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
          ),
        ),
      ),
      lineHeightUnit: v.optional(
        v.pipe(
          v.picklist(['PIXELS', 'FONT_SIZE_%', 'INTRINSIC_%']),
          v.description('The unit of the line height value specified by the user.'),
        ),
      ),
      isOverrideOverTextStyle: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
          ),
        ),
      ),
      boundVariables: v.optional(
        v.pipe(
          v.partial(
            v.object({
              fontFamily: VariableAliasSchema,
              fontSize: VariableAliasSchema,
              fontStyle: VariableAliasSchema,
              fontWeight: VariableAliasSchema,
              letterSpacing: VariableAliasSchema,
              lineHeight: VariableAliasSchema,
              paragraphSpacing: VariableAliasSchema,
              paragraphIndent: VariableAliasSchema,
            }),
          ),
          v.description('The variables bound to a particular field on this style'),
        ),
      ),
    }),
    v.description('Metadata for character formatting.'),
  ),
  BaseTypeStyleSchema,
])

export type TypeStyle = v.InferOutput<typeof TypeStyleSchema>

export const TypePropertiesTraitSchema = v.object({
  characters: v.pipe(v.string(), v.description('The raw characters in the text node.')),
  style: v.pipe(TypeStyleSchema, v.description('Style of text including font family and weight.')),
  characterStyleOverrides: v.pipe(
    v.array(v.number()),
    v.description(
      "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
    ),
  ),
  layoutVersion: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Internal property, preserved for backward compatibility. Avoid using this value.',
      ),
    ),
  ),
  styleOverrideTable: v.pipe(
    v.record(v.string(), TypeStyleSchema),
    v.description('Map from ID to TypeStyle for looking up style overrides.'),
  ),
  lineTypes: v.pipe(
    v.array(v.picklist(['NONE', 'ORDERED', 'UNORDERED'])),
    v.description(
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
    ),
  ),
  lineIndentations: v.pipe(
    v.array(v.number()),
    v.description(
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
    ),
  ),
})

export type TypePropertiesTrait = v.InferOutput<typeof TypePropertiesTraitSchema>

export const TextNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('TEXT'),
      v.description('The type of this node, represented by the string literal "TEXT"'),
    ),
  }),
  DefaultShapeTraitsSchema,
  TypePropertiesTraitSchema,
  AnnotationsTraitSchema,
])

export type TextNode = v.InferOutput<typeof TextNodeSchema>

export const TextPathTypeStyleSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        isOverrideOverTextStyle: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
          ),
        ),
        boundVariables: v.pipe(
          v.partial(
            v.object({
              fontFamily: VariableAliasSchema,
              fontSize: VariableAliasSchema,
              fontStyle: VariableAliasSchema,
              fontWeight: VariableAliasSchema,
              letterSpacing: VariableAliasSchema,
            }),
          ),
          v.description('The variables bound to a particular field on this style'),
        ),
      }),
    ),
    v.description('Metadata for character formatting for styles used in text paths.'),
  ),
  BaseTypeStyleSchema,
])

export type TextPathTypeStyle = v.InferOutput<typeof TextPathTypeStyleSchema>

export const TextPathPropertiesTraitSchema = v.pipe(
  v.looseObject({
    characters: v.pipe(v.string(), v.description('The raw characters in the text path node.')),
    style: v.pipe(
      TextPathTypeStyleSchema,
      v.description('Style of text including font family and weight.'),
    ),
    characterStyleOverrides: v.pipe(
      v.array(v.number()),
      v.description(
        "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
      ),
    ),
    layoutVersion: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Internal property, preserved for backward compatibility. Avoid using this value.',
        ),
      ),
    ),
    styleOverrideTable: v.pipe(
      v.record(v.string(), TextPathTypeStyleSchema),
      v.description('Map from ID to TextPathTypeStyle for looking up style overrides.'),
    ),
  }),
  v.check((input) => ['textPathStartData'].every((key) => Object.hasOwn(input, key))),
)

export type TextPathPropertiesTrait = v.InferOutput<typeof TextPathPropertiesTraitSchema>

export const TextPathNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('TEXT_PATH'),
      v.description('The type of this node, represented by the string literal "TEXT_PATH"'),
    ),
  }),
  DefaultShapeTraitsSchema,
  TextPathPropertiesTraitSchema,
])

export type TextPathNode = v.InferOutput<typeof TextPathNodeSchema>

export const TransformModifiersTraitSchema = v.partial(v.object({}))

export type TransformModifiersTrait = v.InferOutput<typeof TransformModifiersTraitSchema>

export const VectorNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('VECTOR'),
      v.description('The type of this node, represented by the string literal "VECTOR"'),
    ),
  }),
  CornerRadiusShapeTraitsSchema,
  AnnotationsTraitSchema,
])

export type VectorNode = v.InferOutput<typeof VectorNodeSchema>

export const WashiTapeNodeSchema = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('WASHI_TAPE'),
      v.description('The type of this node, represented by the string literal "WASHI_TAPE"'),
    ),
  }),
  DefaultShapeTraitsSchema,
])

export type WashiTapeNode = v.InferOutput<typeof WashiTapeNodeSchema>

type HasChildrenTraitType = { children: v.InferOutput<typeof SubcanvasNodeSchema>[] }

export const HasChildrenTraitSchema: v.GenericSchema<HasChildrenTraitType> = v.object({
  children: v.pipe(
    v.array(v.lazy(() => SubcanvasNodeSchema)),
    v.description('An array of nodes that are direct children of this node'),
  ),
})

export type HasChildrenTrait = v.InferOutput<typeof HasChildrenTraitSchema>

type SubcanvasNodeType =
  | v.InferOutput<typeof BooleanOperationNodeSchema>
  | v.InferOutput<typeof ComponentNodeSchema>
  | v.InferOutput<typeof ComponentSetNodeSchema>
  | v.InferOutput<typeof ConnectorNodeSchema>
  | v.InferOutput<typeof EllipseNodeSchema>
  | v.InferOutput<typeof EmbedNodeSchema>
  | v.InferOutput<typeof FrameNodeSchema>
  | v.InferOutput<typeof GroupNodeSchema>
  | v.InferOutput<typeof InstanceNodeSchema>
  | v.InferOutput<typeof LineNodeSchema>
  | v.InferOutput<typeof LinkUnfurlNodeSchema>
  | v.InferOutput<typeof RectangleNodeSchema>
  | v.InferOutput<typeof RegularPolygonNodeSchema>
  | v.InferOutput<typeof SectionNodeSchema>
  | v.InferOutput<typeof ShapeWithTextNodeSchema>
  | v.InferOutput<typeof SliceNodeSchema>
  | v.InferOutput<typeof StarNodeSchema>
  | v.InferOutput<typeof StickyNodeSchema>
  | v.InferOutput<typeof TableNodeSchema>
  | v.InferOutput<typeof TableCellNodeSchema>
  | v.InferOutput<typeof TextNodeSchema>
  | v.InferOutput<typeof TextPathNodeSchema>
  | v.InferOutput<typeof TransformGroupNodeSchema>
  | v.InferOutput<typeof VectorNodeSchema>
  | v.InferOutput<typeof WashiTapeNodeSchema>
  | v.InferOutput<typeof WidgetNodeSchema>

export const SubcanvasNodeSchema: v.GenericSchema<SubcanvasNodeType> = v.union([
  v.intersect([
    v.lazy(() => BooleanOperationNodeSchema),
    v.object({ type: v.literal('BOOLEAN_OPERATION') }),
  ]),
  v.intersect([v.lazy(() => ComponentNodeSchema), v.object({ type: v.literal('COMPONENT') })]),
  v.intersect([
    v.lazy(() => ComponentSetNodeSchema),
    v.object({ type: v.literal('COMPONENT_SET') }),
  ]),
  v.intersect([ConnectorNodeSchema, v.object({ type: v.literal('CONNECTOR') })]),
  v.intersect([EllipseNodeSchema, v.object({ type: v.literal('ELLIPSE') })]),
  v.intersect([EmbedNodeSchema, v.object({ type: v.literal('EMBED') })]),
  v.intersect([v.lazy(() => FrameNodeSchema), v.object({ type: v.literal('FRAME') })]),
  v.intersect([v.lazy(() => GroupNodeSchema), v.object({ type: v.literal('GROUP') })]),
  v.intersect([v.lazy(() => InstanceNodeSchema), v.object({ type: v.literal('INSTANCE') })]),
  v.intersect([LineNodeSchema, v.object({ type: v.literal('LINE') })]),
  v.intersect([LinkUnfurlNodeSchema, v.object({ type: v.literal('LINK_UNFURL') })]),
  v.intersect([RectangleNodeSchema, v.object({ type: v.literal('RECTANGLE') })]),
  v.intersect([RegularPolygonNodeSchema, v.object({ type: v.literal('REGULAR_POLYGON') })]),
  v.intersect([v.lazy(() => SectionNodeSchema), v.object({ type: v.literal('SECTION') })]),
  v.intersect([ShapeWithTextNodeSchema, v.object({ type: v.literal('SHAPE_WITH_TEXT') })]),
  v.intersect([SliceNodeSchema, v.object({ type: v.literal('SLICE') })]),
  v.intersect([StarNodeSchema, v.object({ type: v.literal('STAR') })]),
  v.intersect([StickyNodeSchema, v.object({ type: v.literal('STICKY') })]),
  v.intersect([v.lazy(() => TableNodeSchema), v.object({ type: v.literal('TABLE') })]),
  v.intersect([TableCellNodeSchema, v.object({ type: v.literal('TABLE_CELL') })]),
  v.intersect([TextNodeSchema, v.object({ type: v.literal('TEXT') })]),
  v.intersect([TextPathNodeSchema, v.object({ type: v.literal('TEXT_PATH') })]),
  v.intersect([
    v.lazy(() => TransformGroupNodeSchema),
    v.object({ type: v.literal('TRANSFORM_GROUP') }),
  ]),
  v.intersect([VectorNodeSchema, v.object({ type: v.literal('VECTOR') })]),
  v.intersect([WashiTapeNodeSchema, v.object({ type: v.literal('WASHI_TAPE') })]),
  v.intersect([v.lazy(() => WidgetNodeSchema), v.object({ type: v.literal('WIDGET') })]),
])

export type SubcanvasNode = v.InferOutput<typeof SubcanvasNodeSchema>

type BooleanOperationNodeType = {
  type: 'BOOLEAN_OPERATION'
  booleanOperation: 'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'
} & v.InferOutput<typeof IsLayerTraitSchema> &
  v.InferOutput<typeof HasBlendModeAndOpacityTraitSchema> &
  v.InferOutput<typeof HasChildrenTraitSchema> &
  v.InferOutput<typeof HasLayoutTraitSchema> &
  v.InferOutput<typeof HasGeometryTraitSchema> &
  v.InferOutput<typeof HasExportSettingsTraitSchema> &
  v.InferOutput<typeof HasEffectsTraitSchema> &
  v.InferOutput<typeof HasMaskTraitSchema> &
  v.InferOutput<typeof TransitionSourceTraitSchema>

export const BooleanOperationNodeSchema: v.GenericSchema<BooleanOperationNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('BOOLEAN_OPERATION'),
      v.description('The type of this node, represented by the string literal "BOOLEAN_OPERATION"'),
    ),
    booleanOperation: v.pipe(
      v.picklist(['UNION', 'INTERSECT', 'SUBTRACT', 'EXCLUDE']),
      v.description('A string enum indicating the type of boolean operation applied.'),
    ),
  }),
  IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  v.lazy(() => HasChildrenTraitSchema),
  HasLayoutTraitSchema,
  HasGeometryTraitSchema,
  HasExportSettingsTraitSchema,
  HasEffectsTraitSchema,
  HasMaskTraitSchema,
  TransitionSourceTraitSchema,
])

export type BooleanOperationNode = v.InferOutput<typeof BooleanOperationNodeSchema>

type ComponentNodeType = { type: 'COMPONENT' } & v.InferOutput<typeof FrameTraitsSchema> &
  v.InferOutput<typeof ComponentPropertiesTraitSchema>

export const ComponentNodeSchema: v.GenericSchema<ComponentNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('COMPONENT'),
      v.description('The type of this node, represented by the string literal "COMPONENT"'),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
  ComponentPropertiesTraitSchema,
])

export type ComponentNode = v.InferOutput<typeof ComponentNodeSchema>

type FrameTraitsType = v.InferOutput<typeof IsLayerTraitSchema> &
  v.InferOutput<typeof HasBlendModeAndOpacityTraitSchema> &
  v.InferOutput<typeof HasChildrenTraitSchema> &
  v.InferOutput<typeof HasLayoutTraitSchema> &
  v.InferOutput<typeof HasFramePropertiesTraitSchema> &
  v.InferOutput<typeof CornerTraitSchema> &
  v.InferOutput<typeof HasGeometryTraitSchema> &
  v.InferOutput<typeof HasExportSettingsTraitSchema> &
  v.InferOutput<typeof HasEffectsTraitSchema> &
  v.InferOutput<typeof HasMaskTraitSchema> &
  v.InferOutput<typeof TransitionSourceTraitSchema> &
  v.InferOutput<typeof IndividualStrokesTraitSchema> &
  v.InferOutput<typeof VariableWidthStrokesTraitSchema> &
  v.InferOutput<typeof ComplexStrokesTraitSchema> &
  v.InferOutput<typeof DevStatusTraitSchema> &
  v.InferOutput<typeof AnnotationsTraitSchema>

export const FrameTraitsSchema: v.GenericSchema<FrameTraitsType> = v.intersect([
  IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  v.lazy(() => HasChildrenTraitSchema),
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
])

export type FrameTraits = v.InferOutput<typeof FrameTraitsSchema>

type ComponentSetNodeType = { type: 'COMPONENT_SET' } & v.InferOutput<typeof FrameTraitsSchema> &
  v.InferOutput<typeof ComponentPropertiesTraitSchema>

export const ComponentSetNodeSchema: v.GenericSchema<ComponentSetNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('COMPONENT_SET'),
      v.description('The type of this node, represented by the string literal "COMPONENT_SET"'),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
  ComponentPropertiesTraitSchema,
])

export type ComponentSetNode = v.InferOutput<typeof ComponentSetNodeSchema>

type FrameNodeType = { type: 'FRAME' } & v.InferOutput<typeof FrameTraitsSchema>

export const FrameNodeSchema: v.GenericSchema<FrameNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('FRAME'),
      v.description('The type of this node, represented by the string literal "FRAME"'),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
])

export type FrameNode = v.InferOutput<typeof FrameNodeSchema>

type GroupNodeType = { type: 'GROUP' } & v.InferOutput<typeof FrameTraitsSchema>

export const GroupNodeSchema: v.GenericSchema<GroupNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('GROUP'),
      v.description('The type of this node, represented by the string literal "GROUP"'),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
])

export type GroupNode = v.InferOutput<typeof GroupNodeSchema>

type InstanceNodeType = {
  type: 'INSTANCE'
  componentId: string
  isExposedInstance?: boolean | undefined
  exposedInstances?: string[] | undefined
  componentProperties?: { [key: string]: v.InferOutput<typeof ComponentPropertySchema> } | undefined
  overrides: v.InferOutput<typeof OverridesSchema>[]
} & v.InferOutput<typeof FrameTraitsSchema>

export const InstanceNodeSchema: v.GenericSchema<InstanceNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('INSTANCE'),
      v.description('The type of this node, represented by the string literal "INSTANCE"'),
    ),
    componentId: v.pipe(v.string(), v.description('ID of component that this instance came from.')),
    isExposedInstance: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, this node has been marked as exposed to its containing component or component set.',
      ),
    ),
    exposedInstances: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("IDs of instances that have been exposed to this node's level."),
      ),
    ),
    componentProperties: v.optional(
      v.pipe(
        v.record(v.string(), ComponentPropertySchema),
        v.description(
          'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
        ),
      ),
    ),
    overrides: v.pipe(
      v.array(OverridesSchema),
      v.description(
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
])

export type InstanceNode = v.InferOutput<typeof InstanceNodeSchema>

type SectionNodeType = { type: 'SECTION'; sectionContentsHidden: boolean } & v.InferOutput<
  typeof IsLayerTraitSchema
> &
  v.InferOutput<typeof HasGeometryTraitSchema> &
  v.InferOutput<typeof HasChildrenTraitSchema> &
  v.InferOutput<typeof HasLayoutTraitSchema> &
  v.InferOutput<typeof DevStatusTraitSchema>

export const SectionNodeSchema: v.GenericSchema<SectionNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('SECTION'),
      v.description('The type of this node, represented by the string literal "SECTION"'),
    ),
    sectionContentsHidden: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the contents of the section are visible'),
    ),
  }),
  IsLayerTraitSchema,
  HasGeometryTraitSchema,
  v.lazy(() => HasChildrenTraitSchema),
  HasLayoutTraitSchema,
  DevStatusTraitSchema,
])

export type SectionNode = v.InferOutput<typeof SectionNodeSchema>

type TableNodeType = { type: 'TABLE' } & v.InferOutput<typeof IsLayerTraitSchema> &
  v.InferOutput<typeof HasChildrenTraitSchema> &
  v.InferOutput<typeof HasLayoutTraitSchema> &
  v.InferOutput<typeof MinimalStrokesTraitSchema> &
  v.InferOutput<typeof HasEffectsTraitSchema> &
  v.InferOutput<typeof HasBlendModeAndOpacityTraitSchema> &
  v.InferOutput<typeof HasExportSettingsTraitSchema>

export const TableNodeSchema: v.GenericSchema<TableNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('TABLE'),
      v.description('The type of this node, represented by the string literal "TABLE"'),
    ),
  }),
  IsLayerTraitSchema,
  v.lazy(() => HasChildrenTraitSchema),
  HasLayoutTraitSchema,
  MinimalStrokesTraitSchema,
  HasEffectsTraitSchema,
  HasBlendModeAndOpacityTraitSchema,
  HasExportSettingsTraitSchema,
])

export type TableNode = v.InferOutput<typeof TableNodeSchema>

type TransformGroupNodeType = { type: 'TRANSFORM_GROUP' } & v.InferOutput<
  typeof FrameTraitsSchema
> &
  v.InferOutput<typeof TransformModifiersTraitSchema>

export const TransformGroupNodeSchema: v.GenericSchema<TransformGroupNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('TRANSFORM_GROUP'),
      v.description('The type of this node, represented by the string literal "TRANSFORM_GROUP"'),
    ),
  }),
  v.lazy(() => FrameTraitsSchema),
  TransformModifiersTraitSchema,
])

export type TransformGroupNode = v.InferOutput<typeof TransformGroupNodeSchema>

type WidgetNodeType = { type: 'WIDGET' } & v.InferOutput<typeof IsLayerTraitSchema> &
  v.InferOutput<typeof HasExportSettingsTraitSchema> &
  v.InferOutput<typeof HasChildrenTraitSchema>

export const WidgetNodeSchema: v.GenericSchema<WidgetNodeType> = v.intersect([
  v.object({
    type: v.pipe(
      v.literal('WIDGET'),
      v.description('The type of this node, represented by the string literal "WIDGET"'),
    ),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
  v.lazy(() => HasChildrenTraitSchema),
])

export type WidgetNode = v.InferOutput<typeof WidgetNodeSchema>

export const FlowStartingPointSchema = v.pipe(
  v.object({
    nodeId: v.pipe(v.string(), v.description('Unique identifier specifying the frame.')),
    name: v.pipe(v.string(), v.description('Name of flow.')),
  }),
  v.description(
    'A flow starting point used when launching a prototype to enter Presentation view.',
  ),
)

export type FlowStartingPoint = v.InferOutput<typeof FlowStartingPointSchema>

export const SizeSchema = v.pipe(
  v.object({
    width: v.pipe(v.number(), v.description('The width of a size.')),
    height: v.pipe(v.number(), v.description('the height of a size.')),
  }),
  v.description('A width and a height.'),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const PrototypeDeviceSchema = v.pipe(
  v.object({
    type: v.picklist(['NONE', 'PRESET', 'CUSTOM', 'PRESENTATION']),
    size: v.optional(SizeSchema),
    presetIdentifier: v.optional(v.string()),
    rotation: v.picklist(['NONE', 'CCW_90']),
  }),
  v.description('The device used to view a prototype.'),
)

export type PrototypeDevice = v.InferOutput<typeof PrototypeDeviceSchema>

export const MeasurementStartEndSchema = v.pipe(
  v.object({ nodeId: v.string(), side: v.picklist(['TOP', 'RIGHT', 'BOTTOM', 'LEFT']) }),
  v.description('The node and side a measurement is pinned to'),
)

export type MeasurementStartEnd = v.InferOutput<typeof MeasurementStartEndSchema>

export const MeasurementOffsetInnerSchema = v.pipe(
  v.object({ type: v.literal('INNER'), relative: v.number() }),
  v.description('Measurement offset relative to the inside of the start node'),
)

export type MeasurementOffsetInner = v.InferOutput<typeof MeasurementOffsetInnerSchema>

export const MeasurementOffsetOuterSchema = v.pipe(
  v.object({ type: v.literal('OUTER'), fixed: v.number() }),
  v.description('Measurement offset relative to the outside of the start node'),
)

export type MeasurementOffsetOuter = v.InferOutput<typeof MeasurementOffsetOuterSchema>

export const MeasurementSchema = v.pipe(
  v.object({
    id: v.string(),
    start: MeasurementStartEndSchema,
    end: MeasurementStartEndSchema,
    offset: v.union([MeasurementOffsetInnerSchema, MeasurementOffsetOuterSchema]),
    freeText: v.optional(
      v.pipe(
        v.string(),
        v.description('When manually overridden, the displayed value of the measurement'),
      ),
    ),
  }),
  v.description('A pinned distance between two nodes in Dev Mode'),
)

export type Measurement = v.InferOutput<typeof MeasurementSchema>

export const CanvasNodeSchema = v.intersect([
  v.object({
    type: v.literal('CANVAS'),
    children: v.array(SubcanvasNodeSchema),
    backgroundColor: v.pipe(RGBASchema, v.description('Background color of the canvas.')),
    prototypeStartNodeID: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
      ),
      v.metadata({ deprecated: true }),
    ),
    flowStartingPoints: v.pipe(
      v.array(FlowStartingPointSchema),
      v.description(
        'An array of flow starting points sorted by its position in the prototype settings panel.',
      ),
    ),
    prototypeDevice: v.pipe(
      PrototypeDeviceSchema,
      v.description('The device used to view a prototype.'),
    ),
    prototypeBackgrounds: v.optional(
      v.pipe(
        v.array(RGBASchema),
        v.description(
          'The background color of the prototype (currently only supports a single solid color paint).',
        ),
      ),
    ),
    measurements: v.optional(v.array(MeasurementSchema)),
  }),
  IsLayerTraitSchema,
  HasExportSettingsTraitSchema,
])

export type CanvasNode = v.InferOutput<typeof CanvasNodeSchema>

export const DocumentNodeSchema = v.intersect([
  v.object({ type: v.literal('DOCUMENT'), children: v.array(CanvasNodeSchema) }),
  IsLayerTraitSchema,
])

export type DocumentNode = v.InferOutput<typeof DocumentNodeSchema>

export const NodeSchema = v.union([
  v.intersect([BooleanOperationNodeSchema, v.object({ type: v.literal('BOOLEAN_OPERATION') })]),
  v.intersect([ComponentNodeSchema, v.object({ type: v.literal('COMPONENT') })]),
  v.intersect([ComponentSetNodeSchema, v.object({ type: v.literal('COMPONENT_SET') })]),
  v.intersect([ConnectorNodeSchema, v.object({ type: v.literal('CONNECTOR') })]),
  v.intersect([EllipseNodeSchema, v.object({ type: v.literal('ELLIPSE') })]),
  v.intersect([EmbedNodeSchema, v.object({ type: v.literal('EMBED') })]),
  v.intersect([FrameNodeSchema, v.object({ type: v.literal('FRAME') })]),
  v.intersect([GroupNodeSchema, v.object({ type: v.literal('GROUP') })]),
  v.intersect([InstanceNodeSchema, v.object({ type: v.literal('INSTANCE') })]),
  v.intersect([LineNodeSchema, v.object({ type: v.literal('LINE') })]),
  v.intersect([LinkUnfurlNodeSchema, v.object({ type: v.literal('LINK_UNFURL') })]),
  v.intersect([RectangleNodeSchema, v.object({ type: v.literal('RECTANGLE') })]),
  v.intersect([RegularPolygonNodeSchema, v.object({ type: v.literal('REGULAR_POLYGON') })]),
  v.intersect([SectionNodeSchema, v.object({ type: v.literal('SECTION') })]),
  v.intersect([ShapeWithTextNodeSchema, v.object({ type: v.literal('SHAPE_WITH_TEXT') })]),
  v.intersect([SliceNodeSchema, v.object({ type: v.literal('SLICE') })]),
  v.intersect([StarNodeSchema, v.object({ type: v.literal('STAR') })]),
  v.intersect([StickyNodeSchema, v.object({ type: v.literal('STICKY') })]),
  v.intersect([TableNodeSchema, v.object({ type: v.literal('TABLE') })]),
  v.intersect([TableCellNodeSchema, v.object({ type: v.literal('TABLE_CELL') })]),
  v.intersect([TextNodeSchema, v.object({ type: v.literal('TEXT') })]),
  v.intersect([TextPathNodeSchema, v.object({ type: v.literal('TEXT_PATH') })]),
  v.intersect([TransformGroupNodeSchema, v.object({ type: v.literal('TRANSFORM_GROUP') })]),
  v.intersect([VectorNodeSchema, v.object({ type: v.literal('VECTOR') })]),
  v.intersect([WashiTapeNodeSchema, v.object({ type: v.literal('WASHI_TAPE') })]),
  v.intersect([WidgetNodeSchema, v.object({ type: v.literal('WIDGET') })]),
  v.intersect([DocumentNodeSchema, v.object({ type: v.literal('DOCUMENT') })]),
  v.intersect([CanvasNodeSchema, v.object({ type: v.literal('CANVAS') })]),
])

export type Node = v.InferOutput<typeof NodeSchema>

export const StyleTypeSchema = v.pipe(
  v.picklist(['FILL', 'TEXT', 'EFFECT', 'GRID']),
  v.description('The type of style'),
)

export type StyleType = v.InferOutput<typeof StyleTypeSchema>

export const StyleSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The key of the style')),
    name: v.pipe(v.string(), v.description('Name of the style')),
    description: v.pipe(v.string(), v.description('Description of the style')),
    remote: v.pipe(
      v.boolean(),
      v.description("Whether this style is a remote style that doesn't live in this file"),
    ),
    styleType: StyleTypeSchema,
  }),
  v.description(
    "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
  ),
)

export type Style = v.InferOutput<typeof StyleSchema>

export const DocumentationLinkSchema = v.pipe(
  v.object({
    uri: v.pipe(v.string(), v.description('Should be a valid URI (e.g. https://www.figma.com).')),
  }),
  v.description('Represents a link to documentation for a component or component set.'),
)

export type DocumentationLink = v.InferOutput<typeof DocumentationLinkSchema>

export const ComponentSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The key of the component')),
    name: v.pipe(v.string(), v.description('Name of the component')),
    description: v.pipe(
      v.string(),
      v.description('The description of the component as entered in the editor'),
    ),
    componentSetId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the component set if the component belongs to one'),
      ),
    ),
    documentationLinks: v.pipe(
      v.array(DocumentationLinkSchema),
      v.description('An array of documentation links attached to this component'),
    ),
    remote: v.pipe(
      v.boolean(),
      v.description("Whether this component is a remote component that doesn't live in this file"),
    ),
  }),
  v.description(
    'A description of a main component. Helps you identify which component instances are attached to.',
  ),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const ComponentSetSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The key of the component set')),
    name: v.pipe(v.string(), v.description('Name of the component set')),
    description: v.pipe(
      v.string(),
      v.description('The description of the component set as entered in the editor'),
    ),
    documentationLinks: v.optional(
      v.pipe(
        v.array(DocumentationLinkSchema),
        v.description('An array of documentation links attached to this component set'),
      ),
    ),
    remote: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether this component set is a remote component set that doesn't live in this file",
        ),
      ),
    ),
  }),
  v.description(
    'A description of a component set, which is a node containing a set of variants of a component.',
  ),
)

export type ComponentSet = v.InferOutput<typeof ComponentSetSchema>

export const FrameOffsetSchema = v.pipe(
  v.object({
    node_id: v.pipe(v.string(), v.description('Unique id specifying the frame.')),
    node_offset: v.pipe(
      VectorSchema,
      v.description('2D vector offset within the frame from the top-left corner.'),
    ),
  }),
  v.description('Position of a comment relative to the frame to which it is attached.'),
)

export type FrameOffset = v.InferOutput<typeof FrameOffsetSchema>

export const RegionSchema = v.pipe(
  v.object({
    x: v.pipe(v.number(), v.description('X coordinate of the position.')),
    y: v.pipe(v.number(), v.description('Y coordinate of the position.')),
    region_height: v.pipe(
      v.number(),
      v.description('The height of the comment region. Must be greater than 0.'),
    ),
    region_width: v.pipe(
      v.number(),
      v.description('The width of the comment region. Must be greater than 0.'),
    ),
    comment_pin_corner: v.pipe(
      v.optional(
        v.picklist(['top-left', 'top-right', 'bottom-left', 'bottom-right']),
        'bottom-right',
      ),
      v.description(
        "The corner of the comment region to pin to the node's corner as a string enum.",
      ),
    ),
  }),
  v.description('Position of a region comment on the canvas.'),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const FrameOffsetRegionSchema = v.pipe(
  v.object({
    node_id: v.pipe(v.string(), v.description('Unique id specifying the frame.')),
    node_offset: v.pipe(
      VectorSchema,
      v.description('2D vector offset within the frame from the top-left corner.'),
    ),
    region_height: v.pipe(
      v.number(),
      v.description('The height of the comment region. Must be greater than 0.'),
    ),
    region_width: v.pipe(
      v.number(),
      v.description('The width of the comment region. Must be greater than 0.'),
    ),
    comment_pin_corner: v.pipe(
      v.optional(
        v.picklist(['top-left', 'top-right', 'bottom-left', 'bottom-right']),
        'bottom-right',
      ),
      v.description(
        "The corner of the comment region to pin to the node's corner as a string enum.",
      ),
    ),
  }),
  v.description('Position of a region comment relative to the frame to which it is attached.'),
)

export type FrameOffsetRegion = v.InferOutput<typeof FrameOffsetRegionSchema>

export const UserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique stable id of the user.')),
    handle: v.pipe(v.string(), v.description('Name of the user.')),
    img_url: v.pipe(v.string(), v.description("URL link to the user's profile image.")),
  }),
  v.description('A description of a user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const EmojiSchema = v.pipe(
  v.string(),
  v.description(
    'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
  ),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const ReactionSchema = v.pipe(
  v.object({
    user: v.pipe(UserSchema, v.description('The user who left the reaction.')),
    emoji: EmojiSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the reaction was left.'),
    ),
  }),
  v.description('A reaction left by a user.'),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const CommentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for comment.')),
    client_meta: v.pipe(
      v.union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema]),
      v.description(
        'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
      ),
    ),
    file_key: v.pipe(v.string(), v.description('The file in which the comment lives')),
    parent_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If present, the id of the comment to which this is the reply'),
      ),
    ),
    user: v.pipe(UserSchema, v.description('The user who left the comment')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the comment was left'),
    ),
    resolved_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('If set, the UTC ISO 8601 time the comment was resolved'),
      ),
    ),
    message: v.pipe(v.string(), v.description('The content of the comment')),
    order_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Only set for top level comments. The number displayed with the comment in the UI',
      ),
    ),
    reactions: v.pipe(
      v.array(ReactionSchema),
      v.description('An array of reactions to the comment'),
    ),
  }),
  v.description('A comment or reply left by a user.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const FrameInfoSchema = v.pipe(
  v.object({
    nodeId: v.optional(
      v.pipe(v.string(), v.description('The ID of the frame node within the file.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the frame node.'))),
    backgroundColor: v.optional(
      v.pipe(v.string(), v.description('The background color of the frame node.')),
    ),
    pageId: v.pipe(v.string(), v.description('The ID of the page containing the frame node.')),
    pageName: v.pipe(v.string(), v.description('The name of the page containing the frame node.')),
    containingStateGroup: v.optional(
      v.pipe(
        v.union([
          v.partial(
            v.object({
              nodeId: v.pipe(v.string(), v.description('The ID of the state group node.')),
              name: v.pipe(v.string(), v.description('The name of the state group node.')),
            }),
          ),
          v.null(),
        ]),
        v.description('Deprecated - Use containingComponentSet instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    containingComponentSet: v.optional(
      v.pipe(
        v.union([
          v.partial(
            v.object({
              nodeId: v.pipe(v.string(), v.description('The ID of the component set node.')),
              name: v.pipe(v.string(), v.description('The name of the component set node.')),
            }),
          ),
          v.null(),
        ]),
        v.description('The component set node that contains the frame node.'),
      ),
    ),
  }),
  v.description('Data on the frame a component resides in.'),
)

export type FrameInfo = v.InferOutput<typeof FrameInfoSchema>

export const PublishedComponentSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The unique identifier for the component.')),
    file_key: v.pipe(
      v.string(),
      v.description('The unique identifier of the Figma file that contains the component.'),
    ),
    node_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the component node within the Figma file.'),
    ),
    thumbnail_url: v.optional(
      v.pipe(v.string(), v.description('A URL to a thumbnail image of the component.')),
    ),
    name: v.pipe(v.string(), v.description('The name of the component.')),
    description: v.pipe(
      v.string(),
      v.description('The description of the component as entered by the publisher.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the component was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the component was last updated.'),
    ),
    user: v.pipe(UserSchema, v.description('The user who last updated the component.')),
    containing_frame: v.optional(
      v.pipe(FrameInfoSchema, v.description('The containing frame of the component.')),
    ),
  }),
  v.description(
    'An arrangement of published UI elements that can be instantiated across figma files.',
  ),
)

export type PublishedComponent = v.InferOutput<typeof PublishedComponentSchema>

export const PublishedComponentSetSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The unique identifier for the component set.')),
    file_key: v.pipe(
      v.string(),
      v.description('The unique identifier of the Figma file that contains the component set.'),
    ),
    node_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the component set node within the Figma file.'),
    ),
    thumbnail_url: v.optional(
      v.pipe(v.string(), v.description('A URL to a thumbnail image of the component set.')),
    ),
    name: v.pipe(v.string(), v.description('The name of the component set.')),
    description: v.pipe(
      v.string(),
      v.description('The description of the component set as entered by the publisher.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the component set was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the component set was last updated.'),
    ),
    user: v.pipe(UserSchema, v.description('The user who last updated the component set.')),
    containing_frame: v.optional(
      v.pipe(FrameInfoSchema, v.description('The containing frame of the component set.')),
    ),
  }),
  v.description('A node containing a set of variants of a component.'),
)

export type PublishedComponentSet = v.InferOutput<typeof PublishedComponentSetSchema>

export const PublishedStyleSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The unique identifier for the style')),
    file_key: v.pipe(
      v.string(),
      v.description('The unique identifier of the Figma file that contains the style.'),
    ),
    node_id: v.pipe(v.string(), v.description('ID of the style node within the figma file')),
    style_type: StyleTypeSchema,
    thumbnail_url: v.optional(
      v.pipe(v.string(), v.description('A URL to a thumbnail image of the style.')),
    ),
    name: v.pipe(v.string(), v.description('The name of the style.')),
    description: v.pipe(
      v.string(),
      v.description('The description of the style as entered by the publisher.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the style was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time when the style was last updated.'),
    ),
    user: v.pipe(UserSchema, v.description('The user who last updated the style.')),
    sort_position: v.pipe(
      v.string(),
      v.description('A user specified order number by which the style can be sorted.'),
    ),
  }),
  v.description('A set of published properties that can be applied to nodes.'),
)

export type PublishedStyle = v.InferOutput<typeof PublishedStyleSchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the project.')),
    name: v.pipe(v.string(), v.description('The name of the project.')),
  }),
  v.description('A Project can be identified by both the Project name, and the Project ID.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const VersionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for version')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the version was created'),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label given to the version in the editor'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the version as entered in the editor'),
    ),
    user: v.pipe(UserSchema, v.description('The user that created the version')),
    thumbnail_url: v.optional(
      v.pipe(v.string(), v.description('A URL to a thumbnail image of the file version.')),
    ),
  }),
  v.description('A version of a file'),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const CreateFolderRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('The name of the folder.')),
    sharing_audience_control: v.pipe(
      v.picklist(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
      v.description(
        'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
      ),
    ),
  }),
  v.description('Properties for the folder to create.'),
)

export type CreateFolderRequest = v.InferOutput<typeof CreateFolderRequestSchema>

export const FolderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the folder.')),
    name: v.pipe(v.string(), v.description('The name of the folder.')),
    parent_folder_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
      ),
    ),
    sharing_audience_control: v.optional(
      v.pipe(
        v.picklist(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
        v.description('The audience that can access the folder.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the folder was created.'),
      ),
    ),
  }),
  v.description(
    'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
  ),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const WebhookV2EventSchema = v.pipe(
  v.picklist([
    'PING',
    'FILE_UPDATE',
    'FILE_VERSION_UPDATE',
    'FILE_DELETE',
    'LIBRARY_PUBLISH',
    'FILE_COMMENT',
    'DEV_MODE_STATUS_UPDATE',
  ]),
  v.description('An enum representing the possible events that a webhook can subscribe to'),
)

export type WebhookV2Event = v.InferOutput<typeof WebhookV2EventSchema>

export const WebhookV2StatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PAUSED']),
  v.description(
    'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
  ),
)

export type WebhookV2Status = v.InferOutput<typeof WebhookV2StatusSchema>

export const WebhookV2Schema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the webhook')),
    event_type: v.pipe(WebhookV2EventSchema, v.description('The event this webhook triggers on')),
    team_id: v.pipe(
      v.string(),
      v.description(
        'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    context: v.pipe(
      v.string(),
      v.description(
        'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
      ),
    ),
    context_id: v.pipe(
      v.string(),
      v.description('The ID of the context this webhook is attached to'),
    ),
    plan_api_id: v.pipe(
      v.string(),
      v.description('The plan API ID of the team or organization where this webhook was created'),
    ),
    status: v.pipe(WebhookV2StatusSchema, v.description('The current status of the webhook')),
    client_id: v.pipe(
      v.nullable(v.string()),
      v.description('The client ID of the OAuth application that registered this webhook, if any'),
    ),
    passcode: v.pipe(
      v.string(),
      v.description(
        'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
      ),
    ),
    endpoint: v.pipe(
      v.string(),
      v.description('The endpoint that will be hit when the webhook is triggered'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
      ),
    ),
  }),
  v.description('A description of an HTTP webhook (from Figma back to your application)'),
)

export type WebhookV2 = v.InferOutput<typeof WebhookV2Schema>

export const WebhookV2RequestInfoSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the webhook')),
    endpoint: v.pipe(v.string(), v.description('The actual endpoint the request was sent to')),
    payload: v.pipe(
      v.object({}),
      v.description('The contents of the request that was sent to the endpoint'),
    ),
    sent_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC ISO 8601 timestamp of when the request was sent'),
    ),
  }),
  v.description('Information regarding the request sent to a webhook endpoint'),
)

export type WebhookV2RequestInfo = v.InferOutput<typeof WebhookV2RequestInfoSchema>

export const WebhookV2ResponseInfoSchema = v.pipe(
  v.nullable(
    v.object({
      status: v.pipe(v.string(), v.description('HTTP status code of the response')),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC ISO 8601 timestamp of when the response was received'),
      ),
    }),
  ),
  v.description('Information regarding the reply sent back from a webhook endpoint'),
)

export type WebhookV2ResponseInfo = v.InferOutput<typeof WebhookV2ResponseInfoSchema>

export const WebhookV2RequestSchema = v.pipe(
  v.object({
    webhook_id: v.pipe(
      v.string(),
      v.description('The ID of the webhook the requests were sent to'),
    ),
    request_info: WebhookV2RequestInfoSchema,
    response_info: WebhookV2ResponseInfoSchema,
    error_msg: v.pipe(
      v.nullable(v.string()),
      v.description('Error message for this request. NULL if no error occurred'),
    ),
  }),
  v.description('Information regarding the most recent interactions sent to a webhook endpoint'),
)

export type WebhookV2Request = v.InferOutput<typeof WebhookV2RequestSchema>

export const LibraryItemDataSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Unique identifier for the library item')),
    name: v.pipe(v.string(), v.description('Name of the library item')),
  }),
  v.description(
    'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
  ),
)

export type LibraryItemData = v.InferOutput<typeof LibraryItemDataSchema>

export const CommentFragmentSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        v.string(),
        v.description('Comment text that is set if a fragment is text based'),
      ),
      mention: v.pipe(
        v.string(),
        v.description('User id that is set if a fragment refers to a user mention'),
      ),
    }),
  ),
  v.description(
    'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
  ),
)

export type CommentFragment = v.InferOutput<typeof CommentFragmentSchema>

export const WebhookBasePayloadSchema = v.object({
  passcode: v.pipe(
    v.string(),
    v.description(
      'The passcode specified when the webhook was created, should match what was initially provided',
    ),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('UTC ISO 8601 timestamp of when the event was triggered.'),
  ),
  webhook_id: v.pipe(v.string(), v.description('The id of the webhook that caused the callback')),
})

export type WebhookBasePayload = v.InferOutput<typeof WebhookBasePayloadSchema>

export const WebhookPingPayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({ event_type: v.literal('PING') }),
])

export type WebhookPingPayload = v.InferOutput<typeof WebhookPingPayloadSchema>

export const WebhookFileUpdatePayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('FILE_UPDATE'),
    file_key: v.pipe(v.string(), v.description('The key of the file that was updated')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was updated')),
  }),
])

export type WebhookFileUpdatePayload = v.InferOutput<typeof WebhookFileUpdatePayloadSchema>

export const WebhookFileDeletePayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('FILE_DELETE'),
    file_key: v.pipe(v.string(), v.description('The key of the file that was deleted')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was deleted')),
    triggered_by: v.pipe(
      UserSchema,
      v.description('The user that deleted the file and triggered this event'),
    ),
  }),
])

export type WebhookFileDeletePayload = v.InferOutput<typeof WebhookFileDeletePayloadSchema>

export const WebhookFileVersionUpdatePayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('FILE_VERSION_UPDATE'),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC ISO 8601 timestamp of when the version was created'),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the version in the version history')),
    ),
    file_key: v.pipe(v.string(), v.description('The key of the file that was updated')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was updated')),
    triggered_by: v.pipe(
      UserSchema,
      v.description('The user that created the named version and triggered this event'),
    ),
    version_id: v.pipe(v.string(), v.description('ID of the published version')),
  }),
])

export type WebhookFileVersionUpdatePayload = v.InferOutput<
  typeof WebhookFileVersionUpdatePayloadSchema
>

export const WebhookLibraryPublishPayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('LIBRARY_PUBLISH'),
    created_components: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Components that were created by the library publish'),
    ),
    created_styles: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Styles that were created by the library publish'),
    ),
    created_variables: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Variables that were created by the library publish'),
    ),
    modified_components: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Components that were modified by the library publish'),
    ),
    modified_styles: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Styles that were modified by the library publish'),
    ),
    modified_variables: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Variables that were modified by the library publish'),
    ),
    deleted_components: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Components that were deleted by the library publish'),
    ),
    deleted_styles: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Styles that were deleted by the library publish'),
    ),
    deleted_variables: v.pipe(
      v.array(LibraryItemDataSchema),
      v.description('Variables that were deleted by the library publish'),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the library publish')),
    ),
    file_key: v.pipe(v.string(), v.description('The key of the file that was published')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was published')),
    library_item: v.pipe(
      LibraryItemDataSchema,
      v.description('The library item that was published'),
    ),
    triggered_by: v.pipe(
      UserSchema,
      v.description('The user that published the library and triggered this event'),
    ),
  }),
])

export type WebhookLibraryPublishPayload = v.InferOutput<typeof WebhookLibraryPublishPayloadSchema>

export const WebhookFileCommentPayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('FILE_COMMENT'),
    comment: v.pipe(
      v.array(CommentFragmentSchema),
      v.description('Contents of the comment itself'),
    ),
    comment_id: v.pipe(v.string(), v.description('Unique identifier for comment')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the comment was left'),
    ),
    file_key: v.pipe(v.string(), v.description('The key of the file that was commented on')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was commented on')),
    mentions: v.optional(
      v.pipe(v.array(UserSchema), v.description('Users that were mentioned in the comment')),
    ),
    triggered_by: v.pipe(
      UserSchema,
      v.description('The user that made the comment and triggered this event'),
    ),
  }),
])

export type WebhookFileCommentPayload = v.InferOutput<typeof WebhookFileCommentPayloadSchema>

export const DevResourceSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the dev resource')),
    name: v.pipe(v.string(), v.description('The name of the dev resource.')),
    url: v.pipe(v.string(), v.description('The URL of the dev resource.')),
    file_key: v.pipe(v.string(), v.description('The file key where the dev resource belongs.')),
    node_id: v.pipe(v.string(), v.description('The target node to attach the dev resource to.')),
  }),
  v.description('A dev resource in a file'),
)

export type DevResource = v.InferOutput<typeof DevResourceSchema>

export const WebhookDevModeStatusUpdatePayloadSchema = v.intersect([
  WebhookBasePayloadSchema,
  v.object({
    event_type: v.literal('DEV_MODE_STATUS_UPDATE'),
    file_key: v.pipe(v.string(), v.description('The key of the file that was updated')),
    file_name: v.pipe(v.string(), v.description('The name of the file that was updated')),
    node_id: v.pipe(
      v.string(),
      v.description('The id of the node where the Dev Mode status changed. For example, "43:2"'),
    ),
    related_links: v.pipe(
      v.array(DevResourceSchema),
      v.description('An array of related links that have been applied to the layer in the file'),
    ),
    status: v.pipe(
      v.string(),
      v.description('The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"'),
    ),
    triggered_by: v.pipe(
      UserSchema,
      v.description('The user that made the status change and triggered the event'),
    ),
  }),
])

export type WebhookDevModeStatusUpdatePayload = v.InferOutput<
  typeof WebhookDevModeStatusUpdatePayloadSchema
>

export const ActivityLogUserEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('user'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique stable id of the user.')),
    name: v.pipe(v.string(), v.description('Name of the user.')),
    email: v.pipe(v.string(), v.description("Email associated with the user's account.")),
  }),
  v.description('A Figma user'),
)

export type ActivityLogUserEntity = v.InferOutput<typeof ActivityLogUserEntitySchema>

export const LinkAccessSchema = v.pipe(
  v.picklist(['view', 'edit', 'org_view', 'org_edit', 'inherit']),
  v.description('Access policy for users who have the link to the resource.'),
)

export type LinkAccess = v.InferOutput<typeof LinkAccessSchema>

export const ActivityLogFileEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('file'), v.description('The type of entity.')),
    key: v.pipe(v.string(), v.description('Unique identifier of the file.')),
    name: v.pipe(v.string(), v.description('Name of the file.')),
    editor_type: v.pipe(
      v.picklist(['figma', 'figjam']),
      v.description('Indicates if the object is a file on Figma Design or FigJam.'),
    ),
    link_access: v.pipe(
      LinkAccessSchema,
      v.description('Access policy for users who have the link to the file.'),
    ),
    proto_link_access: v.pipe(
      v.picklist(['view', 'org_view', 'inherit']),
      v.description("Access policy for users who have the link to the file's prototype."),
    ),
  }),
  v.description('A Figma Design or FigJam file'),
)

export type ActivityLogFileEntity = v.InferOutput<typeof ActivityLogFileEntitySchema>

export const ActivityLogFileRepoEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('file_repo'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the file branch.')),
    name: v.pipe(v.string(), v.description('Name of the file.')),
    main_file_key: v.pipe(v.string(), v.description('Key of the main file.')),
  }),
  v.description('A file branch that diverges from and can be merged back into the main file'),
)

export type ActivityLogFileRepoEntity = v.InferOutput<typeof ActivityLogFileRepoEntitySchema>

export const ActivityLogProjectEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('project'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the project.')),
    name: v.pipe(v.string(), v.description('Name of the project.')),
  }),
  v.description('A project that a collection of Figma files are grouped under'),
)

export type ActivityLogProjectEntity = v.InferOutput<typeof ActivityLogProjectEntitySchema>

export const ActivityLogTeamEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('team'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the team.')),
    name: v.pipe(v.string(), v.description('Name of the team.')),
  }),
  v.description('A Figma team that contains multiple users and projects'),
)

export type ActivityLogTeamEntity = v.InferOutput<typeof ActivityLogTeamEntitySchema>

export const ActivityLogWorkspaceEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('workspace'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the workspace.')),
    name: v.pipe(v.string(), v.description('Name of the workspace.')),
  }),
  v.description(
    'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
  ),
)

export type ActivityLogWorkspaceEntity = v.InferOutput<typeof ActivityLogWorkspaceEntitySchema>

export const ActivityLogOrgEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('org'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the organization.')),
    name: v.pipe(v.string(), v.description('Name of the organization.')),
  }),
  v.description('A Figma organization'),
)

export type ActivityLogOrgEntity = v.InferOutput<typeof ActivityLogOrgEntitySchema>

export const ActivityLogPluginEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('plugin'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the plugin.')),
    name: v.pipe(v.string(), v.description('Name of the plugin.')),
    editor_type: v.pipe(
      v.picklist(['figma', 'figjam']),
      v.description('Indicates if the object is a plugin is available on Figma Design or FigJam.'),
    ),
  }),
  v.description('A Figma plugin'),
)

export type ActivityLogPluginEntity = v.InferOutput<typeof ActivityLogPluginEntitySchema>

export const ActivityLogWidgetEntitySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('widget'), v.description('The type of entity.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the widget.')),
    name: v.pipe(v.string(), v.description('Name of the widget.')),
    editor_type: v.pipe(
      v.picklist(['figma', 'figjam']),
      v.description('Indicates if the object is a widget available on Figma Design or FigJam.'),
    ),
  }),
  v.description('A Figma widget'),
)

export type ActivityLogWidgetEntity = v.InferOutput<typeof ActivityLogWidgetEntitySchema>

export const ActivityLogSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the event.')),
    timestamp: v.pipe(
      v.number(),
      v.description('The timestamp of the event in seconds since the Unix epoch.'),
    ),
    actor: v.pipe(
      v.nullable(
        v.object({
          type: v.optional(v.pipe(v.literal('user'), v.description('The type of the user.'))),
          id: v.optional(v.pipe(v.string(), v.description('The ID of the user.'))),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
            ),
          ),
          email: v.optional(v.pipe(v.string(), v.description('The email of the user.'))),
        }),
      ),
      v.description('The user who performed the action.'),
    ),
    action: v.pipe(
      v.object({
        type: v.pipe(v.string(), v.description('The type of the action.')),
        details: v.pipe(
          v.nullable(v.looseObject({})),
          v.description(
            'Metadata of the action. Each action type supports its own metadata attributes.',
          ),
        ),
      }),
      v.description('The task or activity the actor performed.'),
    ),
    entity: v.pipe(
      v.union([
        v.intersect([ActivityLogUserEntitySchema, v.object({ type: v.literal('user') })]),
        v.intersect([ActivityLogFileEntitySchema, v.object({ type: v.literal('file') })]),
        v.intersect([ActivityLogFileRepoEntitySchema, v.object({ type: v.literal('file_repo') })]),
        v.intersect([ActivityLogProjectEntitySchema, v.object({ type: v.literal('project') })]),
        v.intersect([ActivityLogTeamEntitySchema, v.object({ type: v.literal('team') })]),
        v.intersect([ActivityLogWorkspaceEntitySchema, v.object({ type: v.literal('workspace') })]),
        v.intersect([ActivityLogOrgEntitySchema, v.object({ type: v.literal('org') })]),
        v.intersect([ActivityLogPluginEntitySchema, v.object({ type: v.literal('plugin') })]),
        v.intersect([ActivityLogWidgetEntitySchema, v.object({ type: v.literal('widget') })]),
      ]),
      v.description(
        'The resource the actor took the action on. It can be a user, file, project or other resource types.',
      ),
    ),
    context: v.pipe(
      v.object({
        client_name: v.pipe(
          v.nullable(v.string()),
          v.description('The third-party application that triggered the event, if applicable.'),
        ),
        ip_address: v.pipe(
          v.string(),
          v.description('The IP address from of the client that sent the event request.'),
        ),
        is_figma_support_team_action: v.pipe(
          v.boolean(),
          v.description(
            "If Figma's Support team triggered the event. This is either true or false.",
          ),
        ),
        org_id: v.pipe(
          v.string(),
          v.description('The id of the organization where the event took place.'),
        ),
        team_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the team where the event took place -- if this took place in a specific team.',
          ),
        ),
      }),
      v.description('Contextual information about the event.'),
    ),
  }),
  v.description('An event returned by the Activity Logs API.'),
)

export type ActivityLog = v.InferOutput<typeof ActivityLogSchema>

export const DeveloperLogActionSchema = v.pipe(
  v.object({
    event_name: v.pipe(
      v.string(),
      v.description('The route path (for REST API requests) or tool name (for MCP server calls).'),
    ),
    event_source: v.pipe(
      v.picklist(['rest_api', 'mcp_server']),
      v.description('The source of the event.'),
    ),
  }),
  v.description('The API endpoint or tool that was called.'),
)

export type DeveloperLogAction = v.InferOutput<typeof DeveloperLogActionSchema>

export const DeveloperLogActorSchema = v.pipe(
  v.object({
    user_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        ),
      ),
    ),
    user_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        ),
      ),
    ),
    user_email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
        ),
      ),
    ),
    token_name: v.pipe(
      v.string(),
      v.description('The name of the token, or the OAuth app name for OAuth tokens.'),
    ),
    token_type: v.pipe(
      v.picklist(['developer_token', 'plan_access_token', 'oauth_token']),
      v.description('The type of token used for authentication.'),
    ),
  }),
  v.description('The token used and associated user for the request.'),
)

export type DeveloperLogActor = v.InferOutput<typeof DeveloperLogActorSchema>

export const DeveloperLogResourceSchema = v.pipe(
  v.object({
    id_or_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.nullable(v.picklist(['file', 'team', 'project'])),
        v.description(
          'The type of resource; null for requests without an associated resource (e.g. activity logs).',
        ),
      ),
    ),
    org_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the organization associated with the request (e.g. that owns the resource).',
      ),
    ),
  }),
  v.description('The resource accessed by the request.'),
)

export type DeveloperLogResource = v.InferOutput<typeof DeveloperLogResourceSchema>

export const DeveloperLogContextSchema = v.pipe(
  v.object({
    ip_address: v.pipe(
      v.string(),
      v.description('The IP address of the client that made the request.'),
    ),
    city: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The city of the client, if available.')),
    ),
    country_region: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The region of the client, if available.')),
    ),
    country: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The country of the client, if available.')),
    ),
  }),
  v.description('Context about the request.'),
)

export type DeveloperLogContext = v.InferOutput<typeof DeveloperLogContextSchema>

export const DeveloperLogSchema = v.pipe(
  v.object({
    uuid: v.pipe(v.string(), v.description('The unique identifier of the log entry.')),
    timestamp: v.pipe(
      v.string(),
      v.description('The ISO 8601 timestamp of when the request was made.'),
    ),
    action: DeveloperLogActionSchema,
    actor: DeveloperLogActorSchema,
    resource: DeveloperLogResourceSchema,
    context: DeveloperLogContextSchema,
  }),
  v.description(
    'A log entry from the Developer Log, representing a REST API or MCP server request.',
  ),
)

export type DeveloperLog = v.InferOutput<typeof DeveloperLogSchema>

export const AiUsageDailyRowSchema = v.pipe(
  v.object({
    plan_id: v.pipe(v.string(), v.description('The id of the plan the usage belongs to.')),
    user_id: v.pipe(
      v.string(),
      v.description('The id of the Figma user that consumed the credits.'),
    ),
    user_email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
        ),
      ),
    ),
    day: v.pipe(
      v.string(),
      v.description('The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.'),
    ),
    editor_type: v.pipe(
      v.picklist(['design', 'figjam', 'slides', 'sites', 'buzz', 'make', 'not_applicable']),
      v.description(
        'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
      ),
    ),
    seat_credits_sum: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
      ),
    ),
    plan_credits_sum: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
      ),
    ),
    workspace_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        ),
      ),
    ),
    workspace_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
        ),
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
        ),
      ),
    ),
    team_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
        ),
      ),
    ),
    license_group_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        ),
      ),
    ),
    license_group_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
        ),
      ),
    ),
    metering_period_start: v.pipe(
      v.string(),
      v.description(
        'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
      ),
    ),
    metering_period_end: v.pipe(
      v.string(),
      v.description(
        'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
      ),
    ),
  }),
  v.description('A single per-user, per-day AI credit usage aggregate for the plan.'),
)

export type AiUsageDailyRow = v.InferOutput<typeof AiUsageDailyRowSchema>

export const PaymentStatusSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['UNPAID', 'PAID', 'TRIAL']),
        v.description(
          'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
        ),
      ),
    }),
  ),
  v.description("An object describing the user's payment status."),
)

export type PaymentStatus = v.InferOutput<typeof PaymentStatusSchema>

export const PaymentInformationSchema = v.pipe(
  v.object({
    user_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
      ),
    ),
    resource_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
      ),
    ),
    resource_type: v.pipe(
      v.picklist(['PLUGIN', 'WIDGET', 'COMMUNITY_FILE']),
      v.description('The type of the resource.'),
    ),
    payment_status: PaymentStatusSchema,
    date_of_purchase: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
        ),
      ),
    ),
  }),
  v.description(
    "An object describing a user's payment information for a plugin, widget, or Community file.",
  ),
)

export type PaymentInformation = v.InferOutput<typeof PaymentInformationSchema>

export const VariableScopeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
  ),
)

export type VariableScope = v.InferOutput<typeof VariableScopeSchema>

export const VariableCodeSyntaxSchema = v.pipe(
  v.partial(v.object({ WEB: v.string(), ANDROID: v.string(), iOS: v.string() })),
  v.description(
    'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
  ),
)

export type VariableCodeSyntax = v.InferOutput<typeof VariableCodeSyntaxSchema>

export const VariableComposedColorSchema = v.pipe(
  v.union([
    v.object({ color: v.union([RGBSchema, RGBASchema]), opacity: VariableAliasSchema }),
    v.object({ color: VariableAliasSchema, opacity: v.union([v.number(), VariableAliasSchema]) }),
  ]),
  v.description('A color with an independently authored opacity.'),
)

export type VariableComposedColor = v.InferOutput<typeof VariableComposedColorSchema>

export const VariableValueSchema = v.pipe(
  v.union([
    v.boolean(),
    v.number(),
    v.string(),
    RGBSchema,
    RGBASchema,
    VariableAliasSchema,
    VariableComposedColorSchema,
    v.null(),
  ]),
  v.description(
    "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  ),
)

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const LocalVariableCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of this variable collection.')),
    name: v.pipe(v.string(), v.description('The name of this variable collection.')),
    key: v.pipe(v.string(), v.description('The key of this variable collection.')),
    modes: v.pipe(
      v.array(
        v.object({
          modeId: v.pipe(v.string(), v.description('The unique identifier of this mode.')),
          parentModeId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
              ),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of this mode.')),
        }),
      ),
      v.description('The modes of this variable collection.'),
    ),
    defaultModeId: v.pipe(v.string(), v.description('The id of the default mode.')),
    remote: v.pipe(v.boolean(), v.description('Whether this variable collection is remote.')),
    isExtension: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this variable collection is an extension of another variable collection.',
        ),
      ),
    ),
    parentVariableCollectionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
        ),
      ),
    ),
    rootVariableCollectionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
        ),
      ),
    ),
    variableOverrides: v.optional(
      v.pipe(
        v.record(v.string(), v.record(v.string(), VariableValueSchema)),
        v.description(
          'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
        ),
      ),
    ),
    hiddenFromPublishing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this variable collection is hidden when publishing the current file as a library.',
      ),
    ),
    variableIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
      ),
    ),
  }),
  v.description('A grouping of related Variable objects each with the same modes.'),
)

export type LocalVariableCollection = v.InferOutput<typeof LocalVariableCollectionSchema>

export const LocalVariableSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of this variable.')),
    name: v.pipe(v.string(), v.description('The name of this variable.')),
    key: v.pipe(v.string(), v.description('The key of this variable.')),
    variableCollectionId: v.pipe(
      v.string(),
      v.description('The id of the variable collection that contains this variable.'),
    ),
    resolvedType: v.pipe(
      VariableResolvedDataTypeSchema,
      v.description('The resolved type of the variable.'),
    ),
    valuesByMode: v.pipe(
      v.record(
        v.string(),
        v.union([
          v.boolean(),
          v.number(),
          v.string(),
          RGBASchema,
          VariableAliasSchema,
          VariableComposedColorSchema,
        ]),
      ),
      v.description('The values for each mode of this variable.'),
    ),
    remote: v.pipe(v.boolean(), v.description('Whether this variable is remote.')),
    description: v.pipe(v.string(), v.description('The description of this variable.')),
    hiddenFromPublishing: v.pipe(
      v.boolean(),
      v.description(
        'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
      ),
    ),
    scopes: v.pipe(
      v.array(VariableScopeSchema),
      v.description(
        'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
      ),
    ),
    codeSyntax: VariableCodeSyntaxSchema,
    deletedButReferenced: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
      ),
    ),
  }),
  v.description(
    'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  ),
)

export type LocalVariable = v.InferOutput<typeof LocalVariableSchema>

export const PublishedVariableCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of this variable collection.')),
    subscribed_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of this variable collection.')),
    key: v.pipe(v.string(), v.description('The key of this variable collection.')),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
      ),
    ),
  }),
  v.description('A grouping of related Variable objects each with the same modes.'),
)

export type PublishedVariableCollection = v.InferOutput<typeof PublishedVariableCollectionSchema>

export const PublishedVariableSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of this variable.')),
    subscribed_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of this variable.')),
    key: v.pipe(v.string(), v.description('The key of this variable.')),
    variableCollectionId: v.pipe(
      v.string(),
      v.description('The id of the variable collection that contains this variable.'),
    ),
    resolvedDataType: v.pipe(
      VariableResolvedDataTypeSchema,
      v.description('The resolved type of the variable.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the variable was last updated.'),
    ),
  }),
  v.description(
    'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  ),
)

export type PublishedVariable = v.InferOutput<typeof PublishedVariableSchema>

export const VariableCollectionCreateSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('CREATE'),
      v.description('The action to perform for the variable collection.'),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('A temporary id for this variable collection.')),
    ),
    name: v.pipe(v.string(), v.description('The name of this variable collection.')),
    initialModeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
        ),
      ),
    ),
    hiddenFromPublishing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this variable collection is hidden when publishing the current file as a library.',
      ),
    ),
    parentVariableCollectionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id of the parent variable collection that this variable collection is extending from.',
        ),
      ),
    ),
    initialModeIdToParentModeIdMapping: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
        ),
      ),
    ),
  }),
  v.description('An object that contains details about creating a `VariableCollection`.'),
)

export type VariableCollectionCreate = v.InferOutput<typeof VariableCollectionCreateSchema>

export const VariableCollectionUpdateSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('UPDATE'),
      v.description('The action to perform for the variable collection.'),
    ),
    id: v.pipe(v.string(), v.description('The id of the variable collection to update.')),
    name: v.optional(v.pipe(v.string(), v.description('The name of this variable collection.'))),
    hiddenFromPublishing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this variable collection is hidden when publishing the current file as a library.',
      ),
    ),
  }),
  v.description('An object that contains details about updating a `VariableCollection`.'),
)

export type VariableCollectionUpdate = v.InferOutput<typeof VariableCollectionUpdateSchema>

export const VariableCollectionDeleteSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('DELETE'),
      v.description('The action to perform for the variable collection.'),
    ),
    id: v.pipe(v.string(), v.description('The id of the variable collection to delete.')),
  }),
  v.description('An object that contains details about deleting a `VariableCollection`.'),
)

export type VariableCollectionDelete = v.InferOutput<typeof VariableCollectionDeleteSchema>

export const VariableCollectionChangeSchema = v.union([
  v.intersect([VariableCollectionCreateSchema, v.object({ action: v.literal('CREATE') })]),
  v.intersect([VariableCollectionUpdateSchema, v.object({ action: v.literal('UPDATE') })]),
  v.intersect([VariableCollectionDeleteSchema, v.object({ action: v.literal('DELETE') })]),
])

export type VariableCollectionChange = v.InferOutput<typeof VariableCollectionChangeSchema>

export const VariableModeCreateSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('CREATE'),
      v.description('The action to perform for the variable mode.'),
    ),
    id: v.optional(v.pipe(v.string(), v.description('A temporary id for this variable mode.'))),
    name: v.pipe(v.string(), v.description('The name of this variable mode.')),
    variableCollectionId: v.pipe(
      v.string(),
      v.description(
        'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
      ),
    ),
  }),
  v.description('An object that contains details about creating a `VariableMode`.'),
)

export type VariableModeCreate = v.InferOutput<typeof VariableModeCreateSchema>

export const VariableModeUpdateSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('UPDATE'),
      v.description('The action to perform for the variable mode.'),
    ),
    id: v.pipe(v.string(), v.description('The id of the variable mode to update.')),
    name: v.optional(v.pipe(v.string(), v.description('The name of this variable mode.'))),
    variableCollectionId: v.pipe(
      v.string(),
      v.description(
        'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
      ),
    ),
  }),
  v.description('An object that contains details about updating a `VariableMode`.'),
)

export type VariableModeUpdate = v.InferOutput<typeof VariableModeUpdateSchema>

export const VariableModeDeleteSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('DELETE'),
      v.description('The action to perform for the variable mode.'),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
      ),
    ),
  }),
  v.description('An object that contains details about deleting a `VariableMode`.'),
)

export type VariableModeDelete = v.InferOutput<typeof VariableModeDeleteSchema>

export const VariableModeChangeSchema = v.union([
  v.intersect([VariableModeCreateSchema, v.object({ action: v.literal('CREATE') })]),
  v.intersect([VariableModeUpdateSchema, v.object({ action: v.literal('UPDATE') })]),
  v.intersect([VariableModeDeleteSchema, v.object({ action: v.literal('DELETE') })]),
])

export type VariableModeChange = v.InferOutput<typeof VariableModeChangeSchema>

export const VariableCreateSchema = v.pipe(
  v.object({
    action: v.pipe(v.literal('CREATE'), v.description('The action to perform for the variable.')),
    id: v.optional(v.pipe(v.string(), v.description('A temporary id for this variable.'))),
    name: v.pipe(v.string(), v.description('The name of this variable.')),
    variableCollectionId: v.pipe(
      v.string(),
      v.description(
        'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
      ),
    ),
    resolvedType: v.pipe(
      VariableResolvedDataTypeSchema,
      v.description('The resolved type of the variable.'),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of this variable.'))),
    hiddenFromPublishing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this variable is hidden when publishing the current file as a library.',
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(VariableScopeSchema),
        v.description(
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
        ),
      ),
    ),
    codeSyntax: v.optional(VariableCodeSyntaxSchema),
  }),
  v.description('An object that contains details about creating a `Variable`.'),
)

export type VariableCreate = v.InferOutput<typeof VariableCreateSchema>

export const VariableUpdateSchema = v.pipe(
  v.object({
    action: v.pipe(v.literal('UPDATE'), v.description('The action to perform for the variable.')),
    id: v.pipe(v.string(), v.description('The id of the variable to update.')),
    name: v.optional(v.pipe(v.string(), v.description('The name of this variable.'))),
    description: v.optional(v.pipe(v.string(), v.description('The description of this variable.'))),
    hiddenFromPublishing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this variable is hidden when publishing the current file as a library.',
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(VariableScopeSchema),
        v.description(
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
        ),
      ),
    ),
    codeSyntax: v.optional(VariableCodeSyntaxSchema),
  }),
  v.description('An object that contains details about updating a `Variable`.'),
)

export type VariableUpdate = v.InferOutput<typeof VariableUpdateSchema>

export const VariableDeleteSchema = v.pipe(
  v.object({
    action: v.pipe(v.literal('DELETE'), v.description('The action to perform for the variable.')),
    id: v.pipe(v.string(), v.description('The id of the variable to delete.')),
  }),
  v.description('An object that contains details about deleting a `Variable`.'),
)

export type VariableDelete = v.InferOutput<typeof VariableDeleteSchema>

export const VariableChangeSchema = v.union([
  v.intersect([VariableCreateSchema, v.object({ action: v.literal('CREATE') })]),
  v.intersect([VariableUpdateSchema, v.object({ action: v.literal('UPDATE') })]),
  v.intersect([VariableDeleteSchema, v.object({ action: v.literal('DELETE') })]),
])

export type VariableChange = v.InferOutput<typeof VariableChangeSchema>

export const VariableModeValueSchema = v.pipe(
  v.object({
    variableId: v.pipe(
      v.string(),
      v.description('The target variable. You can use the temporary id of a variable.'),
    ),
    modeId: v.pipe(
      v.string(),
      v.description(
        'Must correspond to a mode in the variable collection that contains the target variable.',
      ),
    ),
    value: VariableValueSchema,
  }),
  v.description(
    'An object that represents a value for a given mode of a variable. All properties are required.',
  ),
)

export type VariableModeValue = v.InferOutput<typeof VariableModeValueSchema>

export const LibraryAnalyticsComponentActionsByAssetSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    component_key: v.pipe(v.string(), v.description('Unique, stable id of the component.')),
    component_name: v.pipe(v.string(), v.description('Name of the component.')),
    component_set_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique, stable id of the component set that this component belongs to.'),
      ),
    ),
    component_set_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the component set that this component belongs to.'),
      ),
    ),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics component actions data broken down by asset.'),
)

export type LibraryAnalyticsComponentActionsByAsset = v.InferOutput<
  typeof LibraryAnalyticsComponentActionsByAssetSchema
>

export const LibraryAnalyticsComponentActionsByTeamSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    team_name: v.pipe(v.string(), v.description('The name of the team using the library.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the team belongs to.')),
    ),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics action data broken down by team.'),
)

export type LibraryAnalyticsComponentActionsByTeam = v.InferOutput<
  typeof LibraryAnalyticsComponentActionsByTeamSchema
>

export const LibraryAnalyticsComponentUsagesByAssetSchema = v.pipe(
  v.object({
    component_key: v.pipe(v.string(), v.description('Unique, stable id of the component.')),
    component_name: v.pipe(v.string(), v.description('Name of the component.')),
    component_set_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique, stable id of the component set that this component belongs to.'),
      ),
    ),
    component_set_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the component set that this component belongs to.'),
      ),
    ),
    usages: v.pipe(
      v.number(),
      v.description('The number of instances of the component within the organization.'),
    ),
    teams_using: v.pipe(
      v.number(),
      v.description('The number of teams using the component within the organization.'),
    ),
    files_using: v.pipe(
      v.number(),
      v.description('The number of files using the component within the organization.'),
    ),
  }),
  v.description('Library analytics component usage data broken down by component.'),
)

export type LibraryAnalyticsComponentUsagesByAsset = v.InferOutput<
  typeof LibraryAnalyticsComponentUsagesByAssetSchema
>

export const LibraryAnalyticsComponentUsagesByFileSchema = v.pipe(
  v.object({
    file_name: v.pipe(v.string(), v.description('The name of the file using the library.')),
    team_name: v.pipe(v.string(), v.description('The name of the team the file belongs to.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the file belongs to.')),
    ),
    usages: v.pipe(
      v.number(),
      v.description('The number of component instances from the library used within the file.'),
    ),
  }),
  v.description('Library analytics component usage data broken down by file.'),
)

export type LibraryAnalyticsComponentUsagesByFile = v.InferOutput<
  typeof LibraryAnalyticsComponentUsagesByFileSchema
>

export const LibraryAnalyticsStyleActionsByAssetSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    style_key: v.pipe(v.string(), v.description('Unique, stable id of the style.')),
    style_name: v.pipe(v.string(), v.description('The name of the style.')),
    style_type: v.pipe(v.string(), v.description('The type of the style.')),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics style actions data broken down by asset.'),
)

export type LibraryAnalyticsStyleActionsByAsset = v.InferOutput<
  typeof LibraryAnalyticsStyleActionsByAssetSchema
>

export const LibraryAnalyticsStyleActionsByTeamSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    team_name: v.pipe(v.string(), v.description('The name of the team using the library.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the team belongs to.')),
    ),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics style action data broken down by team.'),
)

export type LibraryAnalyticsStyleActionsByTeam = v.InferOutput<
  typeof LibraryAnalyticsStyleActionsByTeamSchema
>

export const LibraryAnalyticsStyleUsagesByAssetSchema = v.pipe(
  v.object({
    style_key: v.pipe(v.string(), v.description('Unique, stable id of the style.')),
    style_name: v.pipe(v.string(), v.description('The name of the style.')),
    style_type: v.pipe(v.string(), v.description('The type of the style.')),
    usages: v.pipe(
      v.number(),
      v.description('The number of usages of the style within the organization.'),
    ),
    teams_using: v.pipe(
      v.number(),
      v.description('The number of teams using the style within the organization.'),
    ),
    files_using: v.pipe(
      v.number(),
      v.description('The number of files using the style within the organization.'),
    ),
  }),
  v.description('Library analytics style usage data broken down by component.'),
)

export type LibraryAnalyticsStyleUsagesByAsset = v.InferOutput<
  typeof LibraryAnalyticsStyleUsagesByAssetSchema
>

export const LibraryAnalyticsStyleUsagesByFileSchema = v.pipe(
  v.object({
    file_name: v.pipe(v.string(), v.description('The name of the file using the library.')),
    team_name: v.pipe(v.string(), v.description('The name of the team the file belongs to.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the file belongs to.')),
    ),
    usages: v.pipe(
      v.number(),
      v.description('The number of times styles from this library are used within the file.'),
    ),
  }),
  v.description('Library analytics style usage data broken down by file.'),
)

export type LibraryAnalyticsStyleUsagesByFile = v.InferOutput<
  typeof LibraryAnalyticsStyleUsagesByFileSchema
>

export const LibraryAnalyticsVariableActionsByAssetSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    variable_key: v.pipe(v.string(), v.description('Unique, stable id of the variable.')),
    variable_name: v.pipe(v.string(), v.description('The name of the variable.')),
    variable_type: v.pipe(v.string(), v.description('The type of the variable.')),
    collection_key: v.pipe(
      v.string(),
      v.description('Unique, stable id of the collection the variable belongs to.'),
    ),
    collection_name: v.pipe(
      v.string(),
      v.description('The name of the collection the variable belongs to.'),
    ),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics variable actions data broken down by asset.'),
)

export type LibraryAnalyticsVariableActionsByAsset = v.InferOutput<
  typeof LibraryAnalyticsVariableActionsByAssetSchema
>

export const LibraryAnalyticsVariableActionsByTeamSchema = v.pipe(
  v.object({
    week: v.pipe(v.string(), v.description('The date in ISO 8601 format. e.g. 2023-12-13')),
    team_name: v.pipe(v.string(), v.description('The name of the team using the library.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the team belongs to.')),
    ),
    detachments: v.pipe(v.number(), v.description('The number of detach events for this period.')),
    insertions: v.pipe(
      v.number(),
      v.description('The number of insertion events for this period.'),
    ),
  }),
  v.description('Library analytics variable action data broken down by team.'),
)

export type LibraryAnalyticsVariableActionsByTeam = v.InferOutput<
  typeof LibraryAnalyticsVariableActionsByTeamSchema
>

export const LibraryAnalyticsVariableUsagesByAssetSchema = v.pipe(
  v.object({
    variable_key: v.pipe(v.string(), v.description('Unique, stable id of the variable.')),
    variable_name: v.pipe(v.string(), v.description('The name of the variable.')),
    variable_type: v.pipe(v.string(), v.description('The type of the variable.')),
    collection_key: v.pipe(
      v.string(),
      v.description('Unique, stable id of the collection the variable belongs to.'),
    ),
    collection_name: v.pipe(
      v.string(),
      v.description('The name of the collection the variable belongs to.'),
    ),
    usages: v.pipe(
      v.number(),
      v.description('The number of usages of the variable within the organization.'),
    ),
    teams_using: v.pipe(
      v.number(),
      v.description('The number of teams using the variable within the organization.'),
    ),
    files_using: v.pipe(
      v.number(),
      v.description('The number of files using the variable within the organization.'),
    ),
  }),
  v.description('Library analytics variable usage data broken down by component.'),
)

export type LibraryAnalyticsVariableUsagesByAsset = v.InferOutput<
  typeof LibraryAnalyticsVariableUsagesByAssetSchema
>

export const LibraryAnalyticsVariableUsagesByFileSchema = v.pipe(
  v.object({
    file_name: v.pipe(v.string(), v.description('The name of the file using the library.')),
    team_name: v.pipe(v.string(), v.description('The name of the team the file belongs to.')),
    workspace_name: v.optional(
      v.pipe(v.string(), v.description('The name of the workspace that the file belongs to.')),
    ),
    usages: v.pipe(
      v.number(),
      v.description('The number of times variables from this library are used within the file.'),
    ),
  }),
  v.description('Library analytics variable usage data broken down by file.'),
)

export type LibraryAnalyticsVariableUsagesByFile = v.InferOutput<
  typeof LibraryAnalyticsVariableUsagesByFileSchema
>

export const ResponsePaginationSchema = v.pipe(
  v.partial(
    v.object({
      prev_page: v.pipe(
        v.string(),
        v.description('A URL that calls the previous page of the response.'),
      ),
      next_page: v.pipe(
        v.string(),
        v.description('A URL that calls the next page of the response.'),
      ),
    }),
  ),
  v.description(
    'If pagination is needed due to the length of the response, identifies the next and previous pages.',
  ),
)

export type ResponsePagination = v.InferOutput<typeof ResponsePaginationSchema>

export const ResponseCursorSchema = v.pipe(
  v.partial(v.object({ before: v.number(), after: v.number() })),
  v.description('Pagination cursor'),
)

export type ResponseCursor = v.InferOutput<typeof ResponseCursorSchema>

export const ErrorResponsePayloadWithErrMessageSchema = v.pipe(
  v.object({
    status: v.pipe(v.number(), v.description('Status code')),
    err: v.pipe(v.string(), v.description('A string describing the error')),
  }),
  v.description('A response indicating an error occurred.'),
)

export type ErrorResponsePayloadWithErrMessage = v.InferOutput<
  typeof ErrorResponsePayloadWithErrMessageSchema
>

export const ErrorResponsePayloadWithErrorBooleanSchema = v.pipe(
  v.object({
    error: v.pipe(
      v.literal(true),
      v.description('For erroneous requests, this value is always `true`.'),
    ),
    status: v.pipe(v.number(), v.description('Status code')),
    message: v.pipe(v.string(), v.description('A string describing the error')),
  }),
  v.description('A response indicating an error occurred.'),
)

export type ErrorResponsePayloadWithErrorBoolean = v.InferOutput<
  typeof ErrorResponsePayloadWithErrorBooleanSchema
>

export const RoleSchema = v.pipe(
  v.picklist(['owner', 'editor', 'viewer']),
  v.description('The role of the user making the API request in relation to the resource.'),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const CreateTeamRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('The name of the team.')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A description of the team.')),
    ),
    sharing_audience_control: v.pipe(
      v.picklist(['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
      v.description(
        'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
      ),
    ),
    org_discoverability: v.optional(
      v.pipe(
        v.nullable(v.picklist(['hidden', 'discoverable'])),
        v.description(
          'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
        ),
      ),
    ),
    workspace_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The workspace in which to create the team. Required for workspace audiences.',
        ),
      ),
    ),
  }),
  v.description('Properties for the team to create.'),
)

export type CreateTeamRequest = v.InferOutput<typeof CreateTeamRequestSchema>

export const InviteTeamMembersRequestSchema = v.pipe(
  v.strictObject({
    emails: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.email())), v.minLength(1), v.maxLength(99)),
      v.description('The email addresses to invite.'),
    ),
    role: v.pipe(
      v.picklist(['viewer', 'editor', 'admin']),
      v.description('The role to grant each invited member. Existing roles are never downgraded.'),
    ),
  }),
  v.description('Members to invite to a team and the role to assign them.'),
)

export type InviteTeamMembersRequest = v.InferOutput<typeof InviteTeamMembersRequestSchema>

export const TeamSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the team.')),
    name: v.pipe(v.string(), v.description('The name of the team.')),
    description: v.pipe(v.nullable(v.string()), v.description('A description of the team.')),
    sharing_audience_control: v.pipe(
      v.picklist(['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
      v.description('The audience that can discover and join the team.'),
    ),
    org_discoverability: v.pipe(
      v.nullable(v.picklist(['hidden', 'discoverable'])),
      v.description('Whether organization members can discover an invite-only team.'),
    ),
    workspace_id: v.pipe(
      v.nullable(v.string()),
      v.description('The workspace containing the team.'),
    ),
    owner_user_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the user who owns the team.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time at which the team was created.'),
    ),
  }),
  v.description('A Figma team.'),
)

export type Team = v.InferOutput<typeof TeamSchema>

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
      schema: v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the file as it appears in the editor.'),
        ),
        role: v.pipe(
          RoleSchema,
          v.description('The role of the user making the API request in relation to the file.'),
        ),
        lastModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the file was last modified.'),
        ),
        editorType: v.pipe(
          v.picklist(['figma', 'figjam']),
          v.description('The type of editor associated with this file.'),
        ),
        thumbnailUrl: v.optional(
          v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        ),
        document: DocumentNodeSchema,
        components: v.pipe(
          v.record(v.string(), ComponentSchema),
          v.description('A mapping from component IDs to component metadata.'),
        ),
        componentSets: v.pipe(
          v.record(v.string(), ComponentSetSchema),
          v.description('A mapping from component set IDs to component set metadata.'),
        ),
        schemaVersion: v.pipe(
          v.optional(v.number(), 0),
          v.description('The version of the file schema that this file uses.'),
        ),
        styles: v.pipe(
          v.record(v.string(), StyleSchema),
          v.description('A mapping from style IDs to style metadata.'),
        ),
        linkAccess: v.optional(
          v.pipe(v.string(), v.description('The share permission level of the file link.')),
        ),
        mainFileKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the main file for this file. If present, this file is a component or component set.',
            ),
          ),
        ),
        branches: v.optional(
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.description('The key of the branch.')),
                name: v.pipe(v.string(), v.description('The name of the branch.')),
                thumbnail_url: v.pipe(
                  v.string(),
                  v.description('A URL to a thumbnail image of the branch.'),
                ),
                last_modified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The UTC ISO 8601 time at which the branch was last modified.'),
                ),
              }),
            ),
            v.description('A list of branches for this file.'),
          ),
        ),
      }),
    },
  },
}
export const GetFileNodesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the file as it appears in the editor.'),
        ),
        role: v.pipe(
          RoleSchema,
          v.description('The role of the user making the API request in relation to the file.'),
        ),
        lastModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the file was last modified.'),
        ),
        editorType: v.pipe(
          v.picklist(['figma', 'figjam']),
          v.description('The type of editor associated with this file.'),
        ),
        thumbnailUrl: v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
        version: v.pipe(
          v.string(),
          v.description(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        ),
        nodes: v.pipe(
          v.record(
            v.string(),
            v.object({
              document: NodeSchema,
              components: v.pipe(
                v.record(v.string(), ComponentSchema),
                v.description('A mapping from component IDs to component metadata.'),
              ),
              componentSets: v.pipe(
                v.record(v.string(), ComponentSetSchema),
                v.description('A mapping from component set IDs to component set metadata.'),
              ),
              schemaVersion: v.pipe(
                v.optional(v.number(), 0),
                v.description('The version of the file schema that this file uses.'),
              ),
              styles: v.pipe(
                v.record(v.string(), StyleSchema),
                v.description('A mapping from style IDs to style metadata.'),
              ),
            }),
          ),
          v.description('A mapping from node IDs to node metadata.'),
        ),
      }),
    },
  },
}
export const GetImagesResponseResponse = {
  description: 'Response from the GET /v1/images/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        err: v.pipe(
          v.null(),
          v.description('For successful requests, this value is always `null`.'),
        ),
        images: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.nullable(v.pipe(v.string(), v.url())),
              v.description('A URL to the requested image.'),
            ),
          ),
          v.description('A map from node IDs to URLs of the rendered images.'),
        ),
      }),
    },
  },
}
export const GetImageFillsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        status: v.pipe(v.literal(200), v.description('Status code')),
        meta: v.object({
          images: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A URL to the requested image fill.'),
              ),
            ),
            v.description('A map of image references to URLs of the image fills.'),
          ),
        }),
      }),
    },
  },
}
export const GetFileMetaResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        file: v.pipe(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the file.')),
            folder_name: v.optional(
              v.pipe(v.string(), v.description('The name of the project containing the file.')),
            ),
            last_touched_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC ISO 8601 time at which the file content was last modified.'),
            ),
            creator: v.pipe(UserSchema, v.description('The user who created the file.')),
            last_touched_by: v.optional(
              v.pipe(UserSchema, v.description('The user who last modified the file contents.')),
            ),
            thumbnail_url: v.optional(
              v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
            ),
            editorType: v.pipe(
              v.picklist(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make']),
              v.description('The type of editor associated with this file.'),
            ),
            role: v.optional(
              v.pipe(
                RoleSchema,
                v.description(
                  'The role of the user making the API request in relation to the file.',
                ),
              ),
            ),
            link_access: v.optional(
              v.pipe(
                LinkAccessSchema,
                v.description('Access policy for users who have the link to the file.'),
              ),
            ),
            url: v.optional(v.pipe(v.string(), v.description('The URL of the file.'))),
            version: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
                ),
              ),
            ),
          }),
          v.description('The file metadata.'),
        ),
      }),
    },
  },
}
export const PostFileDuplicateResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        file_key: v.pipe(
          v.string(),
          v.description('The key of the newly created standalone file.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the duplicated file.')),
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder containing the duplicated file.'),
        ),
        editor_type: v.pipe(
          v.picklist(['figma', 'figjam', 'slides', 'buzz', 'make']),
          v.description('The type of editor associated with the duplicated file.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the duplicated file was created.'),
        ),
      }),
    },
  },
}
export const PostFileDuplicateErrorResponseResponse = {
  description: 'The request failed. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: v.union([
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
      schema: v.object({
        name: v.pipe(v.string(), v.description("The team's name.")),
        projects: v.pipe(v.array(ProjectSchema), v.description('An array of projects.')),
      }),
    },
  },
}
export const GetProjectMetaResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        id: v.pipe(v.string(), v.description('The unique identifier of the project.')),
        name: v.pipe(v.string(), v.description('The name of the project.')),
        thumbnail_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A URL to a thumbnail image of the project. May be null if the project has no files.',
          ),
        ),
        file_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of files in the project.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the project was last updated.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the project was created.'),
        ),
      }),
    },
  },
}
export const GetProjectFilesResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        name: v.pipe(v.string(), v.description("The project's name.")),
        files: v.pipe(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.description("The file's key.")),
              name: v.pipe(v.string(), v.description("The file's name.")),
              thumbnail_url: v.optional(
                v.pipe(v.string(), v.description("The file's thumbnail URL.")),
              ),
              last_modified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The UTC ISO 8601 time at which the file was last modified.'),
              ),
            }),
          ),
          v.description('An array of files.'),
        ),
      }),
    },
  },
}
export const CreateFolderResponseResponse = {
  description: 'Response containing the created Folder resource.',
  content: {
    'application/json': {
      schema: v.intersect([
        FolderSchema,
        v.object({
          sharing_audience_control: v.pipe(
            v.picklist([
              'plan_view',
              'plan_edit',
              'invite_only',
              'workspace_view',
              'workspace_edit',
            ]),
            v.description('The audience that can access the folder.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the folder was created.'),
          ),
        }),
      ]),
    },
  },
}
export const GetTeamFoldersResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        name: v.pipe(v.string(), v.description("The team's name.")),
        folders: v.pipe(
          v.array(FolderSchema),
          v.description(
            "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
          ),
        ),
      }),
    },
  },
}
export const GetFolderFoldersResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        name: v.pipe(v.string(), v.description("The parent folder's name.")),
        folders: v.pipe(
          v.array(FolderSchema),
          v.description(
            "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
          ),
        ),
      }),
    },
  },
}
export const GetFolderMetaResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        id: v.pipe(v.string(), v.description('The ID of the folder.')),
        name: v.pipe(v.string(), v.description('The name of the folder.')),
        thumbnail_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A URL to a thumbnail image of the folder. Null if the folder has no files.',
          ),
        ),
        file_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of files in the folder.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the folder was last updated.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the folder was created.'),
        ),
      }),
    },
  },
}
export const GetFolderFilesResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        name: v.pipe(v.string(), v.description("The folder's name.")),
        files: v.pipe(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.description("The file's key.")),
              name: v.pipe(v.string(), v.description("The file's name.")),
              thumbnail_url: v.optional(
                v.pipe(v.string(), v.description("The file's thumbnail URL.")),
              ),
              last_modified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The UTC ISO 8601 time at which the file was last modified.'),
              ),
              branches: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      key: v.pipe(v.string(), v.description("The branch's file key.")),
                      name: v.pipe(v.string(), v.description("The branch's name.")),
                      thumbnail_url: v.optional(
                        v.pipe(v.string(), v.description("The branch's thumbnail URL.")),
                      ),
                      last_modified: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The UTC ISO 8601 time at which the branch was last modified.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
                  ),
                ),
              ),
            }),
          ),
          v.description('An array of the files directly in the folder.'),
        ),
      }),
    },
  },
}
export const GetFileVersionsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        versions: v.pipe(v.array(VersionSchema), v.description('An array of versions.')),
        pagination: ResponsePaginationSchema,
      }),
    },
  },
}
export const GetCommentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        comments: v.pipe(v.array(CommentSchema), v.description('An array of comments.')),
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
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    },
  },
}
export const GetCommentReactionsResponseResponse = {
  description:
    'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        reactions: v.pipe(v.array(ReactionSchema), v.description('An array of reactions.')),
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
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    },
  },
}
export const DeleteCommentReactionResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    },
  },
}
export const GetMeResponseResponse = {
  description: 'Response from the GET /v1/me endpoint.',
  content: {
    'application/json': {
      schema: v.intersect([
        UserSchema,
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
            ),
          ),
        }),
      ]),
    },
  },
}
export const GetTeamComponentsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          components: v.array(PublishedComponentSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileComponentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ components: v.array(PublishedComponentSchema) }),
      }),
    },
  },
}
export const GetComponentResponseResponse = {
  description: 'Response from the GET /v1/components/{key} endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PublishedComponentSchema,
      }),
    },
  },
}
export const GetTeamComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          component_sets: v.array(PublishedComponentSetSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ component_sets: v.array(PublishedComponentSetSchema) }),
      }),
    },
  },
}
export const GetComponentSetResponseResponse = {
  description: 'Response from the GET /v1/component_sets/{key} endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PublishedComponentSetSchema,
      }),
    },
  },
}
export const GetTeamStylesResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          styles: v.array(PublishedStyleSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    },
  },
}
export const GetFileStylesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ styles: v.array(PublishedStyleSchema) }),
      }),
    },
  },
}
export const GetStyleResponseResponse = {
  description: 'Response from the GET /v1/styles/{key} endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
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
      schema: v.object({
        webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
        pagination: v.optional(ResponsePaginationSchema),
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
      schema: v.object({
        webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
      }),
    },
  },
}
export const GetWebhookRequestsResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        requests: v.pipe(
          v.array(WebhookV2RequestSchema),
          v.description('An array of webhook requests.'),
        ),
      }),
    },
  },
}
export const GetActivityLogsResponseResponse = {
  description: 'Response from the GET /v1/activity_logs endpoint.',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          status: v.pipe(v.literal(200), v.description('The response status code.')),
          error: v.pipe(
            v.literal(false),
            v.description('For successful requests, this value is always `false`.'),
          ),
          meta: v.partial(
            v.object({
              activity_logs: v.pipe(
                v.array(ActivityLogSchema),
                v.description(
                  'An array of activity logs sorted by timestamp in ascending order by default.',
                ),
              ),
              cursor: v.pipe(
                v.string(),
                v.description('Encodes the last event (the most recent event)'),
              ),
              next_page: v.pipe(
                v.boolean(),
                v.description('Whether there is a next page of events'),
              ),
            }),
          ),
        }),
      ),
    },
  },
}
export const PostDeveloperLogsResponseResponse = {
  description: 'Response from the POST /v1/developer_logs endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          items: v.pipe(
            v.array(DeveloperLogSchema),
            v.description(
              'An array of developer log entries sorted by timestamp in descending order.',
            ),
          ),
          cursor: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
              ),
            ),
          ),
          has_more: v.pipe(
            v.boolean(),
            v.description('Whether there are more results available after this page.'),
          ),
        }),
      }),
    },
  },
}
export const GetAiUsageDailyResponseResponse = {
  description: 'Response from the GET /v1/ai_usage/daily endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.array(AiUsageDailyRowSchema),
          v.description(
            'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          ),
        ),
        next_cursor: v.pipe(
          v.string(),
          v.description(
            'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
          ),
        ),
        has_next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of results to fetch.'),
        ),
      }),
    },
  },
}
export const GetPaymentsResponseResponse = {
  description: 'Response from the GET /v1/payments endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PaymentInformationSchema,
      }),
    },
  },
}
export const GetLocalVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          variables: v.pipe(
            v.record(v.string(), LocalVariableSchema),
            v.description('A map of variable ids to variables'),
          ),
          variableCollections: v.pipe(
            v.record(v.string(), LocalVariableCollectionSchema),
            v.description('A map of variable collection ids to variable collections'),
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
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          variables: v.pipe(
            v.record(v.string(), PublishedVariableSchema),
            v.description('A map of variable ids to variables'),
          ),
          variableCollections: v.pipe(
            v.record(v.string(), PublishedVariableCollectionSchema),
            v.description('A map of variable collection ids to variable collections'),
          ),
        }),
      }),
    },
  },
}
export const PostVariablesResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/variables endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          tempIdToRealId: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of temporary ids in the request to the real ids of the newly created objects',
            ),
          ),
        }),
      }),
    },
  },
}
export const GetDevResourcesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        dev_resources: v.pipe(
          v.array(DevResourceSchema),
          v.description('An array of dev resources.'),
        ),
      }),
    },
  },
}
export const PostDevResourcesResponseResponse = {
  description: 'Response from the POST /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        links_created: v.pipe(
          v.array(DevResourceSchema),
          v.description('An array of links created.'),
        ),
        errors: v.optional(
          v.pipe(
            v.array(
              v.object({
                file_key: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('The file key.')),
                ),
                node_id: v.optional(v.pipe(v.nullable(v.string()), v.description('The node id.'))),
                error: v.pipe(v.string(), v.description('The error message.')),
              }),
            ),
            v.description('An array of errors.'),
          ),
        ),
      }),
    },
  },
}
export const PutDevResourcesResponseResponse = {
  description: 'Response from the PUT /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: v.pipe(
        v.looseObject({
          links_updated: v.optional(
            v.pipe(v.array(DevResourceSchema), v.description('An array of links updated.')),
          ),
          errors: v.optional(
            v.pipe(
              v.array(
                v.object({
                  id: v.optional(v.pipe(v.string(), v.description('The id of the dev resource.'))),
                  error: v.pipe(v.string(), v.description('The error message.')),
                }),
              ),
              v.description('An array of errors.'),
            ),
          ),
        }),
        v.check((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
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
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsComponentActionsByAssetSchema),
            v.array(LibraryAnalyticsComponentActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsComponentUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsComponentUsagesByAssetSchema),
            v.array(LibraryAnalyticsComponentUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsStyleActionsByAssetSchema),
            v.array(LibraryAnalyticsStyleActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsStyleUsagesByAssetSchema),
            v.array(LibraryAnalyticsStyleUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsVariableActionsByAssetSchema),
            v.array(LibraryAnalyticsVariableActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  content: {
    'application/json': {
      schema: v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsVariableUsagesByAssetSchema),
            v.array(LibraryAnalyticsVariableUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    },
  },
}
export const GetOEmbedResponseResponse = {
  description: 'Response from the GET /v1/oembed endpoint.',
  content: {
    'application/json': {
      schema: v.object({
        version: v.pipe(
          v.string(),
          v.description('The oEmbed specification version. Always "1.0".'),
        ),
        type: v.pipe(v.string(), v.description('The oEmbed response type. Always "rich".')),
        title: v.pipe(
          v.string(),
          v.description('The title of the Figma file or published Make site.'),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the Figma file. Not present for published Makes'),
          ),
        ),
        url: v.pipe(v.string(), v.description('The canonical URL of the resource.')),
        provider_name: v.pipe(
          v.string(),
          v.description('The name of the content provider. Always "Figma" or "Make".'),
        ),
        provider_url: v.pipe(
          v.string(),
          v.description(
            'The URL of the content provider\'s website. Always "https://www.figma.com".',
          ),
        ),
        cache_age: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Suggested cache lifetime for this response in seconds. Always 3600.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Width of the embed in pixels.'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Height of the embed in pixels.'),
        ),
        html: v.pipe(
          v.string(),
          v.description(
            'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
          ),
        ),
        is_published_site: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Only present and "true" when the resource is a published Make.'),
          ),
        ),
        folder_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the folder containing the file, if the file resides in a folder.',
            ),
          ),
        ),
        thumbnail_url: v.optional(
          v.pipe(v.string(), v.description('URL of a thumbnail image for the file.')),
        ),
        thumbnail_width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Width of the thumbnail image in pixels.'),
          ),
        ),
        thumbnail_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Height of the thumbnail image in pixels.'),
          ),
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
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(400), v.description('Status code')) }),
      ]),
    },
  },
}
export const BadRequestErrorResponseWithErrorBooleanResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(400), v.description('Status code')) }),
      ]),
    },
  },
}
export const UnauthorizedErrorResponseWithErrorBooleanResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(401), v.description('Status code')) }),
      ]),
    },
  },
}
export const UnauthorizedErrorResponseWithErrMessageResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(401), v.description('Status code')) }),
      ]),
    },
  },
}
export const ForbiddenErrorResponseWithErrMessageResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(403), v.description('Status code')) }),
      ]),
    },
  },
}
export const ForbiddenErrorResponseWithErrorBooleanResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(403), v.description('Status code')) }),
      ]),
    },
  },
}
export const NotFoundErrorResponseWithErrMessageResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(404), v.description('Status code')) }),
      ]),
    },
  },
}
export const NotFoundErrorResponseWithErrorBooleanResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(404), v.description('Status code')) }),
      ]),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrMessageResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(429), v.description('Status code')) }),
      ]),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrorBooleanResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(429), v.description('Status code')) }),
      ]),
    },
  },
}
export const NotImplementedErrorResponseWithErrMessageResponse = {
  description: 'The server does not support the functionality required to fulfill the request.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(501), v.description('Status code')) }),
      ]),
    },
  },
}
export const InternalServerErrorResponseWithErrMessageResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrMessageSchema,
        v.object({ status: v.pipe(v.literal(500), v.description('Status code')) }),
      ]),
    },
  },
}
export const InternalServerErrorResponseWithErrorBooleanResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: v.intersect([
        ErrorResponsePayloadWithErrorBooleanSchema,
        v.object({ status: v.pipe(v.literal(500), v.description('Status code')) }),
      ]),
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
      schema: v.object({
        invites: v.pipe(
          v.array(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The normalized email address that was invited.'),
              ),
              role: v.pipe(
                v.picklist(['viewer', 'editor', 'admin']),
                v.description(
                  'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
                ),
              ),
            }),
          ),
          v.description(
            'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          ),
        ),
        errors: v.pipe(
          v.array(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The normalized email address that could not be invited.'),
              ),
              error: v.pipe(
                v.string(),
                v.description('A human-readable explanation of the failure.'),
              ),
            }),
          ),
          v.description(
            'The email addresses that could not be invited. The other addresses in the request are still processed.',
          ),
        ),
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
      schema: v.union([
        ErrorResponsePayloadWithErrMessageSchema,
        ErrorResponsePayloadWithErrorBooleanSchema,
      ]),
    },
  },
}

export const getV1FilesFileKeyHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    version: v.optional(v.string()),
    ids: v.optional(v.string()),
    depth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    geometry: v.optional(v.string()),
    plugin_data: v.optional(v.string()),
    branch_data: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.object({
    name: v.pipe(v.string(), v.description('The name of the file as it appears in the editor.')),
    role: v.pipe(
      RoleSchema,
      v.description('The role of the user making the API request in relation to the file.'),
    ),
    lastModified: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the file was last modified.'),
    ),
    editorType: v.pipe(
      v.picklist(['figma', 'figjam']),
      v.description('The type of editor associated with this file.'),
    ),
    thumbnailUrl: v.optional(
      v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      ),
    ),
    document: DocumentNodeSchema,
    components: v.pipe(
      v.record(v.string(), ComponentSchema),
      v.description('A mapping from component IDs to component metadata.'),
    ),
    componentSets: v.pipe(
      v.record(v.string(), ComponentSetSchema),
      v.description('A mapping from component set IDs to component set metadata.'),
    ),
    schemaVersion: v.pipe(
      v.optional(v.number(), 0),
      v.description('The version of the file schema that this file uses.'),
    ),
    styles: v.pipe(
      v.record(v.string(), StyleSchema),
      v.description('A mapping from style IDs to style metadata.'),
    ),
    linkAccess: v.optional(
      v.pipe(v.string(), v.description('The share permission level of the file link.')),
    ),
    mainFileKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The key of the main file for this file. If present, this file is a component or component set.',
        ),
      ),
    ),
    branches: v.optional(
      v.pipe(
        v.array(
          v.object({
            key: v.pipe(v.string(), v.description('The key of the branch.')),
            name: v.pipe(v.string(), v.description('The name of the branch.')),
            thumbnail_url: v.pipe(
              v.string(),
              v.description('A URL to a thumbnail image of the branch.'),
            ),
            last_modified: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC ISO 8601 time at which the branch was last modified.'),
            ),
          }),
        ),
        v.description('A list of branches for this file.'),
      ),
    ),
  }),
})

export const getV1FilesFileKeyNodesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    ids: v.string(),
    version: v.optional(v.string()),
    depth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    geometry: v.optional(v.string()),
    plugin_data: v.optional(v.string()),
  }),
  response: v.object({
    name: v.pipe(v.string(), v.description('The name of the file as it appears in the editor.')),
    role: v.pipe(
      RoleSchema,
      v.description('The role of the user making the API request in relation to the file.'),
    ),
    lastModified: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the file was last modified.'),
    ),
    editorType: v.pipe(
      v.picklist(['figma', 'figjam']),
      v.description('The type of editor associated with this file.'),
    ),
    thumbnailUrl: v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
    version: v.pipe(
      v.string(),
      v.description(
        'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      ),
    ),
    nodes: v.pipe(
      v.record(
        v.string(),
        v.object({
          document: NodeSchema,
          components: v.pipe(
            v.record(v.string(), ComponentSchema),
            v.description('A mapping from component IDs to component metadata.'),
          ),
          componentSets: v.pipe(
            v.record(v.string(), ComponentSetSchema),
            v.description('A mapping from component set IDs to component set metadata.'),
          ),
          schemaVersion: v.pipe(
            v.optional(v.number(), 0),
            v.description('The version of the file schema that this file uses.'),
          ),
          styles: v.pipe(
            v.record(v.string(), StyleSchema),
            v.description('A mapping from style IDs to style metadata.'),
          ),
        }),
      ),
      v.description('A mapping from node IDs to node metadata.'),
    ),
  }),
})

export const getV1ImagesFileKeyHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    ids: v.string(),
    version: v.optional(v.string()),
    scale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 0.01, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(0.01),
        v.maxValue(4),
      ),
    ),
    format: v.optional(v.picklist(['jpg', 'png', 'svg', 'pdf']), 'png'),
    svg_outline_text: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    svg_include_id: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    svg_include_node_id: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    svg_simplify_stroke: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    contents_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    use_absolute_bounds: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.object({
    err: v.pipe(v.null(), v.description('For successful requests, this value is always `null`.')),
    images: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('A URL to the requested image.'),
        ),
      ),
      v.description('A map from node IDs to URLs of the rendered images.'),
    ),
  }),
})

export const getV1FilesFileKeyImagesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    status: v.pipe(v.literal(200), v.description('Status code')),
    meta: v.object({
      images: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.pipe(v.string(), v.url()), v.description('A URL to the requested image fill.')),
        ),
        v.description('A map of image references to URLs of the image fills.'),
      ),
    }),
  }),
})

export const getV1FilesFileKeyMetaHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    file: v.pipe(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the file.')),
        folder_name: v.optional(
          v.pipe(v.string(), v.description('The name of the project containing the file.')),
        ),
        last_touched_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the file content was last modified.'),
        ),
        creator: v.pipe(UserSchema, v.description('The user who created the file.')),
        last_touched_by: v.optional(
          v.pipe(UserSchema, v.description('The user who last modified the file contents.')),
        ),
        thumbnail_url: v.optional(
          v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
        ),
        editorType: v.pipe(
          v.picklist(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make']),
          v.description('The type of editor associated with this file.'),
        ),
        role: v.optional(
          v.pipe(
            RoleSchema,
            v.description('The role of the user making the API request in relation to the file.'),
          ),
        ),
        link_access: v.optional(
          v.pipe(
            LinkAccessSchema,
            v.description('Access policy for users who have the link to the file.'),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The URL of the file.'))),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
            ),
          ),
        ),
      }),
      v.description('The file metadata.'),
    ),
  }),
})

export const postV1FilesFileKeyDuplicateHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  json: v.object({
    folder_id: v.pipe(
      v.string(),
      v.description('The ID of the folder to create the duplicated file in.'),
    ),
  }),
  response: v.object({
    file_key: v.pipe(v.string(), v.description('The key of the newly created standalone file.')),
    name: v.pipe(v.string(), v.description('The name of the duplicated file.')),
    folder_id: v.pipe(
      v.string(),
      v.description('The ID of the folder containing the duplicated file.'),
    ),
    editor_type: v.pipe(
      v.picklist(['figma', 'figjam', 'slides', 'buzz', 'make']),
      v.description('The type of editor associated with the duplicated file.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the duplicated file was created.'),
    ),
  }),
})

export const postV1TeamsHandler = defineHandler({
  json: CreateTeamRequestSchema,
  response: TeamSchema,
})

export const getV1TeamsTeamIdHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  response: TeamSchema,
})

export const postV1TeamsTeamIdInvitesHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  json: InviteTeamMembersRequestSchema,
  response: v.object({
    invites: v.pipe(
      v.array(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The normalized email address that was invited.'),
          ),
          role: v.pipe(
            v.picklist(['viewer', 'editor', 'admin']),
            v.description(
              'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
            ),
          ),
        }),
      ),
      v.description(
        'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
      ),
    ),
    errors: v.pipe(
      v.array(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The normalized email address that could not be invited.'),
          ),
          error: v.pipe(v.string(), v.description('A human-readable explanation of the failure.')),
        }),
      ),
      v.description(
        'The email addresses that could not be invited. The other addresses in the request are still processed.',
      ),
    ),
  }),
})

export const getV1TeamsTeamIdProjectsHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  response: v.object({
    name: v.pipe(v.string(), v.description("The team's name.")),
    projects: v.pipe(v.array(ProjectSchema), v.description('An array of projects.')),
  }),
})

export const getV1ProjectsProjectIdMetaHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the project.')),
    name: v.pipe(v.string(), v.description('The name of the project.')),
    thumbnail_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A URL to a thumbnail image of the project. May be null if the project has no files.',
      ),
    ),
    file_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of files in the project.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the project was last updated.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the project was created.'),
    ),
  }),
})

export const getV1ProjectsProjectIdFilesHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  query: v.object({
    branch_data: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.object({
    name: v.pipe(v.string(), v.description("The project's name.")),
    files: v.pipe(
      v.array(
        v.object({
          key: v.pipe(v.string(), v.description("The file's key.")),
          name: v.pipe(v.string(), v.description("The file's name.")),
          thumbnail_url: v.optional(v.pipe(v.string(), v.description("The file's thumbnail URL."))),
          last_modified: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC ISO 8601 time at which the file was last modified.'),
          ),
        }),
      ),
      v.description('An array of files.'),
    ),
  }),
})

export const postV1TeamsTeamIdFoldersHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  json: CreateFolderRequestSchema,
  response: v.intersect([
    FolderSchema,
    v.object({
      sharing_audience_control: v.pipe(
        v.picklist(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
        v.description('The audience that can access the folder.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the folder was created.'),
      ),
    }),
  ]),
})

export const getV1FilesFileKeyVersionsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.maxValue(50),
      ),
      before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.object({
    versions: v.pipe(v.array(VersionSchema), v.description('An array of versions.')),
    pagination: ResponsePaginationSchema,
  }),
})

export const getV1FilesFileKeyCommentsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.partial(
    v.object({
      as_md: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  response: v.object({
    comments: v.pipe(v.array(CommentSchema), v.description('An array of comments.')),
  }),
})

export const postV1FilesFileKeyCommentsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  json: v.object({
    message: v.pipe(v.string(), v.description('The text contents of the comment to post.')),
    comment_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
        ),
      ),
    ),
    client_meta: v.optional(
      v.pipe(
        v.union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema]),
        v.description('The position where to place the comment.'),
      ),
    ),
  }),
  response: CommentSchema,
})

export const deleteV1FilesFileKeyCommentsCommentIdHandler = defineHandler({
  param: v.object({ file_key: v.string(), comment_id: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
  }),
})

export const getV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: v.object({ file_key: v.string(), comment_id: v.string() }),
  query: v.partial(v.object({ cursor: v.string() })),
  response: v.object({
    reactions: v.pipe(v.array(ReactionSchema), v.description('An array of reactions.')),
    pagination: ResponsePaginationSchema,
  }),
})

export const postV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: v.object({ file_key: v.string(), comment_id: v.string() }),
  json: v.object({ emoji: EmojiSchema }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
  }),
})

export const deleteV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: v.object({ file_key: v.string(), comment_id: v.string() }),
  query: v.object({ emoji: EmojiSchema }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
  }),
})

export const getV1MeHandler = defineHandler({
  response: v.intersect([
    UserSchema,
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
        ),
      ),
    }),
  ]),
})

export const getV1TeamsTeamIdComponentsHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      components: v.array(PublishedComponentSchema),
      cursor: v.optional(ResponseCursorSchema),
    }),
  }),
})

export const getV1FilesFileKeyComponentsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({ components: v.array(PublishedComponentSchema) }),
  }),
})

export const getV1ComponentsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: PublishedComponentSchema,
  }),
})

export const getV1TeamsTeamIdComponentSetsHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      component_sets: v.array(PublishedComponentSetSchema),
      cursor: v.optional(ResponseCursorSchema),
    }),
  }),
})

export const getV1FilesFileKeyComponentSetsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({ component_sets: v.array(PublishedComponentSetSchema) }),
  }),
})

export const getV1ComponentSetsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: PublishedComponentSetSchema,
  }),
})

export const getV1TeamsTeamIdStylesHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      styles: v.array(PublishedStyleSchema),
      cursor: v.optional(ResponseCursorSchema),
    }),
  }),
})

export const getV1FilesFileKeyStylesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({ styles: v.array(PublishedStyleSchema) }),
  }),
})

export const getV1StylesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The status of the request.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: PublishedStyleSchema,
  }),
})

export const getV1ActivityLogsHandler = defineHandler({
  query: v.object({
    events: v.optional(v.string()),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(v.literal(200), v.description('The response status code.')),
      error: v.pipe(
        v.literal(false),
        v.description('For successful requests, this value is always `false`.'),
      ),
      meta: v.partial(
        v.object({
          activity_logs: v.pipe(
            v.array(ActivityLogSchema),
            v.description(
              'An array of activity logs sorted by timestamp in ascending order by default.',
            ),
          ),
          cursor: v.pipe(
            v.string(),
            v.description('Encodes the last event (the most recent event)'),
          ),
          next_page: v.pipe(v.boolean(), v.description('Whether there is a next page of events')),
        }),
      ),
    }),
  ),
})

export const postV1DeveloperLogsHandler = defineHandler({
  json: v.object({
    token_type: v.optional(
      v.pipe(
        v.picklist(['plan_access_token', 'developer_token', 'oauth_token']),
        v.description('Filter by the type of token used for authentication.'),
      ),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description('Filter by token value(s). Multiple values can be separated by commas.'),
      ),
    ),
    token_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by token name prefix(es). Multiple values can be separated by commas.',
        ),
      ),
    ),
    user_email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by user email prefix(es). Multiple values can be separated by commas.',
        ),
      ),
    ),
    ip_address: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by IP address prefix(es). Multiple values can be separated by commas.',
        ),
      ),
    ),
    event_source: v.optional(
      v.pipe(v.picklist(['rest_api', 'mcp_server']), v.description('Filter by event source.')),
    ),
    date_range: v.pipe(
      v.optional(v.picklist(['last_24h', 'last_7d', 'last_30d']), 'last_30d'),
      v.description('Filter by date range.'),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
      v.description('Maximum number of entries to return.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description('A cursor returned from a previous request, used for pagination.'),
      ),
    ),
  }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The response status code.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      items: v.pipe(
        v.array(DeveloperLogSchema),
        v.description('An array of developer log entries sorted by timestamp in descending order.'),
      ),
      cursor: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
          ),
        ),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Whether there are more results available after this page.'),
      ),
    }),
  }),
})

export const getV1AiUsageDailyHandler = defineHandler({
  query: v.object({
    start_date: v.string(),
    end_date: v.string(),
    user_email: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.object({
    rows: v.pipe(
      v.array(AiUsageDailyRowSchema),
      v.description(
        'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
      ),
    ),
    next_cursor: v.pipe(
      v.string(),
      v.description(
        'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
      ),
    ),
    has_next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of results to fetch.'),
    ),
  }),
})

export const getV1PaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      plugin_payment_token: v.string(),
      user_id: v.string(),
      community_file_id: v.string(),
      plugin_id: v.string(),
      widget_id: v.string(),
    }),
  ),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The response status code.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: PaymentInformationSchema,
  }),
})

export const getV1FilesFileKeyVariablesLocalHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The response status code.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      variables: v.pipe(
        v.record(v.string(), LocalVariableSchema),
        v.description('A map of variable ids to variables'),
      ),
      variableCollections: v.pipe(
        v.record(v.string(), LocalVariableCollectionSchema),
        v.description('A map of variable collection ids to variable collections'),
      ),
    }),
  }),
})

export const getV1FilesFileKeyVariablesPublishedHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The response status code.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      variables: v.pipe(
        v.record(v.string(), PublishedVariableSchema),
        v.description('A map of variable ids to variables'),
      ),
      variableCollections: v.pipe(
        v.record(v.string(), PublishedVariableCollectionSchema),
        v.description('A map of variable collection ids to variable collections'),
      ),
    }),
  }),
})

export const postV1FilesFileKeyVariablesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  json: v.pipe(
    v.partial(
      v.looseObject({
        variableCollections: v.pipe(
          v.array(VariableCollectionChangeSchema),
          v.description('For creating, updating, and deleting variable collections.'),
        ),
        variableModes: v.pipe(
          v.array(VariableModeChangeSchema),
          v.description('For creating, updating, and deleting modes within variable collections.'),
        ),
        variables: v.pipe(
          v.array(VariableChangeSchema),
          v.description('For creating, updating, and deleting variables.'),
        ),
        variableModeValues: v.pipe(
          v.array(VariableModeValueSchema),
          v.description('For setting a specific value, given a variable and a mode.'),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  response: v.object({
    status: v.pipe(v.literal(200), v.description('The response status code.')),
    error: v.pipe(
      v.literal(false),
      v.description('For successful requests, this value is always `false`.'),
    ),
    meta: v.object({
      tempIdToRealId: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of temporary ids in the request to the real ids of the newly created objects',
        ),
      ),
    }),
  }),
})

export const getV1FilesFileKeyDevResourcesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.partial(v.object({ node_ids: v.string() })),
  response: v.object({
    dev_resources: v.pipe(v.array(DevResourceSchema), v.description('An array of dev resources.')),
  }),
})

export const putV1DevResourcesHandler = defineHandler({
  json: v.object({
    dev_resources: v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('Unique identifier of the dev resource')),
          name: v.optional(v.pipe(v.string(), v.description('The name of the dev resource.'))),
          url: v.optional(v.pipe(v.string(), v.description('The URL of the dev resource.'))),
        }),
      ),
      v.description('An array of dev resources.'),
    ),
  }),
  response: v.pipe(
    v.looseObject({
      links_updated: v.optional(
        v.pipe(v.array(DevResourceSchema), v.description('An array of links updated.')),
      ),
      errors: v.optional(
        v.pipe(
          v.array(
            v.object({
              id: v.optional(v.pipe(v.string(), v.description('The id of the dev resource.'))),
              error: v.pipe(v.string(), v.description('The error message.')),
            }),
          ),
          v.description('An array of errors.'),
        ),
      ),
    }),
    v.check((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
  ),
})

export const postV1DevResourcesHandler = defineHandler({
  json: v.object({
    dev_resources: v.pipe(
      v.array(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the dev resource.')),
          url: v.pipe(v.string(), v.description('The URL of the dev resource.')),
          file_key: v.pipe(
            v.string(),
            v.description('The file key where the dev resource belongs.'),
          ),
          node_id: v.pipe(
            v.string(),
            v.description('The target node to attach the dev resource to.'),
          ),
        }),
      ),
      v.description('An array of dev resources.'),
    ),
  }),
  response: v.object({
    links_created: v.pipe(v.array(DevResourceSchema), v.description('An array of links created.')),
    errors: v.optional(
      v.pipe(
        v.array(
          v.object({
            file_key: v.optional(v.pipe(v.nullable(v.string()), v.description('The file key.'))),
            node_id: v.optional(v.pipe(v.nullable(v.string()), v.description('The node id.'))),
            error: v.pipe(v.string(), v.description('The error message.')),
          }),
        ),
        v.description('An array of errors.'),
      ),
    ),
  }),
})

export const deleteV1FilesFileKeyDevResourcesDevResourceIdHandler = defineHandler({
  param: v.object({ file_key: v.string(), dev_resource_id: v.string() }),
})

export const getV1AnalyticsLibrariesFileKeyComponentActionsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    group_by: v.picklist(['component', 'team']),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
  }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsComponentActionsByAssetSchema),
        v.array(LibraryAnalyticsComponentActionsByTeamSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1AnalyticsLibrariesFileKeyComponentUsagesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['component', 'file']) }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsComponentUsagesByAssetSchema),
        v.array(LibraryAnalyticsComponentUsagesByFileSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1AnalyticsLibrariesFileKeyStyleActionsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    group_by: v.picklist(['style', 'team']),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
  }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsStyleActionsByAssetSchema),
        v.array(LibraryAnalyticsStyleActionsByTeamSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1AnalyticsLibrariesFileKeyStyleUsagesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['style', 'file']) }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsStyleUsagesByAssetSchema),
        v.array(LibraryAnalyticsStyleUsagesByFileSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1AnalyticsLibrariesFileKeyVariableActionsHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    group_by: v.picklist(['variable', 'team']),
    start_date: v.optional(v.string()),
    end_date: v.optional(v.string()),
  }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsVariableActionsByAssetSchema),
        v.array(LibraryAnalyticsVariableActionsByTeamSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1AnalyticsLibrariesFileKeyVariableUsagesHandler = defineHandler({
  param: v.object({ file_key: v.string() }),
  query: v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['variable', 'file']) }),
  response: v.object({
    rows: v.pipe(
      v.union([
        v.array(LibraryAnalyticsVariableUsagesByAssetSchema),
        v.array(LibraryAnalyticsVariableUsagesByFileSchema),
      ]),
      v.description('An array of analytics data.'),
    ),
    next_page: v.pipe(
      v.boolean(),
      v.description('Whether there is a next page of data that can be fetched.'),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      ),
    ),
  }),
})

export const getV1OembedHandler = defineHandler({
  query: v.object({
    url: v.string(),
    maxwidth: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '800',
      ),
      v.metadata({ default: 800 }),
    ),
    maxheight: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '450',
      ),
      v.metadata({ default: 450 }),
    ),
  }),
  response: v.object({
    version: v.pipe(v.string(), v.description('The oEmbed specification version. Always "1.0".')),
    type: v.pipe(v.string(), v.description('The oEmbed response type. Always "rich".')),
    title: v.pipe(v.string(), v.description('The title of the Figma file or published Make site.')),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description('The key of the Figma file. Not present for published Makes'),
      ),
    ),
    url: v.pipe(v.string(), v.description('The canonical URL of the resource.')),
    provider_name: v.pipe(
      v.string(),
      v.description('The name of the content provider. Always "Figma" or "Make".'),
    ),
    provider_url: v.pipe(
      v.string(),
      v.description('The URL of the content provider\'s website. Always "https://www.figma.com".'),
    ),
    cache_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Suggested cache lifetime for this response in seconds. Always 3600.'),
    ),
    width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width of the embed in pixels.')),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Height of the embed in pixels.'),
    ),
    html: v.pipe(
      v.string(),
      v.description(
        'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
      ),
    ),
    is_published_site: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Only present and "true" when the resource is a published Make.'),
      ),
    ),
    folder_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the folder containing the file, if the file resides in a folder.',
        ),
      ),
    ),
    thumbnail_url: v.optional(
      v.pipe(v.string(), v.description('URL of a thumbnail image for the file.')),
    ),
    thumbnail_width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Width of the thumbnail image in pixels.'),
      ),
    ),
    thumbnail_height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Height of the thumbnail image in pixels.'),
      ),
    ),
  }),
})

export const getV2TeamsTeamIdFoldersHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  response: v.object({
    name: v.pipe(v.string(), v.description("The team's name.")),
    folders: v.pipe(
      v.array(FolderSchema),
      v.description(
        "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
      ),
    ),
  }),
})

export const getV2FoldersFolderIdFoldersHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  response: v.object({
    name: v.pipe(v.string(), v.description("The parent folder's name.")),
    folders: v.pipe(
      v.array(FolderSchema),
      v.description(
        "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
      ),
    ),
  }),
})

export const getV2FoldersFolderIdFilesHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({
    branch_data: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.object({
    name: v.pipe(v.string(), v.description("The folder's name.")),
    files: v.pipe(
      v.array(
        v.object({
          key: v.pipe(v.string(), v.description("The file's key.")),
          name: v.pipe(v.string(), v.description("The file's name.")),
          thumbnail_url: v.optional(v.pipe(v.string(), v.description("The file's thumbnail URL."))),
          last_modified: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC ISO 8601 time at which the file was last modified.'),
          ),
          branches: v.optional(
            v.pipe(
              v.array(
                v.object({
                  key: v.pipe(v.string(), v.description("The branch's file key.")),
                  name: v.pipe(v.string(), v.description("The branch's name.")),
                  thumbnail_url: v.optional(
                    v.pipe(v.string(), v.description("The branch's thumbnail URL.")),
                  ),
                  last_modified: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The UTC ISO 8601 time at which the branch was last modified.'),
                  ),
                }),
              ),
              v.description(
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
              ),
            ),
          ),
        }),
      ),
      v.description('An array of the files directly in the folder.'),
    ),
  }),
})

export const getV2FoldersFolderIdMetaHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.description('The ID of the folder.')),
    name: v.pipe(v.string(), v.description('The name of the folder.')),
    thumbnail_url: v.pipe(
      v.nullable(v.string()),
      v.description('A URL to a thumbnail image of the folder. Null if the folder has no files.'),
    ),
    file_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of files in the folder.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the folder was last updated.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The UTC ISO 8601 time at which the folder was created.'),
    ),
  }),
})

export const getV2WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      context: v.string(),
      context_id: v.string(),
      plan_api_id: v.string(),
      cursor: v.string(),
    }),
  ),
  response: v.object({
    webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
    pagination: v.optional(ResponsePaginationSchema),
  }),
})

export const postV2WebhooksHandler = defineHandler({
  json: v.object({
    event_type: WebhookV2EventSchema,
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    context: v.pipe(
      v.string(),
      v.description('Context to create the webhook for. Must be "team", "project", or "file".'),
    ),
    context_id: v.pipe(
      v.string(),
      v.description('The id of the context you want to receive updates about.'),
    ),
    endpoint: v.pipe(
      v.string(),
      v.description(
        'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
      ),
    ),
    passcode: v.pipe(
      v.string(),
      v.description(
        'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
      ),
    ),
    status: v.optional(
      v.pipe(
        WebhookV2StatusSchema,
        v.description('State of the webhook, including any error state it may be in'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'User provided description or name for the webhook. Max length 150 characters.',
        ),
      ),
    ),
  }),
  response: WebhookV2Schema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: WebhookV2Schema,
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  json: v.pipe(
    v.looseObject({
      event_type: WebhookV2EventSchema,
      endpoint: v.pipe(
        v.string(),
        v.description(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
      ),
      passcode: v.pipe(
        v.string(),
        v.description(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
      ),
      status: v.optional(
        v.pipe(
          WebhookV2StatusSchema,
          v.description('State of the webhook, including any error state it may be in'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User provided description or name for the webhook. Max length 150 characters.',
          ),
        ),
      ),
    }),
    v.check((input) => ['team_id'].every((key) => Object.hasOwn(input, key))),
  ),
  response: WebhookV2Schema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: WebhookV2Schema,
})

export const getV2TeamsTeamIdWebhooksHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  response: v.object({
    webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
  }),
})

export const getV2WebhooksWebhookIdRequestsHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: v.object({
    requests: v.pipe(
      v.array(WebhookV2RequestSchema),
      v.description('An array of webhook requests.'),
    ),
  }),
})
