import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const VariableAliasSchema = type({
  type: "'VARIABLE_ALIAS'",
  id: type('string').describe(
    'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
  ),
}).describe('Contains a variable alias')

export type VariableAlias = typeof VariableAliasSchema.infer

export const IsLayerTraitSchema = type({
  id: type('string').describe('A string uniquely identifying this node within the document.'),
  name: type('string').describe('The name given to the node by the user in the tool.'),
  type: type('string').describe('The type of the node'),
  'visible?': type('boolean').describe('Whether or not the node is visible on the canvas.'),
  'locked?': type('boolean').describe('If true, layer is locked and cannot be edited'),
  'isFixed?': type('boolean').describe('Whether the layer is fixed while the parent is scrolling'),
  scrollBehavior: type("'SCROLLS' | 'FIXED' | 'STICKY_SCROLLS'").describe(
    'How layer should be treated when the frame is resized',
  ),
  'rotation?': type('number').describe('The rotation of the node, if not 0.'),
  'componentPropertyReferences?': type({ '[string]': 'string' }).describe(
    "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
  ),
  'pluginData?': type('unknown').describe(
    'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
  ),
  'sharedPluginData?': type('unknown').describe(
    'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
  ),
  'boundVariables?': type({
    'size?': type({ 'x?': VariableAliasSchema, 'y?': VariableAliasSchema }),
    'individualStrokeWeights?': type({
      'top?': VariableAliasSchema,
      'bottom?': VariableAliasSchema,
      'left?': VariableAliasSchema,
      'right?': VariableAliasSchema,
    }),
    'characters?': VariableAliasSchema,
    'itemSpacing?': VariableAliasSchema,
    'paddingLeft?': VariableAliasSchema,
    'paddingRight?': VariableAliasSchema,
    'paddingTop?': VariableAliasSchema,
    'paddingBottom?': VariableAliasSchema,
    'visible?': VariableAliasSchema,
    'topLeftRadius?': VariableAliasSchema,
    'topRightRadius?': VariableAliasSchema,
    'bottomLeftRadius?': VariableAliasSchema,
    'bottomRightRadius?': VariableAliasSchema,
    'minWidth?': VariableAliasSchema,
    'maxWidth?': VariableAliasSchema,
    'minHeight?': VariableAliasSchema,
    'maxHeight?': VariableAliasSchema,
    'counterAxisSpacing?': VariableAliasSchema,
    'opacity?': VariableAliasSchema,
    'fontFamily?': type(VariableAliasSchema).array(),
    'fontSize?': type(VariableAliasSchema).array(),
    'fontStyle?': type(VariableAliasSchema).array(),
    'fontWeight?': type(VariableAliasSchema).array(),
    'letterSpacing?': type(VariableAliasSchema).array(),
    'lineHeight?': type(VariableAliasSchema).array(),
    'paragraphSpacing?': type(VariableAliasSchema).array(),
    'paragraphIndent?': type(VariableAliasSchema).array(),
    'fills?': type(VariableAliasSchema).array(),
    'strokes?': type(VariableAliasSchema).array(),
    'componentProperties?': type({ '[string]': VariableAliasSchema }),
    'textRangeFills?': type(VariableAliasSchema).array(),
    'effects?': type(VariableAliasSchema).array(),
    'layoutGrids?': type(VariableAliasSchema).array(),
    'rectangleCornerRadii?': type({
      'RECTANGLE_TOP_LEFT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_TOP_RIGHT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS?': VariableAliasSchema,
    }),
  }).describe(
    'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
  ),
  'explicitVariableModes?': type({ '[string]': 'string' }).describe(
    'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
  ),
})

export type IsLayerTrait = typeof IsLayerTraitSchema.infer

export const BlendModeSchema = type
  .enumerated(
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
  )
  .describe(
    'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
  )

export type BlendMode = typeof BlendModeSchema.infer

export const HasBlendModeAndOpacityTraitSchema = type({
  blendMode: BlendModeSchema.describe(
    'How this node blends with nodes behind it in the scene (see blend mode section for more details)',
  ),
  'opacity?': type('number >= 0 & number <= 1').describe('Opacity of the node'),
})

export type HasBlendModeAndOpacityTrait = typeof HasBlendModeAndOpacityTraitSchema.infer

export const RectangleSchema = type({
  x: type('number').describe('X coordinate of top left corner of the rectangle.'),
  y: type('number').describe('Y coordinate of top left corner of the rectangle.'),
  width: type('number').describe('Width of the rectangle.'),
  height: type('number').describe('Height of the rectangle.'),
}).describe('A rectangle that expresses a bounding box in absolute coordinates.')

export type Rectangle = typeof RectangleSchema.infer

export const LayoutConstraintSchema = type({
  vertical: type("'TOP' | 'BOTTOM' | 'CENTER' | 'TOP_BOTTOM' | 'SCALE'").describe(
    'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
  ),
  horizontal: type("'LEFT' | 'RIGHT' | 'CENTER' | 'LEFT_RIGHT' | 'SCALE'").describe(
    'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
  ),
}).describe('Layout constraint relative to containing Frame')

export type LayoutConstraint = typeof LayoutConstraintSchema.infer

export const TransformSchema = type(type(type('number[]').and(type('unknown[] == 3'))).array())
  .and(type('unknown[] == 2'))
  .describe(
    'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
  )

export type Transform = typeof TransformSchema.infer

export const VectorSchema = type({
  x: type('number').describe('X coordinate of the vector.'),
  y: type('number').describe('Y coordinate of the vector.'),
}).describe('A 2d vector.')

export type Vector = typeof VectorSchema.infer

export const HasLayoutTraitSchema = type({
  absoluteBoundingBox: type(RectangleSchema)
    .or('null')
    .describe('Bounding box of the node in absolute space coordinates.'),
  absoluteRenderBounds: type(RectangleSchema)
    .or('null')
    .describe(
      "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
    ),
  'preserveRatio?': type('boolean').describe('Keep height and width constrained to same ratio.'),
  'constraints?': LayoutConstraintSchema.describe(
    'Horizontal and vertical layout constraints for node.',
  ),
  'relativeTransform?': TransformSchema.describe(
    'The top two rows of a matrix that represents the 2D transform of this node relative to its parent. The bottom row of the matrix is implicitly always (0, 0, 1). Use to transform coordinates in geometry. Only present if `geometry=paths` is passed.',
  ),
  'size?': VectorSchema.describe(
    'Width and height of element. This is different from the width and height of the bounding box in that the absolute bounding box represents the element after scaling and rotation. Only present if `geometry=paths` is passed.',
  ),
  'layoutAlign?': type("'INHERIT' | 'STRETCH' | 'MIN' | 'CENTER' | 'MAX'").describe(
    '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
  ),
  'layoutGrow?': type('0 | 1').describe(
    "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
  ),
  'layoutPositioning?': type("'AUTO' | 'ABSOLUTE'").describe(
    "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
  ),
  'minWidth?': type('number').describe(
    'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'maxWidth?': type('number').describe(
    'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'minHeight?': type('number').describe(
    'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'maxHeight?': type('number').describe(
    'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'layoutSizingHorizontal?': type("'FIXED' | 'HUG' | 'FILL'").describe(
    'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
  ),
  'layoutSizingVertical?': type("'FIXED' | 'HUG' | 'FILL'").describe(
    'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
  ),
  'gridRowCount?': type('number').describe(
    'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnCount?': type('number').describe(
    'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridRowGap?': type('number').describe(
    'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnGap?': type('number').describe(
    'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnsSizing?': type('string').describe(
    'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridRowsSizing?': type('string').describe(
    'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridChildHorizontalAlign?': type("'AUTO' | 'MIN' | 'CENTER' | 'MAX'").describe(
    'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridChildVerticalAlign?': type("'AUTO' | 'MIN' | 'CENTER' | 'MAX'").describe(
    'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridRowSpan?': type('number').describe(
    'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnSpan?': type('number').describe(
    'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridRowAnchorIndex?': type('number').describe(
    'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnAnchorIndex?': type('number').describe(
    'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
})

export type HasLayoutTrait = typeof HasLayoutTraitSchema.infer

export const RGBASchema = type({
  r: type('number >= 0 & number <= 1').describe('Red channel value, between 0 and 1.'),
  g: type('number >= 0 & number <= 1').describe('Green channel value, between 0 and 1.'),
  b: type('number >= 0 & number <= 1').describe('Blue channel value, between 0 and 1.'),
  a: type('number >= 0 & number <= 1').describe('Alpha channel value, between 0 and 1.'),
}).describe('An RGBA color')

export type RGBA = typeof RGBASchema.infer

export const BasePaintSchema = type({
  'visible?': type('boolean').describe('Is the paint enabled?'),
  'opacity?': type('number >= 0 & number <= 1').describe(
    'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
  ),
  blendMode: BlendModeSchema.describe('How this node blends with nodes behind it in the scene'),
})

export type BasePaint = typeof BasePaintSchema.infer

export const SolidPaintSchema = type(
  type({
    type: type("'SOLID'").describe(
      'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    color: RGBASchema.describe('Solid color of the paint'),
    'boundVariables?': type({ 'color?': VariableAliasSchema }).describe(
      'The variables bound to a particular field on this paint',
    ),
  }).describe('A solid color'),
).and(BasePaintSchema)

export type SolidPaint = typeof SolidPaintSchema.infer

export const ColorStopSchema = type({
  position: type('number').describe(
    'Value between 0 and 1 representing position along gradient axis.',
  ),
  color: RGBASchema.describe('Color attached to corresponding position.'),
  'boundVariables?': type({ 'color?': VariableAliasSchema }).describe(
    'The variables bound to a particular gradient stop',
  ),
}).describe(
  'A single color stop with its position along the gradient axis, color, and bound variables if any',
)

export type ColorStop = typeof ColorStopSchema.infer

export const GradientPaintSchema = type(
  type({
    type: type(
      "'GRADIENT_LINEAR' | 'GRADIENT_RADIAL' | 'GRADIENT_ANGULAR' | 'GRADIENT_DIAMOND'",
    ).describe(
      "The string literal representing the paint's type. Always check the `type` before reading other properties.",
    ),
    gradientHandlePositions: type(VectorSchema)
      .array()
      .describe(
        'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
      ),
    gradientStops: type(ColorStopSchema)
      .array()
      .describe(
        'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
      ),
  }).describe('A gradient'),
).and(BasePaintSchema)

export type GradientPaint = typeof GradientPaintSchema.infer

export const ImageFiltersSchema = type({
  'exposure?': 'number',
  'contrast?': 'number',
  'saturation?': 'number',
  'temperature?': 'number',
  'tint?': 'number',
  'highlights?': 'number',
  'shadows?': 'number',
}).describe('Image filters to apply to the node.')

export type ImageFilters = typeof ImageFiltersSchema.infer

export const ImagePaintSchema = type(
  type({
    type: type("'IMAGE'").describe(
      'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    scaleMode: type("'FILL' | 'FIT' | 'TILE' | 'STRETCH'").describe('Image scaling mode.'),
    imageRef: type('string').describe(
      'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
    ),
    'imageTransform?': TransformSchema.describe(
      'Affine transform applied to the image, only present if `scaleMode` is `STRETCH`',
    ),
    'scalingFactor?': type('number').describe(
      'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
    ),
    'filters?': ImageFiltersSchema.describe(
      'Defines what image filters have been applied to this paint, if any. If this property is not defined, no filters have been applied.',
    ),
    'rotation?': type('number').describe('Image rotation, in degrees.'),
    'gifRef?': type('string').describe(
      'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
    ),
  }).describe('An image'),
).and(BasePaintSchema)

export type ImagePaint = typeof ImagePaintSchema.infer

export const PatternPaintSchema = type(
  type({
    type: type("'PATTERN'").describe(
      'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    sourceNodeId: type('string').describe('The node id of the source node for the pattern'),
    tileType: type("'RECTANGULAR' | 'HORIZONTAL_HEXAGONAL' | 'VERTICAL_HEXAGONAL'").describe(
      'The tile type for the pattern',
    ),
    scalingFactor: type('number').describe('The scaling factor for the pattern'),
    spacing: VectorSchema.describe('The spacing for the pattern'),
    horizontalAlignment: type("'START' | 'CENTER' | 'END'").describe(
      'The horizontal alignment for the pattern',
    ),
    verticalAlignment: type("'START' | 'CENTER' | 'END'").describe(
      'The vertical alignment for the pattern',
    ),
  }).describe('A pattern'),
).and(BasePaintSchema)

export type PatternPaint = typeof PatternPaintSchema.infer

export const PaintSchema = type(
  type(type(SolidPaintSchema).or(GradientPaintSchema)).or(ImagePaintSchema),
).or(PatternPaintSchema)

export type Paint = typeof PaintSchema.infer

export const MinimalFillsTraitSchema = type({
  fills: type(PaintSchema).array().describe('An array of fill paints applied to the node.'),
  'styles?': type({ '[string]': 'string' }).describe(
    'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
  ),
})

export type MinimalFillsTrait = typeof MinimalFillsTraitSchema.infer

export const MinimalStrokesTraitSchema = type({
  'strokes?': type(PaintSchema).array().describe('An array of stroke paints applied to the node.'),
  'strokeWeight?': type('number').describe('The weight of strokes on the node.'),
  'strokeAlign?': type("'INSIDE' | 'OUTSIDE' | 'CENTER'").describe(
    'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
  ),
  'strokeJoin?': type("'MITER' | 'BEVEL' | 'ROUND'").describe(
    'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
  ),
  'strokeDashes?': type('number[]').describe(
    'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
  ),
})

export type MinimalStrokesTrait = typeof MinimalStrokesTraitSchema.infer

export const PaintOverrideSchema = type({
  'fills?': type(PaintSchema).array().describe('Paints applied to characters.'),
  'inheritFillStyleId?': type('string').describe(
    'ID of style node, if any, that this inherits fill data from.',
  ),
}).describe('Paint metadata to override default paints.')

export type PaintOverride = typeof PaintOverrideSchema.infer

export const PathSchema = type({
  path: type('string').describe('A series of path commands that encodes how to draw the path.'),
  windingRule: type("'NONZERO' | 'EVENODD'").describe(
    'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
  ),
  'overrideID?': type('number').describe(
    'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
  ),
}).describe('Defines a single path')

export type Path = typeof PathSchema.infer

export const HasGeometryTraitSchema = type(
  type(MinimalFillsTraitSchema).and(MinimalStrokesTraitSchema),
).and(
  type({
    'fillOverrideTable?': type({ '[string]': type(PaintOverrideSchema).or('null') }).describe(
      'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
    ),
    'fillGeometry?': type(PathSchema)
      .array()
      .describe(
        'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
      ),
    'strokeGeometry?': type(PathSchema)
      .array()
      .describe(
        'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
      ),
    'strokeCap?': type(
      "'NONE' | 'ROUND' | 'SQUARE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED' | 'WASHI_TAPE_1' | 'WASHI_TAPE_2' | 'WASHI_TAPE_3' | 'WASHI_TAPE_4' | 'WASHI_TAPE_5' | 'WASHI_TAPE_6'",
    ).describe('A string enum describing the end caps of vector paths.'),
    'strokeMiterAngle?': type('number').describe(
      'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
    ),
  }),
)

export type HasGeometryTrait = typeof HasGeometryTraitSchema.infer

export const ConstraintSchema = type({
  type: type("'SCALE' | 'WIDTH' | 'HEIGHT'").describe(
    'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
  ),
  value: type('number').describe('See type property for effect of this field.'),
}).describe('Sizing constraint for exports.')

export type Constraint = typeof ConstraintSchema.infer

export const ExportSettingSchema = type({
  suffix: 'string',
  format: "'JPG' | 'PNG' | 'SVG' | 'PDF'",
  constraint: ConstraintSchema,
}).describe('An export setting.')

export type ExportSetting = typeof ExportSettingSchema.infer

export const HasExportSettingsTraitSchema = type({
  'exportSettings?': type(ExportSettingSchema)
    .array()
    .describe('An array of export settings representing images to export from the node.'),
})

export type HasExportSettingsTrait = typeof HasExportSettingsTraitSchema.infer

export const BaseShadowEffectSchema = type({
  color: RGBASchema.describe('The color of the shadow'),
  blendMode: BlendModeSchema.describe('Blend mode of the shadow'),
  offset: VectorSchema.describe('How far the shadow is projected in the x and y directions'),
  radius: type('number >= 0').describe('Radius of the blur effect (applies to shadows as well)'),
  'spread?': type('number').describe(
    'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
  ),
  visible: type('boolean').describe('Whether this shadow is visible.'),
  'boundVariables?': type({
    'radius?': VariableAliasSchema,
    'spread?': VariableAliasSchema,
    'color?': VariableAliasSchema,
    'offsetX?': VariableAliasSchema,
    'offsetY?': VariableAliasSchema,
  }).describe('The variables bound to a particular field on this shadow effect'),
}).describe('Base properties shared by all shadow effects')

export type BaseShadowEffect = typeof BaseShadowEffectSchema.infer

export const DropShadowEffectSchema = type(
  type({
    type: type("'DROP_SHADOW'").describe(
      "A string literal representing the effect's type. Always check the type before reading other properties.",
    ),
    showShadowBehindNode: type('boolean').describe(
      'Whether to show the shadow behind translucent or transparent pixels',
    ),
  }).describe('A drop shadow effect'),
).and(BaseShadowEffectSchema)

export type DropShadowEffect = typeof DropShadowEffectSchema.infer

export const InnerShadowEffectSchema = type(
  type({
    'type?': type("'INNER_SHADOW'").describe(
      "A string literal representing the effect's type. Always check the type before reading other properties.",
    ),
  }).describe('An inner shadow effect'),
).and(BaseShadowEffectSchema)

export type InnerShadowEffect = typeof InnerShadowEffectSchema.infer

export const BaseBlurEffectSchema = type({
  type: type("'LAYER_BLUR' | 'BACKGROUND_BLUR'").describe(
    "A string literal representing the effect's type. Always check the type before reading other properties.",
  ),
  visible: type('boolean').describe('Whether this blur is active.'),
  radius: type('number >= 0').describe('Radius of the blur effect'),
  'boundVariables?': type({ 'radius?': VariableAliasSchema }).describe(
    'The variables bound to a particular field on this blur effect',
  ),
}).describe('Base properties shared by all blur effects')

export type BaseBlurEffect = typeof BaseBlurEffectSchema.infer

export const NormalBlurEffectSchema = type(
  type({
    'blurType?': type("'NORMAL'").describe(
      "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
    ),
  }).describe('A normal blur effect'),
).and(BaseBlurEffectSchema)

export type NormalBlurEffect = typeof NormalBlurEffectSchema.infer

export const ProgressiveBlurEffectSchema = type(
  type({
    blurType: type("'PROGRESSIVE'").describe(
      "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
    ),
    startRadius: type('number').describe('The starting radius of the progressive blur'),
    startOffset: VectorSchema.describe('The starting offset of the progressive blur'),
    endOffset: VectorSchema.describe('The ending offset of the progressive blur'),
  }).describe('A progressive blur effect'),
).and(BaseBlurEffectSchema)

export type ProgressiveBlurEffect = typeof ProgressiveBlurEffectSchema.infer

export const BlurEffectSchema = type(NormalBlurEffectSchema).or(ProgressiveBlurEffectSchema)

export type BlurEffect = typeof BlurEffectSchema.infer

export const TextureEffectSchema = type({
  type: type("'TEXTURE'").describe(
    "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
  ),
  visible: type('boolean').describe('Whether the texture effect is visible.'),
  noiseSize: type('number').describe('The size of the texture effect'),
  radius: type('number').describe('The radius of the texture effect'),
  clipToShape: type('boolean').describe('Whether the texture is clipped to the shape'),
}).describe('A texture effect')

export type TextureEffect = typeof TextureEffectSchema.infer

export const BaseNoiseEffectSchema = type({
  type: type("'NOISE'").describe(
    "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
  ),
  color: RGBASchema.describe('The color of the noise effect'),
  visible: type('boolean').describe('Whether the noise effect is visible.'),
  blendMode: BlendModeSchema.describe('Blend mode of the noise effect'),
  noiseSize: type('number').describe('The size of the noise effect'),
  density: type('number').describe('The density of the noise effect'),
}).describe('A noise effect')

export type BaseNoiseEffect = typeof BaseNoiseEffectSchema.infer

export const MonotoneNoiseEffectSchema = type(
  type({
    noiseType: type("'MONOTONE'").describe(
      "The string literal 'MONOTONE' representing the noise type.",
    ),
  }).describe('A monotone noise effect'),
).and(BaseNoiseEffectSchema)

export type MonotoneNoiseEffect = typeof MonotoneNoiseEffectSchema.infer

export const MultitoneNoiseEffectSchema = type(
  type({
    noiseType: type("'MULTITONE'").describe(
      "The string literal 'MULTITONE' representing the noise type.",
    ),
    opacity: type('number').describe('The opacity of the noise effect'),
  }).describe('A multitone noise effect'),
).and(BaseNoiseEffectSchema)

export type MultitoneNoiseEffect = typeof MultitoneNoiseEffectSchema.infer

export const DuotoneNoiseEffectSchema = type(
  type({
    noiseType: type("'DUOTONE'").describe(
      "The string literal 'DUOTONE' representing the noise type.",
    ),
    secondaryColor: RGBASchema.describe('The secondary color of the noise effect'),
  }).describe('A duotone noise effect'),
).and(BaseNoiseEffectSchema)

export type DuotoneNoiseEffect = typeof DuotoneNoiseEffectSchema.infer

export const NoiseEffectSchema = type(
  type(MonotoneNoiseEffectSchema).or(MultitoneNoiseEffectSchema),
).or(DuotoneNoiseEffectSchema)

export type NoiseEffect = typeof NoiseEffectSchema.infer

export const EffectSchema = type(
  type(
    type(
      type(type(DropShadowEffectSchema).and({ type: "'DROP_SHADOW'" })).or(
        type(InnerShadowEffectSchema).and({ type: "'INNER_SHADOW'" }),
      ),
    ).or(type(BlurEffectSchema).and({ type: "'LAYER_BLUR' | 'BACKGROUND_BLUR'" })),
  ).or(type(TextureEffectSchema).and({ type: "'TEXTURE'" })),
).or(type(NoiseEffectSchema).and({ type: "'NOISE'" }))

export type Effect = typeof EffectSchema.infer

export const HasEffectsTraitSchema = type({
  effects: type(EffectSchema)
    .array()
    .describe('An array of effects attached to this node (see effects section for more details)'),
})

export type HasEffectsTrait = typeof HasEffectsTraitSchema.infer

export const HasMaskTraitSchema = type({
  'isMask?': type('boolean').describe('Does this node mask sibling nodes in front of it?'),
  'maskType?': type("'ALPHA' | 'VECTOR' | 'LUMINANCE'").describe(
    "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
  ),
  'isMaskOutline?': type('boolean').describe(
    'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
  ),
})

export type HasMaskTrait = typeof HasMaskTraitSchema.infer

export const EasingTypeSchema = type(
  "'EASE_IN' | 'EASE_OUT' | 'EASE_IN_AND_OUT' | 'LINEAR' | 'EASE_IN_BACK' | 'EASE_OUT_BACK' | 'EASE_IN_AND_OUT_BACK' | 'CUSTOM_CUBIC_BEZIER' | 'GENTLE' | 'QUICK' | 'BOUNCY' | 'SLOW' | 'CUSTOM_SPRING'",
).describe(
  "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
)

export type EasingType = typeof EasingTypeSchema.infer

export const AfterTimeoutTriggerSchema = type({ type: "'AFTER_TIMEOUT'", timeout: 'number' })

export type AfterTimeoutTrigger = typeof AfterTimeoutTriggerSchema.infer

export const OnKeyDownTriggerSchema = type({
  type: "'ON_KEY_DOWN'",
  device: "'KEYBOARD' | 'XBOX_ONE' | 'PS4' | 'SWITCH_PRO' | 'UNKNOWN_CONTROLLER'",
  keyCodes: 'number[]',
})

export type OnKeyDownTrigger = typeof OnKeyDownTriggerSchema.infer

export const OnMediaHitTriggerSchema = type({ type: "'ON_MEDIA_HIT'", mediaHitTime: 'number' })

export type OnMediaHitTrigger = typeof OnMediaHitTriggerSchema.infer

export const TriggerSchema = type(
  type(
    type(
      type(
        type(type({ type: "'ON_CLICK' | 'ON_HOVER' | 'ON_PRESS' | 'ON_DRAG'" })).or(
          AfterTimeoutTriggerSchema,
        ),
      ).or(
        type({
          type: "'MOUSE_ENTER' | 'MOUSE_LEAVE' | 'MOUSE_UP' | 'MOUSE_DOWN'",
          delay: 'number',
          'deprecatedVersion?': type('boolean').describe(
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
          ),
        }),
      ),
    ).or(OnKeyDownTriggerSchema),
  ).or(OnMediaHitTriggerSchema),
)
  .or(type({ type: "'ON_MEDIA_END'" }))
  .describe(
    'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  )

export type Trigger = typeof TriggerSchema.infer

export const OpenURLActionSchema = type({ type: "'URL'", url: 'string' }).describe(
  'An action that opens a URL.',
)

export type OpenURLAction = typeof OpenURLActionSchema.infer

export const UpdateMediaRuntimeActionSchema = type(
  type(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      destinationId: 'string | null',
      mediaAction:
        "'PLAY' | 'PAUSE' | 'TOGGLE_PLAY_PAUSE' | 'MUTE' | 'UNMUTE' | 'TOGGLE_MUTE_UNMUTE'",
    }).describe(
      'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
    ),
  ).or(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      'destinationId?': 'string | null',
      mediaAction: "'SKIP_FORWARD' | 'SKIP_BACKWARD'",
      amountToSkip: 'number',
    }).describe(
      'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
    ),
  ),
)
  .or(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      'destinationId?': 'string | null',
      mediaAction: "'SKIP_TO'",
      newTimestamp: 'number',
    }).describe(
      'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
    ),
  )
  .describe(
    'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  )

export type UpdateMediaRuntimeAction = typeof UpdateMediaRuntimeActionSchema.infer

export const VariableDataTypeSchema = type(
  "'BOOLEAN' | 'FLOAT' | 'STRING' | 'COLOR' | 'VARIABLE_ALIAS' | 'EXPRESSION'",
).describe('Defines the types of data a VariableData object can hold')

export type VariableDataType = typeof VariableDataTypeSchema.infer

export const VariableResolvedDataTypeSchema = type(
  "'BOOLEAN' | 'FLOAT' | 'STRING' | 'COLOR'",
).describe('Defines the types of data a VariableData object can eventually equal')

export type VariableResolvedDataType = typeof VariableResolvedDataTypeSchema.infer

export const RGBSchema = type({
  r: type('number >= 0 & number <= 1').describe('Red channel value, between 0 and 1.'),
  g: type('number >= 0 & number <= 1').describe('Green channel value, between 0 and 1.'),
  b: type('number >= 0 & number <= 1').describe('Blue channel value, between 0 and 1.'),
}).describe('An RGB color')

export type RGB = typeof RGBSchema.infer

export const ExpressionFunctionSchema = type(
  "'ADDITION' | 'SUBTRACTION' | 'MULTIPLICATION' | 'DIVISION' | 'EQUALS' | 'NOT_EQUAL' | 'LESS_THAN' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'GREATER_THAN_OR_EQUAL' | 'AND' | 'OR' | 'VAR_MODE_LOOKUP' | 'NEGATE' | 'NOT'",
).describe('Defines the list of operators available to use in an Expression.')

export type ExpressionFunction = typeof ExpressionFunctionSchema.infer

export const VariableDataSchema = scope({
  VariableDataTypeSchema: VariableDataTypeSchema,
  VariableResolvedDataTypeSchema: VariableResolvedDataTypeSchema,
  RGBSchema: RGBSchema,
  RGBASchema: RGBASchema,
  VariableAliasSchema: VariableAliasSchema,
  ExpressionFunctionSchema: ExpressionFunctionSchema,
  VariableDataSchema: [
    {
      'type?': 'VariableDataTypeSchema',
      'resolvedType?': 'VariableResolvedDataTypeSchema',
      'value?':
        'boolean | number | string | RGBSchema | RGBASchema | VariableAliasSchema | ExpressionSchema',
    },
    '@',
    'A value to set a variable to during prototyping.',
  ],
  ExpressionSchema: [
    { expressionFunction: 'ExpressionFunctionSchema', expressionArguments: 'VariableDataSchema[]' },
    '@',
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  ],
}).export().VariableDataSchema

export type VariableData = typeof VariableDataSchema.infer

export const ExpressionSchema = scope({
  VariableDataTypeSchema: VariableDataTypeSchema,
  VariableResolvedDataTypeSchema: VariableResolvedDataTypeSchema,
  RGBSchema: RGBSchema,
  RGBASchema: RGBASchema,
  VariableAliasSchema: VariableAliasSchema,
  ExpressionFunctionSchema: ExpressionFunctionSchema,
  VariableDataSchema: [
    {
      'type?': 'VariableDataTypeSchema',
      'resolvedType?': 'VariableResolvedDataTypeSchema',
      'value?':
        'boolean | number | string | RGBSchema | RGBASchema | VariableAliasSchema | ExpressionSchema',
    },
    '@',
    'A value to set a variable to during prototyping.',
  ],
  ExpressionSchema: [
    { expressionFunction: 'ExpressionFunctionSchema', expressionArguments: 'VariableDataSchema[]' },
    '@',
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  ],
}).export().ExpressionSchema

export type Expression = typeof ExpressionSchema.infer

export const SetVariableActionSchema = type({
  type: "'SET_VARIABLE'",
  variableId: 'string | null',
  'variableValue?': VariableDataSchema,
}).describe('Sets a variable to a specific value.')

export type SetVariableAction = typeof SetVariableActionSchema.infer

export const SetVariableModeActionSchema = type({
  type: "'SET_VARIABLE_MODE'",
  'variableCollectionId?': 'string | null',
  'variableModeId?': 'string | null',
  variableId: 'unknown',
  variableMode: 'unknown',
}).describe('Sets a variable to a specific mode.')

export type SetVariableModeAction = typeof SetVariableModeActionSchema.infer

export const NavigationSchema = type(
  "'NAVIGATE' | 'SWAP' | 'OVERLAY' | 'SCROLL_TO' | 'CHANGE_TO'",
).describe(
  'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
)

export type Navigation = typeof NavigationSchema.infer

export const EasingSchema = type({
  type: EasingTypeSchema.describe('The type of easing curve.'),
  'easingFunctionCubicBezier?': type({
    x1: type('number').describe('The x component of the first control point.'),
    y1: type('number').describe('The y component of the first control point.'),
    x2: type('number').describe('The x component of the second control point.'),
    y2: type('number').describe('The y component of the second control point.'),
  }).describe('A cubic bezier curve that defines the easing.'),
  'easingFunctionSpring?': type({
    mass: 'number',
    stiffness: 'number',
    damping: 'number',
  }).describe('A spring function that defines the easing.'),
}).describe('Describes an easing curve.')

export type Easing = typeof EasingSchema.infer

export const SimpleTransitionSchema = type({
  type: "'DISSOLVE' | 'SMART_ANIMATE' | 'SCROLL_ANIMATE'",
  duration: type('number').describe('The duration of the transition in milliseconds.'),
  easing: EasingSchema.describe('The easing curve of the transition.'),
}).describe('Describes an animation used when navigating in a prototype.')

export type SimpleTransition = typeof SimpleTransitionSchema.infer

export const DirectionalTransitionSchema = type({
  type: "'MOVE_IN' | 'MOVE_OUT' | 'PUSH' | 'SLIDE_IN' | 'SLIDE_OUT'",
  direction: "'LEFT' | 'RIGHT' | 'TOP' | 'BOTTOM'",
  duration: type('number').describe('The duration of the transition in milliseconds.'),
  easing: EasingSchema.describe('The easing curve of the transition.'),
  'matchLayers?': type('boolean').describe(
    'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
  ),
}).describe('Describes an animation used when navigating in a prototype.')

export type DirectionalTransition = typeof DirectionalTransitionSchema.infer

export const TransitionSchema = type(SimpleTransitionSchema).or(DirectionalTransitionSchema)

export type Transition = typeof TransitionSchema.infer

export const NodeActionSchema = type({
  type: "'NODE'",
  destinationId: 'string | null',
  navigation: NavigationSchema,
  transition: type(TransitionSchema).or('null'),
  'preserveScrollPosition?': type('boolean').describe(
    'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
  ),
  'overlayRelativePosition?': VectorSchema.describe(
    'Applicable only when `navigation` is `"OVERLAY"` and the destination is a frame with `overlayPosition` equal to `"MANUAL"`. This value represents the offset by which the overlay is opened relative to this node.',
  ),
  'resetVideoPosition?': type('boolean').describe(
    'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
  ),
  'resetScrollPosition?': type('boolean').describe(
    'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
  ),
  'resetInteractiveComponents?': type('boolean').describe(
    'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
  ),
}).describe('An action that navigates to a specific node in the Figma viewer.')

export type NodeAction = typeof NodeActionSchema.infer

export const ActionSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ActionSchema

export type Action = typeof ActionSchema.infer

export const ConditionalActionSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ConditionalActionSchema

export type ConditionalAction = typeof ConditionalActionSchema.infer

export const ConditionalBlockSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ConditionalBlockSchema

export type ConditionalBlock = typeof ConditionalBlockSchema.infer

export const InteractionSchema = type({
  trigger: type(TriggerSchema)
    .or('null')
    .describe('The user event that initiates the interaction.'),
  'actions?': type(ActionSchema)
    .array()
    .describe('The actions that are performed when the trigger is activated.'),
}).describe('An interaction in the Figma viewer, containing a trigger and one or more actions.')

export type Interaction = typeof InteractionSchema.infer

export const TransitionSourceTraitSchema = type({
  'transitionNodeID?': type('string').describe('Node ID of node to transition to in prototyping'),
  'transitionDuration?': type('number').describe(
    'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
  ),
  'transitionEasing?': EasingTypeSchema.describe(
    'The easing curve used in the prototyping transition on this node.',
  ),
  'interactions?': type(
    InteractionSchema.describe(
      'An array of the interactions on this node, each containing a trigger and one or more actions.',
    ),
  ).array(),
})

export type TransitionSourceTrait = typeof TransitionSourceTraitSchema.infer

export const LayoutGridSchema = type({
  pattern: type("'COLUMNS' | 'ROWS' | 'GRID'").describe(
    'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
  ),
  sectionSize: type('number').describe(
    'Width of column grid or height of row grid or square grid spacing.',
  ),
  visible: type('boolean').describe('Is the grid currently visible?'),
  color: RGBASchema.describe('Color of the grid'),
  alignment: type("'MIN' | 'MAX' | 'STRETCH' | 'CENTER'").describe(
    'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
  ),
  gutterSize: type('number').describe('Spacing in between columns and rows'),
  offset: type('number').describe('Spacing before the first column or row'),
  count: type('number').describe('Number of columns or rows'),
  'boundVariables?': type({
    'gutterSize?': VariableAliasSchema,
    'numSections?': VariableAliasSchema,
    'sectionSize?': VariableAliasSchema,
    'offset?': VariableAliasSchema,
  }).describe('The variables bound to a particular field on this layout grid'),
}).describe('Guides to align and place objects within a frames.')

export type LayoutGrid = typeof LayoutGridSchema.infer

export const HasFramePropertiesTraitSchema = type({
  clipsContent: type('boolean').describe(
    'Whether or not this node clip content outside of its bounds',
  ),
  'background?': type(PaintSchema)
    .array()
    .describe(
      'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
    ),
  'backgroundColor?': RGBASchema.describe(
    'Background color of the node. This is deprecated, as frames now support more than a solid color as a background. Please use the `fills` field instead.',
  ),
  'layoutGrids?': type(LayoutGridSchema)
    .array()
    .describe(
      'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
    ),
  'overflowDirection?': type(
    "'HORIZONTAL_SCROLLING' | 'VERTICAL_SCROLLING' | 'HORIZONTAL_AND_VERTICAL_SCROLLING' | 'NONE'",
  ).describe('Whether a node has primary axis scrolling, horizontal or vertical.'),
  'layoutMode?': type("'NONE' | 'HORIZONTAL' | 'VERTICAL' | 'GRID'").describe(
    'Whether this layer uses auto-layout to position its children.',
  ),
  'primaryAxisSizingMode?': type("'FIXED' | 'AUTO'").describe(
    'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
  ),
  'counterAxisSizingMode?': type("'FIXED' | 'AUTO'").describe(
    'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
  ),
  'primaryAxisAlignItems?': type("'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'").describe(
    "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
  ),
  'counterAxisAlignItems?': type("'MIN' | 'CENTER' | 'MAX' | 'BASELINE'").describe(
    "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
  ),
  'paddingLeft?': type('number').describe(
    'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingRight?': type('number').describe(
    'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingTop?': type('number').describe(
    'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingBottom?': type('number').describe(
    'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'itemSpacing?': type('number').describe(
    'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
  ),
  'itemReverseZIndex?': type('boolean').describe(
    'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
  ),
  'strokesIncludedInLayout?': type('boolean').describe(
    'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
  ),
  'layoutWrap?': type("'NO_WRAP' | 'WRAP'").describe(
    'Whether this auto-layout frame has wrapping enabled.',
  ),
  'counterAxisSpacing?': type('number').describe(
    'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
  ),
  'counterAxisAlignContent?': type("'AUTO' | 'SPACE_BETWEEN'").describe(
    'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
  ),
})

export type HasFramePropertiesTrait = typeof HasFramePropertiesTraitSchema.infer

export const CornerTraitSchema = type({
  'cornerRadius?': type('number').describe(
    'Radius of each corner if a single radius is set for all corners',
  ),
  'cornerSmoothing?': type('number').describe(
    'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
  ),
  'rectangleCornerRadii?': type('number[]')
    .and(type('unknown[] == 4'))
    .describe(
      'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
    ),
})

export type CornerTrait = typeof CornerTraitSchema.infer

export const StrokeWeightsSchema = type({
  top: type('number').describe('The top stroke weight.'),
  right: type('number').describe('The right stroke weight.'),
  bottom: type('number').describe('The bottom stroke weight.'),
  left: type('number').describe('The left stroke weight.'),
}).describe('Individual stroke weights')

export type StrokeWeights = typeof StrokeWeightsSchema.infer

export const IndividualStrokesTraitSchema = type({
  'individualStrokeWeights?': StrokeWeightsSchema.describe(
    'An object including the top, bottom, left, and right stroke weights. Only returned if individual stroke weights are used.',
  ),
})

export type IndividualStrokesTrait = typeof IndividualStrokesTraitSchema.infer

export const VariableWidthStrokesTraitSchema = type({})

export type VariableWidthStrokesTrait = typeof VariableWidthStrokesTraitSchema.infer

export const ComplexStrokesTraitSchema = type({})

export type ComplexStrokesTrait = typeof ComplexStrokesTraitSchema.infer

export const DevStatusTraitSchema = type({
  'devStatus?': type({
    type: "'NONE' | 'READY_FOR_DEV' | 'COMPLETED'",
    'description?': type('string').describe(
      'An optional field where the designer can add more information about the design and what has changed.',
    ),
  }).describe(
    'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
  ),
})

export type DevStatusTrait = typeof DevStatusTraitSchema.infer

export const AnnotationsTraitSchema = type({})

export type AnnotationsTrait = typeof AnnotationsTraitSchema.infer

export const ComponentPropertyTypeSchema = type(
  "'BOOLEAN' | 'INSTANCE_SWAP' | 'TEXT' | 'VARIANT' | 'SLOT'",
).describe('Component property type.')

export type ComponentPropertyType = typeof ComponentPropertyTypeSchema.infer

export const SlotContentIdSchema = type({
  guid: type({ sessionID: 'number.integer', localID: 'number.integer' }).describe(
    'Identifier for the slot content.',
  ),
}).describe('Identifier for the content of a slot component property.')

export type SlotContentId = typeof SlotContentIdSchema.infer

export const InstanceSwapPreferredValueSchema = type({
  type: type("'COMPONENT' | 'COMPONENT_SET'").describe('Type of node for this preferred value.'),
  key: type('string').describe('Key of this component or component set.'),
}).describe('Instance swap preferred value.')

export type InstanceSwapPreferredValue = typeof InstanceSwapPreferredValueSchema.infer

export const SlotSettingsSchema = type({
  'stretchChildOnInsert?': type('boolean').describe(
    'Whether layers inserted into the slot fill its counter axis.',
  ),
  'displayEmptyByDefault?': type('boolean').describe('Whether an empty slot is shown by default.'),
  'minChildren?': type('number.integer >= 0 | null').describe(
    'Minimum number of children allowed in the slot. null means no minimum.',
  ),
  'maxChildren?': type('number.integer >= 0 | null').describe(
    'Maximum number of children allowed in the slot. null means no maximum.',
  ),
  'allowPreferredValuesOnly?': type('boolean').describe(
    'Whether slot contents are limited to preferred values.',
  ),
}).describe('Slot-specific configuration for a SLOT component property.')

export type SlotSettings = typeof SlotSettingsSchema.infer

export const ComponentPropertyDefinitionSchema = type({
  type: ComponentPropertyTypeSchema.describe('Type of this component property.'),
  defaultValue: type(type('boolean').or('string'))
    .or(SlotContentIdSchema)
    .describe('Initial value of this property for instances.'),
  'variantOptions?': type('string[]').describe(
    'All possible values for this property. Only exists on VARIANT properties.',
  ),
  'preferredValues?': type(InstanceSwapPreferredValueSchema)
    .array()
    .describe(
      'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    ),
  'slotSettings?': SlotSettingsSchema.describe('Settings for a SLOT property.'),
}).describe('A property of a component.')

export type ComponentPropertyDefinition = typeof ComponentPropertyDefinitionSchema.infer

export const ComponentPropertiesTraitSchema = type({
  'componentPropertyDefinitions?': type({ '[string]': ComponentPropertyDefinitionSchema }).describe(
    'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
  ),
})

export type ComponentPropertiesTrait = typeof ComponentPropertiesTraitSchema.infer

export const ConnectorEndpointSchema = type(
  type({
    'endpointNodeId?': type('string').describe('Node ID that this endpoint attaches to.'),
    'position?': VectorSchema.describe('The position of the endpoint relative to the node.'),
  }),
)
  .or(
    type({
      'endpointNodeId?': type('string').describe('Node ID that this endpoint attaches to.'),
      'magnet?': type("'AUTO' | 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'").describe(
        'The magnet type is a string enum.',
      ),
    }),
  )
  .describe('Stores canvas location for a connector start/end point.')

export type ConnectorEndpoint = typeof ConnectorEndpointSchema.infer

export const ConnectorLineTypeSchema = type("'STRAIGHT' | 'ELBOWED' | 'CURVED'").describe(
  'Connector line type.',
)

export type ConnectorLineType = typeof ConnectorLineTypeSchema.infer

export const ConnectorTextBackgroundSchema = type(CornerTraitSchema).and(MinimalFillsTraitSchema)

export type ConnectorTextBackground = typeof ConnectorTextBackgroundSchema.infer

export const HasTextSublayerTraitSchema = type({
  characters: type('string').describe('Text contained within a text box.'),
})

export type HasTextSublayerTrait = typeof HasTextSublayerTraitSchema.infer

export const ConnectorNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type({
                type: type("'CONNECTOR'").describe(
                  'The type of this node, represented by the string literal "CONNECTOR"',
                ),
                connectorStart: ConnectorEndpointSchema.describe(
                  'The starting point of the connector.',
                ),
                connectorEnd: ConnectorEndpointSchema.describe(
                  'The ending point of the connector.',
                ),
                connectorStartStrokeCap: type(
                  "'NONE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED'",
                ).describe('A string enum describing the end cap of the start of the connector.'),
                connectorEndStrokeCap: type(
                  "'NONE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED'",
                ).describe('A string enum describing the end cap of the end of the connector.'),
                connectorLineType: ConnectorLineTypeSchema.describe('Connector line type.'),
                'textBackground?': ConnectorTextBackgroundSchema.describe(
                  'Connector text background.',
                ),
              }),
            ).and(IsLayerTraitSchema),
          ).and(HasLayoutTraitSchema),
        ).and(HasBlendModeAndOpacityTraitSchema),
      ).and(HasEffectsTraitSchema),
    ).and(HasExportSettingsTraitSchema),
  ).and(HasTextSublayerTraitSchema),
).and(MinimalStrokesTraitSchema)

export type ConnectorNode = typeof ConnectorNodeSchema.infer

export const ArcDataSchema = type({
  startingAngle: type('number').describe('Start of the sweep in radians.'),
  endingAngle: type('number').describe('End of the sweep in radians.'),
  innerRadius: type('number >= 0 & number <= 1').describe('Inner radius value between 0 and 1'),
}).describe(
  'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
)

export type ArcData = typeof ArcDataSchema.infer

export const DefaultShapeTraitsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(IsLayerTraitSchema).and(HasBlendModeAndOpacityTraitSchema)).and(
                HasLayoutTraitSchema,
              ),
            ).and(HasGeometryTraitSchema),
          ).and(HasExportSettingsTraitSchema),
        ).and(HasEffectsTraitSchema),
      ).and(HasMaskTraitSchema),
    ).and(TransitionSourceTraitSchema),
  ).and(VariableWidthStrokesTraitSchema),
).and(ComplexStrokesTraitSchema)

export type DefaultShapeTraits = typeof DefaultShapeTraitsSchema.infer

export const EllipseNodeSchema = type(
  type(
    type({
      type: type("'ELLIPSE'").describe(
        'The type of this node, represented by the string literal "ELLIPSE"',
      ),
      arcData: ArcDataSchema,
    }),
  ).and(DefaultShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type EllipseNode = typeof EllipseNodeSchema.infer

export const EmbedNodeSchema = type(
  type(
    type({
      type: type("'EMBED'").describe(
        'The type of this node, represented by the string literal "EMBED"',
      ),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type EmbedNode = typeof EmbedNodeSchema.infer

export const ComponentPropertySchema = type({
  type: ComponentPropertyTypeSchema.describe('Type of this component property.'),
  value: type(type('boolean').or('string'))
    .or(SlotContentIdSchema)
    .describe('Value of the property for this component instance.'),
  'preferredValues?': type(InstanceSwapPreferredValueSchema)
    .array()
    .describe(
      'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    ),
  'boundVariables?': type({ 'value?': VariableAliasSchema }).describe(
    'The variables bound to a particular field on this component property',
  ),
}).describe('A property of a component.')

export type ComponentProperty = typeof ComponentPropertySchema.infer

export const OverridesSchema = type({
  id: type('string').describe('A unique ID for a node.'),
  overriddenFields: type('string[]').describe('An array of properties.'),
}).describe('Fields directly overridden on an instance. Inherited overrides are not included.')

export type Overrides = typeof OverridesSchema.infer

export const LineNodeSchema = type(
  type(
    type({
      type: type("'LINE'").describe(
        'The type of this node, represented by the string literal "LINE"',
      ),
    }),
  ).and(DefaultShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type LineNode = typeof LineNodeSchema.infer

export const LinkUnfurlNodeSchema = type(
  type(
    type({
      type: type("'LINK_UNFURL'").describe(
        'The type of this node, represented by the string literal "LINK_UNFURL"',
      ),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type LinkUnfurlNode = typeof LinkUnfurlNodeSchema.infer

export const RectangularShapeTraitsSchema = type(
  type(type(DefaultShapeTraitsSchema).and(CornerTraitSchema)).and(IndividualStrokesTraitSchema),
).and(AnnotationsTraitSchema)

export type RectangularShapeTraits = typeof RectangularShapeTraitsSchema.infer

export const RectangleNodeSchema = type(
  type({
    type: type("'RECTANGLE'").describe(
      'The type of this node, represented by the string literal "RECTANGLE"',
    ),
  }),
).and(RectangularShapeTraitsSchema)

export type RectangleNode = typeof RectangleNodeSchema.infer

export const CornerRadiusShapeTraitsSchema = type(DefaultShapeTraitsSchema).and(CornerTraitSchema)

export type CornerRadiusShapeTraits = typeof CornerRadiusShapeTraitsSchema.infer

export const RegularPolygonNodeSchema = type(
  type(
    type({
      type: type("'REGULAR_POLYGON'").describe(
        'The type of this node, represented by the string literal "REGULAR_POLYGON"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type RegularPolygonNode = typeof RegularPolygonNodeSchema.infer

export const ShapeTypeSchema = type
  .enumerated(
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
  )
  .describe('Geometric shape type.')

export type ShapeType = typeof ShapeTypeSchema.infer

export const ShapeWithTextNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      type: type("'SHAPE_WITH_TEXT'").describe(
                        'The type of this node, represented by the string literal "SHAPE_WITH_TEXT"',
                      ),
                      shapeType: ShapeTypeSchema.describe(
                        'Geometric shape type. Most shape types have the same name as their tooltip but there are a few exceptions. ENG_DATABASE: Cylinder, ENG_QUEUE: Horizontal cylinder, ENG_FILE: File, ENG_FOLDER: Folder.',
                      ),
                    }),
                  ).and(IsLayerTraitSchema),
                ).and(HasLayoutTraitSchema),
              ).and(HasBlendModeAndOpacityTraitSchema),
            ).and(MinimalFillsTraitSchema),
          ).and(HasMaskTraitSchema),
        ).and(HasEffectsTraitSchema),
      ).and(HasExportSettingsTraitSchema),
    ).and(HasTextSublayerTraitSchema),
  ).and(CornerTraitSchema),
).and(MinimalStrokesTraitSchema)

export type ShapeWithTextNode = typeof ShapeWithTextNodeSchema.infer

export const SliceNodeSchema = type(
  type({
    type: type("'SLICE'").describe(
      'The type of this node, represented by the string literal "SLICE"',
    ),
  }),
).and(IsLayerTraitSchema)

export type SliceNode = typeof SliceNodeSchema.infer

export const StarNodeSchema = type(
  type(
    type({
      type: type("'STAR'").describe(
        'The type of this node, represented by the string literal "STAR"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type StarNode = typeof StarNodeSchema.infer

export const StickyNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  type: type("'STICKY'").describe(
                    'The type of this node, represented by the string literal "STICKY"',
                  ),
                  'authorVisible?': type('boolean').describe('If true, author name is visible.'),
                }),
              ).and(IsLayerTraitSchema),
            ).and(HasLayoutTraitSchema),
          ).and(HasBlendModeAndOpacityTraitSchema),
        ).and(MinimalFillsTraitSchema),
      ).and(HasMaskTraitSchema),
    ).and(HasEffectsTraitSchema),
  ).and(HasExportSettingsTraitSchema),
).and(HasTextSublayerTraitSchema)

export type StickyNode = typeof StickyNodeSchema.infer

export const TableCellNodeSchema = type(
  type(
    type(
      type(
        type({
          type: type("'TABLE_CELL'").describe(
            'The type of this node, represented by the string literal "TABLE_CELL"',
          ),
        }),
      ).and(IsLayerTraitSchema),
    ).and(MinimalFillsTraitSchema),
  ).and(HasLayoutTraitSchema),
).and(HasTextSublayerTraitSchema)

export type TableCellNode = typeof TableCellNodeSchema.infer

export const HyperlinkSchema = type({
  type: type("'URL' | 'NODE'").describe('The type of hyperlink. Can be either `URL` or `NODE`.'),
  'url?': type('string').describe('The URL that the hyperlink points to, if `type` is `URL`.'),
  'nodeID?': type('string').describe(
    'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
  ),
}).describe('A link to either a URL or another frame (node) in the document.')

export type Hyperlink = typeof HyperlinkSchema.infer

export const BaseTypeStyleSchema = type({
  'fontFamily?': type('string').describe('Font family of text (standard name).'),
  'fontPostScriptName?': type('string | null').describe('PostScript font name.'),
  'fontStyle?': type('string').describe(
    'Describes visual weight or emphasis, such as Bold or Italic.',
  ),
  'italic?': type('boolean').describe('Whether or not text is italicized.'),
  'fontWeight?': type('number').describe('Numeric font weight.'),
  'fontSize?': type('number').describe('Font size in px.'),
  'textCase?': type(
    "'ORIGINAL' | 'UPPER' | 'LOWER' | 'TITLE' | 'SMALL_CAPS' | 'SMALL_CAPS_FORCED'",
  ).describe('Text casing applied to the node, default is the original casing.'),
  'textAlignHorizontal?': type("'LEFT' | 'RIGHT' | 'CENTER' | 'JUSTIFIED'").describe(
    'Horizontal text alignment as string enum.',
  ),
  'textAlignVertical?': type("'TOP' | 'CENTER' | 'BOTTOM'").describe(
    'Vertical text alignment as string enum.',
  ),
  'letterSpacing?': type('number').describe('Space between characters in px.'),
  'fills?': type(PaintSchema)
    .array()
    .describe('An array of fill paints applied to the characters.'),
  'hyperlink?': HyperlinkSchema.describe('Link to a URL or frame.'),
  'opentypeFlags?': type({ '[string]': 'number' }).describe(
    "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
  ),
  'semanticWeight?': type("'BOLD' | 'NORMAL'").describe(
    'Indicates how the font weight was overridden when there is a text style override.',
  ),
  'semanticItalic?': type("'ITALIC' | 'NORMAL'").describe(
    'Indicates how the font style was overridden when there is a text style override.',
  ),
})

export type BaseTypeStyle = typeof BaseTypeStyleSchema.infer

export const TypeStyleSchema = type(
  type({
    'paragraphSpacing?': type('number').describe(
      'Space between paragraphs in px, 0 if not present.',
    ),
    'paragraphIndent?': type('number').describe('Paragraph indentation in px, 0 if not present.'),
    'listSpacing?': type('number').describe('Space between list items in px, 0 if not present.'),
    'textDecoration?': type("'NONE' | 'STRIKETHROUGH' | 'UNDERLINE'").describe(
      'Text decoration applied to the node, default is none.',
    ),
    'fontVariantPosition?': type("'NORMAL' | 'SUPER' | 'SUB'").describe(
      'Whether the text is formatted as superscript or subscript.',
    ),
    'textAutoResize?': type("'NONE' | 'WIDTH_AND_HEIGHT' | 'HEIGHT' | 'TRUNCATE'").describe(
      'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
    ),
    'textTruncation?': type("'DISABLED' | 'ENDING'").describe(
      'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
    ),
    'maxLines?': type('number').describe(
      'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
    ),
    'lineHeightPx?': type('number').describe('Line height in px.'),
    'lineHeightPercent?': type('number').describe(
      'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
    ),
    'lineHeightPercentFontSize?': type('number').describe(
      'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
    ),
    'lineHeightUnit?': type("'PIXELS' | 'FONT_SIZE_%' | 'INTRINSIC_%'").describe(
      'The unit of the line height value specified by the user.',
    ),
    'isOverrideOverTextStyle?': type('boolean').describe(
      'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
    ),
    'boundVariables?': type({
      'fontFamily?': VariableAliasSchema,
      'fontSize?': VariableAliasSchema,
      'fontStyle?': VariableAliasSchema,
      'fontWeight?': VariableAliasSchema,
      'letterSpacing?': VariableAliasSchema,
      'lineHeight?': VariableAliasSchema,
      'paragraphSpacing?': VariableAliasSchema,
      'paragraphIndent?': VariableAliasSchema,
    }).describe('The variables bound to a particular field on this style'),
  }).describe('Metadata for character formatting.'),
).and(BaseTypeStyleSchema)

export type TypeStyle = typeof TypeStyleSchema.infer

export const TypePropertiesTraitSchema = type({
  characters: type('string').describe('The raw characters in the text node.'),
  style: TypeStyleSchema.describe('Style of text including font family and weight.'),
  characterStyleOverrides: type('number[]').describe(
    "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  ),
  'layoutVersion?': type('number').describe(
    'Internal property, preserved for backward compatibility. Avoid using this value.',
  ),
  styleOverrideTable: type({ '[string]': TypeStyleSchema }).describe(
    'Map from ID to TypeStyle for looking up style overrides.',
  ),
  lineTypes: type("'NONE' | 'ORDERED' | 'UNORDERED'")
    .array()
    .describe(
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
    ),
  lineIndentations: type('number[]').describe(
    'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
  ),
})

export type TypePropertiesTrait = typeof TypePropertiesTraitSchema.infer

export const TextNodeSchema = type(
  type(
    type(
      type({
        type: type("'TEXT'").describe(
          'The type of this node, represented by the string literal "TEXT"',
        ),
      }),
    ).and(DefaultShapeTraitsSchema),
  ).and(TypePropertiesTraitSchema),
).and(AnnotationsTraitSchema)

export type TextNode = typeof TextNodeSchema.infer

export const TextPathTypeStyleSchema = type(
  type({
    'isOverrideOverTextStyle?': type('boolean').describe(
      'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
    ),
    'boundVariables?': type({
      'fontFamily?': VariableAliasSchema,
      'fontSize?': VariableAliasSchema,
      'fontStyle?': VariableAliasSchema,
      'fontWeight?': VariableAliasSchema,
      'letterSpacing?': VariableAliasSchema,
    }).describe('The variables bound to a particular field on this style'),
  }).describe('Metadata for character formatting for styles used in text paths.'),
).and(BaseTypeStyleSchema)

export type TextPathTypeStyle = typeof TextPathTypeStyleSchema.infer

export const TextPathPropertiesTraitSchema = type({
  characters: type('string').describe('The raw characters in the text path node.'),
  style: TextPathTypeStyleSchema.describe('Style of text including font family and weight.'),
  characterStyleOverrides: type('number[]').describe(
    "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  ),
  'layoutVersion?': type('number').describe(
    'Internal property, preserved for backward compatibility. Avoid using this value.',
  ),
  styleOverrideTable: type({ '[string]': TextPathTypeStyleSchema }).describe(
    'Map from ID to TextPathTypeStyle for looking up style overrides.',
  ),
  textPathStartData: 'unknown',
})

export type TextPathPropertiesTrait = typeof TextPathPropertiesTraitSchema.infer

export const TextPathNodeSchema = type(
  type(
    type({
      type: type("'TEXT_PATH'").describe(
        'The type of this node, represented by the string literal "TEXT_PATH"',
      ),
    }),
  ).and(DefaultShapeTraitsSchema),
).and(TextPathPropertiesTraitSchema)

export type TextPathNode = typeof TextPathNodeSchema.infer

export const TransformModifiersTraitSchema = type({})

export type TransformModifiersTrait = typeof TransformModifiersTraitSchema.infer

export const VectorNodeSchema = type(
  type(
    type({
      type: type("'VECTOR'").describe(
        'The type of this node, represented by the string literal "VECTOR"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type VectorNode = typeof VectorNodeSchema.infer

export const WashiTapeNodeSchema = type(
  type({
    type: type("'WASHI_TAPE'").describe(
      'The type of this node, represented by the string literal "WASHI_TAPE"',
    ),
  }),
).and(DefaultShapeTraitsSchema)

export type WashiTapeNode = typeof WashiTapeNodeSchema.infer

export const HasChildrenTraitSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().HasChildrenTraitSchema

export type HasChildrenTrait = typeof HasChildrenTraitSchema.infer

export const SubcanvasNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().SubcanvasNodeSchema

export type SubcanvasNode = typeof SubcanvasNodeSchema.infer

export const BooleanOperationNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().BooleanOperationNodeSchema

export type BooleanOperationNode = typeof BooleanOperationNodeSchema.infer

export const ComponentNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().ComponentNodeSchema

export type ComponentNode = typeof ComponentNodeSchema.infer

export const FrameTraitsSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().FrameTraitsSchema

export type FrameTraits = typeof FrameTraitsSchema.infer

export const ComponentSetNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().ComponentSetNodeSchema

export type ComponentSetNode = typeof ComponentSetNodeSchema.infer

export const FrameNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().FrameNodeSchema

export type FrameNode = typeof FrameNodeSchema.infer

export const GroupNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().GroupNodeSchema

export type GroupNode = typeof GroupNodeSchema.infer

export const InstanceNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().InstanceNodeSchema

export type InstanceNode = typeof InstanceNodeSchema.infer

export const SectionNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().SectionNodeSchema

export type SectionNode = typeof SectionNodeSchema.infer

export const TableNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().TableNodeSchema

export type TableNode = typeof TableNodeSchema.infer

export const TransformGroupNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().TransformGroupNodeSchema

export type TransformGroupNode = typeof TransformGroupNodeSchema.infer

export const WidgetNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().WidgetNodeSchema

export type WidgetNode = typeof WidgetNodeSchema.infer

export const FlowStartingPointSchema = type({
  nodeId: type('string').describe('Unique identifier specifying the frame.'),
  name: type('string').describe('Name of flow.'),
}).describe('A flow starting point used when launching a prototype to enter Presentation view.')

export type FlowStartingPoint = typeof FlowStartingPointSchema.infer

export const SizeSchema = type({
  width: type('number').describe('The width of a size.'),
  height: type('number').describe('the height of a size.'),
}).describe('A width and a height.')

export type Size = typeof SizeSchema.infer

export const PrototypeDeviceSchema = type({
  type: "'NONE' | 'PRESET' | 'CUSTOM' | 'PRESENTATION'",
  'size?': SizeSchema,
  'presetIdentifier?': 'string',
  rotation: "'NONE' | 'CCW_90'",
}).describe('The device used to view a prototype.')

export type PrototypeDevice = typeof PrototypeDeviceSchema.infer

export const MeasurementStartEndSchema = type({
  nodeId: 'string',
  side: "'TOP' | 'RIGHT' | 'BOTTOM' | 'LEFT'",
}).describe('The node and side a measurement is pinned to')

export type MeasurementStartEnd = typeof MeasurementStartEndSchema.infer

export const MeasurementOffsetInnerSchema = type({ type: "'INNER'", relative: 'number' }).describe(
  'Measurement offset relative to the inside of the start node',
)

export type MeasurementOffsetInner = typeof MeasurementOffsetInnerSchema.infer

export const MeasurementOffsetOuterSchema = type({ type: "'OUTER'", fixed: 'number' }).describe(
  'Measurement offset relative to the outside of the start node',
)

export type MeasurementOffsetOuter = typeof MeasurementOffsetOuterSchema.infer

export const MeasurementSchema = type({
  id: 'string',
  start: MeasurementStartEndSchema,
  end: MeasurementStartEndSchema,
  offset: type(MeasurementOffsetInnerSchema).or(MeasurementOffsetOuterSchema),
  'freeText?': type('string').describe(
    'When manually overridden, the displayed value of the measurement',
  ),
}).describe('A pinned distance between two nodes in Dev Mode')

export type Measurement = typeof MeasurementSchema.infer

export const CanvasNodeSchema = type(
  type(
    type({
      type: "'CANVAS'",
      children: type(SubcanvasNodeSchema).array(),
      backgroundColor: RGBASchema.describe('Background color of the canvas.'),
      prototypeStartNodeID: type('string | null').describe(
        'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
      ),
      flowStartingPoints: type(FlowStartingPointSchema)
        .array()
        .describe(
          'An array of flow starting points sorted by its position in the prototype settings panel.',
        ),
      prototypeDevice: PrototypeDeviceSchema.describe('The device used to view a prototype.'),
      'prototypeBackgrounds?': type(RGBASchema)
        .array()
        .describe(
          'The background color of the prototype (currently only supports a single solid color paint).',
        ),
      'measurements?': type(MeasurementSchema).array(),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type CanvasNode = typeof CanvasNodeSchema.infer

export const DocumentNodeSchema = type(
  type({ type: "'DOCUMENT'", children: type(CanvasNodeSchema).array() }),
).and(IsLayerTraitSchema)

export type DocumentNode = typeof DocumentNodeSchema.infer

export const NodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(BooleanOperationNodeSchema).and({
                                                        type: "'BOOLEAN_OPERATION'",
                                                      }),
                                                    ).or(
                                                      type(ComponentNodeSchema).and({
                                                        type: "'COMPONENT'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(ComponentSetNodeSchema).and({
                                                      type: "'COMPONENT_SET'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(ConnectorNodeSchema).and({
                                                    type: "'CONNECTOR'",
                                                  }),
                                                ),
                                              ).or(
                                                type(EllipseNodeSchema).and({ type: "'ELLIPSE'" }),
                                              ),
                                            ).or(type(EmbedNodeSchema).and({ type: "'EMBED'" })),
                                          ).or(type(FrameNodeSchema).and({ type: "'FRAME'" })),
                                        ).or(type(GroupNodeSchema).and({ type: "'GROUP'" })),
                                      ).or(type(InstanceNodeSchema).and({ type: "'INSTANCE'" })),
                                    ).or(type(LineNodeSchema).and({ type: "'LINE'" })),
                                  ).or(type(LinkUnfurlNodeSchema).and({ type: "'LINK_UNFURL'" })),
                                ).or(type(RectangleNodeSchema).and({ type: "'RECTANGLE'" })),
                              ).or(
                                type(RegularPolygonNodeSchema).and({ type: "'REGULAR_POLYGON'" }),
                              ),
                            ).or(type(SectionNodeSchema).and({ type: "'SECTION'" })),
                          ).or(type(ShapeWithTextNodeSchema).and({ type: "'SHAPE_WITH_TEXT'" })),
                        ).or(type(SliceNodeSchema).and({ type: "'SLICE'" })),
                      ).or(type(StarNodeSchema).and({ type: "'STAR'" })),
                    ).or(type(StickyNodeSchema).and({ type: "'STICKY'" })),
                  ).or(type(TableNodeSchema).and({ type: "'TABLE'" })),
                ).or(type(TableCellNodeSchema).and({ type: "'TABLE_CELL'" })),
              ).or(type(TextNodeSchema).and({ type: "'TEXT'" })),
            ).or(type(TextPathNodeSchema).and({ type: "'TEXT_PATH'" })),
          ).or(type(TransformGroupNodeSchema).and({ type: "'TRANSFORM_GROUP'" })),
        ).or(type(VectorNodeSchema).and({ type: "'VECTOR'" })),
      ).or(type(WashiTapeNodeSchema).and({ type: "'WASHI_TAPE'" })),
    ).or(type(WidgetNodeSchema).and({ type: "'WIDGET'" })),
  ).or(type(DocumentNodeSchema).and({ type: "'DOCUMENT'" })),
).or(type(CanvasNodeSchema).and({ type: "'CANVAS'" }))

export type Node = typeof NodeSchema.infer

export const StyleTypeSchema = type("'FILL' | 'TEXT' | 'EFFECT' | 'GRID'").describe(
  'The type of style',
)

export type StyleType = typeof StyleTypeSchema.infer

export const StyleSchema = type({
  key: type('string').describe('The key of the style'),
  name: type('string').describe('Name of the style'),
  description: type('string').describe('Description of the style'),
  remote: type('boolean').describe(
    "Whether this style is a remote style that doesn't live in this file",
  ),
  styleType: StyleTypeSchema,
}).describe(
  "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
)

export type Style = typeof StyleSchema.infer

export const DocumentationLinkSchema = type({
  uri: type('string').describe('Should be a valid URI (e.g. https://www.figma.com).'),
}).describe('Represents a link to documentation for a component or component set.')

export type DocumentationLink = typeof DocumentationLinkSchema.infer

export const ComponentSchema = type({
  key: type('string').describe('The key of the component'),
  name: type('string').describe('Name of the component'),
  description: type('string').describe('The description of the component as entered in the editor'),
  'componentSetId?': type('string').describe(
    'The ID of the component set if the component belongs to one',
  ),
  documentationLinks: type(DocumentationLinkSchema)
    .array()
    .describe('An array of documentation links attached to this component'),
  remote: type('boolean').describe(
    "Whether this component is a remote component that doesn't live in this file",
  ),
}).describe(
  'A description of a main component. Helps you identify which component instances are attached to.',
)

export type Component = typeof ComponentSchema.infer

export const ComponentSetSchema = type({
  key: type('string').describe('The key of the component set'),
  name: type('string').describe('Name of the component set'),
  description: type('string').describe(
    'The description of the component set as entered in the editor',
  ),
  'documentationLinks?': type(DocumentationLinkSchema)
    .array()
    .describe('An array of documentation links attached to this component set'),
  'remote?': type('boolean').describe(
    "Whether this component set is a remote component set that doesn't live in this file",
  ),
}).describe(
  'A description of a component set, which is a node containing a set of variants of a component.',
)

export type ComponentSet = typeof ComponentSetSchema.infer

export const FrameOffsetSchema = type({
  node_id: type('string').describe('Unique id specifying the frame.'),
  node_offset: VectorSchema.describe('2D vector offset within the frame from the top-left corner.'),
}).describe('Position of a comment relative to the frame to which it is attached.')

export type FrameOffset = typeof FrameOffsetSchema.infer

export const RegionSchema = type({
  x: type('number').describe('X coordinate of the position.'),
  y: type('number').describe('Y coordinate of the position.'),
  region_height: type('number').describe(
    'The height of the comment region. Must be greater than 0.',
  ),
  region_width: type('number').describe('The width of the comment region. Must be greater than 0.'),
  'comment_pin_corner?': type("'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'").describe(
    "The corner of the comment region to pin to the node's corner as a string enum.",
  ),
}).describe('Position of a region comment on the canvas.')

export type Region = typeof RegionSchema.infer

export const FrameOffsetRegionSchema = type({
  node_id: type('string').describe('Unique id specifying the frame.'),
  node_offset: VectorSchema.describe('2D vector offset within the frame from the top-left corner.'),
  region_height: type('number').describe(
    'The height of the comment region. Must be greater than 0.',
  ),
  region_width: type('number').describe('The width of the comment region. Must be greater than 0.'),
  'comment_pin_corner?': type("'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'").describe(
    "The corner of the comment region to pin to the node's corner as a string enum.",
  ),
}).describe('Position of a region comment relative to the frame to which it is attached.')

export type FrameOffsetRegion = typeof FrameOffsetRegionSchema.infer

export const UserSchema = type({
  id: type('string').describe('Unique stable id of the user.'),
  handle: type('string').describe('Name of the user.'),
  img_url: type('string').describe("URL link to the user's profile image."),
}).describe('A description of a user.')

export type User = typeof UserSchema.infer

export const EmojiSchema = type('string').describe(
  'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
)

export type Emoji = typeof EmojiSchema.infer

export const ReactionSchema = type({
  user: UserSchema.describe('The user who left the reaction.'),
  emoji: EmojiSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the reaction was left.'),
}).describe('A reaction left by a user.')

export type Reaction = typeof ReactionSchema.infer

export const CommentSchema = type({
  id: type('string').describe('Unique identifier for comment.'),
  client_meta: type(type(type(VectorSchema).or(FrameOffsetSchema)).or(RegionSchema))
    .or(FrameOffsetRegionSchema)
    .describe(
      'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
    ),
  file_key: type('string').describe('The file in which the comment lives'),
  'parent_id?': type('string').describe(
    'If present, the id of the comment to which this is the reply',
  ),
  user: UserSchema.describe('The user who left the comment'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the comment was left'),
  'resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If set, the UTC ISO 8601 time the comment was resolved'),
  message: type('string').describe('The content of the comment'),
  order_id: type('string | null').describe(
    'Only set for top level comments. The number displayed with the comment in the UI',
  ),
  reactions: type(ReactionSchema).array().describe('An array of reactions to the comment'),
}).describe('A comment or reply left by a user.')

export type Comment = typeof CommentSchema.infer

export const FrameInfoSchema = type({
  'nodeId?': type('string').describe('The ID of the frame node within the file.'),
  'name?': type('string').describe('The name of the frame node.'),
  'backgroundColor?': type('string').describe('The background color of the frame node.'),
  pageId: type('string').describe('The ID of the page containing the frame node.'),
  pageName: type('string').describe('The name of the page containing the frame node.'),
  'containingStateGroup?': type(
    type({
      'nodeId?': type('string').describe('The ID of the state group node.'),
      'name?': type('string').describe('The name of the state group node.'),
    }),
  )
    .or('null')
    .describe('Deprecated - Use containingComponentSet instead.'),
  'containingComponentSet?': type(
    type({
      'nodeId?': type('string').describe('The ID of the component set node.'),
      'name?': type('string').describe('The name of the component set node.'),
    }),
  )
    .or('null')
    .describe('The component set node that contains the frame node.'),
}).describe('Data on the frame a component resides in.')

export type FrameInfo = typeof FrameInfoSchema.infer

export const PublishedComponentSchema = type({
  key: type('string').describe('The unique identifier for the component.'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the component.',
  ),
  node_id: type('string').describe(
    'The unique identifier of the component node within the Figma file.',
  ),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the component.'),
  name: type('string').describe('The name of the component.'),
  description: type('string').describe(
    'The description of the component as entered by the publisher.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component was last updated.'),
  user: UserSchema.describe('The user who last updated the component.'),
  'containing_frame?': FrameInfoSchema.describe('The containing frame of the component.'),
}).describe('An arrangement of published UI elements that can be instantiated across figma files.')

export type PublishedComponent = typeof PublishedComponentSchema.infer

export const PublishedComponentSetSchema = type({
  key: type('string').describe('The unique identifier for the component set.'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the component set.',
  ),
  node_id: type('string').describe(
    'The unique identifier of the component set node within the Figma file.',
  ),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the component set.'),
  name: type('string').describe('The name of the component set.'),
  description: type('string').describe(
    'The description of the component set as entered by the publisher.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component set was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component set was last updated.'),
  user: UserSchema.describe('The user who last updated the component set.'),
  'containing_frame?': FrameInfoSchema.describe('The containing frame of the component set.'),
}).describe('A node containing a set of variants of a component.')

export type PublishedComponentSet = typeof PublishedComponentSetSchema.infer

export const PublishedStyleSchema = type({
  key: type('string').describe('The unique identifier for the style'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the style.',
  ),
  node_id: type('string').describe('ID of the style node within the figma file'),
  style_type: StyleTypeSchema,
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the style.'),
  name: type('string').describe('The name of the style.'),
  description: type('string').describe('The description of the style as entered by the publisher.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the style was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the style was last updated.'),
  user: UserSchema.describe('The user who last updated the style.'),
  sort_position: type('string').describe(
    'A user specified order number by which the style can be sorted.',
  ),
}).describe('A set of published properties that can be applied to nodes.')

export type PublishedStyle = typeof PublishedStyleSchema.infer

export const ProjectSchema = type({
  id: type('string').describe('The ID of the project.'),
  name: type('string').describe('The name of the project.'),
}).describe('A Project can be identified by both the Project name, and the Project ID.')

export type Project = typeof ProjectSchema.infer

export const VersionSchema = type({
  id: type('string').describe('Unique identifier for version'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the version was created'),
  label: type('string | null').describe('The label given to the version in the editor'),
  description: type('string | null').describe(
    'The description of the version as entered in the editor',
  ),
  user: UserSchema.describe('The user that created the version'),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the file version.'),
}).describe('A version of a file')

export type Version = typeof VersionSchema.infer

export const CreateFolderRequestSchema = type({
  name: type('string').describe('The name of the folder.'),
  sharing_audience_control: type(
    "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe(
    'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
  ),
  '+': 'reject',
}).describe('Properties for the folder to create.')

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const FolderSchema = type({
  id: type('string').describe('The ID of the folder.'),
  name: type('string').describe('The name of the folder.'),
  parent_folder_id: type('string | null').describe(
    "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
  ),
  'sharing_audience_control?': type(
    "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe('The audience that can access the folder.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the folder was created.'),
}).describe(
  'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
)

export type Folder = typeof FolderSchema.infer

export const WebhookV2EventSchema = type(
  "'PING' | 'FILE_UPDATE' | 'FILE_VERSION_UPDATE' | 'FILE_DELETE' | 'LIBRARY_PUBLISH' | 'FILE_COMMENT' | 'DEV_MODE_STATUS_UPDATE'",
).describe('An enum representing the possible events that a webhook can subscribe to')

export type WebhookV2Event = typeof WebhookV2EventSchema.infer

export const WebhookV2StatusSchema = type("'ACTIVE' | 'PAUSED'").describe(
  'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
)

export type WebhookV2Status = typeof WebhookV2StatusSchema.infer

export const WebhookV2Schema = type({
  id: type('string').describe('The ID of the webhook'),
  event_type: WebhookV2EventSchema.describe('The event this webhook triggers on'),
  team_id: type('string').describe(
    'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
  ),
  context: type('string').describe(
    'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
  ),
  context_id: type('string').describe('The ID of the context this webhook is attached to'),
  plan_api_id: type('string').describe(
    'The plan API ID of the team or organization where this webhook was created',
  ),
  status: WebhookV2StatusSchema.describe('The current status of the webhook'),
  client_id: type('string | null').describe(
    'The client ID of the OAuth application that registered this webhook, if any',
  ),
  passcode: type('string').describe(
    'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
  ),
  endpoint: type('string').describe('The endpoint that will be hit when the webhook is triggered'),
  description: type('string | null').describe(
    'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
  ),
}).describe('A description of an HTTP webhook (from Figma back to your application)')

export type WebhookV2 = typeof WebhookV2Schema.infer

export const WebhookV2RequestInfoSchema = type({
  id: type('string').describe('The ID of the webhook'),
  endpoint: type('string').describe('The actual endpoint the request was sent to'),
  payload: type({}).describe('The contents of the request that was sent to the endpoint'),
  sent_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC ISO 8601 timestamp of when the request was sent'),
}).describe('Information regarding the request sent to a webhook endpoint')

export type WebhookV2RequestInfo = typeof WebhookV2RequestInfoSchema.infer

export const WebhookV2ResponseInfoSchema = type(
  type({
    status: type('string').describe('HTTP status code of the response'),
    received_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('UTC ISO 8601 timestamp of when the response was received'),
  }),
)
  .or('null')
  .describe('Information regarding the reply sent back from a webhook endpoint')

export type WebhookV2ResponseInfo = typeof WebhookV2ResponseInfoSchema.infer

export const WebhookV2RequestSchema = type({
  webhook_id: type('string').describe('The ID of the webhook the requests were sent to'),
  request_info: WebhookV2RequestInfoSchema,
  response_info: WebhookV2ResponseInfoSchema,
  error_msg: type('string | null').describe(
    'Error message for this request. NULL if no error occurred',
  ),
}).describe('Information regarding the most recent interactions sent to a webhook endpoint')

export type WebhookV2Request = typeof WebhookV2RequestSchema.infer

export const LibraryItemDataSchema = type({
  key: type('string').describe('Unique identifier for the library item'),
  name: type('string').describe('Name of the library item'),
}).describe(
  'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
)

export type LibraryItemData = typeof LibraryItemDataSchema.infer

export const CommentFragmentSchema = type({
  'text?': type('string').describe('Comment text that is set if a fragment is text based'),
  'mention?': type('string').describe('User id that is set if a fragment refers to a user mention'),
}).describe(
  'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
)

export type CommentFragment = typeof CommentFragmentSchema.infer

export const WebhookBasePayloadSchema = type({
  passcode: type('string').describe(
    'The passcode specified when the webhook was created, should match what was initially provided',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC ISO 8601 timestamp of when the event was triggered.'),
  webhook_id: type('string').describe('The id of the webhook that caused the callback'),
})

export type WebhookBasePayload = typeof WebhookBasePayloadSchema.infer

export const WebhookPingPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({ event_type: "'PING'" }),
)

export type WebhookPingPayload = typeof WebhookPingPayloadSchema.infer

export const WebhookFileUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_UPDATE'",
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
  }),
)

export type WebhookFileUpdatePayload = typeof WebhookFileUpdatePayloadSchema.infer

export const WebhookFileDeletePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_DELETE'",
    file_key: type('string').describe('The key of the file that was deleted'),
    file_name: type('string').describe('The name of the file that was deleted'),
    triggered_by: UserSchema.describe('The user that deleted the file and triggered this event'),
  }),
)

export type WebhookFileDeletePayload = typeof WebhookFileDeletePayloadSchema.infer

export const WebhookFileVersionUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_VERSION_UPDATE'",
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('UTC ISO 8601 timestamp of when the version was created'),
    'description?': type('string').describe('Description of the version in the version history'),
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
    triggered_by: UserSchema.describe(
      'The user that created the named version and triggered this event',
    ),
    version_id: type('string').describe('ID of the published version'),
  }),
)

export type WebhookFileVersionUpdatePayload = typeof WebhookFileVersionUpdatePayloadSchema.infer

export const WebhookLibraryPublishPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'LIBRARY_PUBLISH'",
    created_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were created by the library publish'),
    created_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were created by the library publish'),
    created_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were created by the library publish'),
    modified_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were modified by the library publish'),
    modified_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were modified by the library publish'),
    modified_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were modified by the library publish'),
    deleted_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were deleted by the library publish'),
    deleted_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were deleted by the library publish'),
    deleted_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were deleted by the library publish'),
    'description?': type('string').describe('Description of the library publish'),
    file_key: type('string').describe('The key of the file that was published'),
    file_name: type('string').describe('The name of the file that was published'),
    library_item: LibraryItemDataSchema.describe('The library item that was published'),
    triggered_by: UserSchema.describe(
      'The user that published the library and triggered this event',
    ),
  }),
)

export type WebhookLibraryPublishPayload = typeof WebhookLibraryPublishPayloadSchema.infer

export const WebhookFileCommentPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_COMMENT'",
    comment: type(CommentFragmentSchema).array().describe('Contents of the comment itself'),
    comment_id: type('string').describe('Unique identifier for comment'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 time at which the comment was left'),
    file_key: type('string').describe('The key of the file that was commented on'),
    file_name: type('string').describe('The name of the file that was commented on'),
    'mentions?': type(UserSchema).array().describe('Users that were mentioned in the comment'),
    triggered_by: UserSchema.describe('The user that made the comment and triggered this event'),
  }),
)

export type WebhookFileCommentPayload = typeof WebhookFileCommentPayloadSchema.infer

export const DevResourceSchema = type({
  id: type('string').describe('Unique identifier of the dev resource'),
  name: type('string').describe('The name of the dev resource.'),
  url: type('string').describe('The URL of the dev resource.'),
  file_key: type('string').describe('The file key where the dev resource belongs.'),
  node_id: type('string').describe('The target node to attach the dev resource to.'),
}).describe('A dev resource in a file')

export type DevResource = typeof DevResourceSchema.infer

export const WebhookDevModeStatusUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'DEV_MODE_STATUS_UPDATE'",
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
    node_id: type('string').describe(
      'The id of the node where the Dev Mode status changed. For example, "43:2"',
    ),
    related_links: type(DevResourceSchema)
      .array()
      .describe('An array of related links that have been applied to the layer in the file'),
    status: type('string').describe(
      'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"',
    ),
    triggered_by: UserSchema.describe(
      'The user that made the status change and triggered the event',
    ),
  }),
)

export type WebhookDevModeStatusUpdatePayload = typeof WebhookDevModeStatusUpdatePayloadSchema.infer

export const ActivityLogUserEntitySchema = type({
  type: type("'user'").describe('The type of entity.'),
  id: type('string').describe('Unique stable id of the user.'),
  name: type('string').describe('Name of the user.'),
  email: type('string').describe("Email associated with the user's account."),
}).describe('A Figma user')

export type ActivityLogUserEntity = typeof ActivityLogUserEntitySchema.infer

export const LinkAccessSchema = type(
  "'view' | 'edit' | 'org_view' | 'org_edit' | 'inherit'",
).describe('Access policy for users who have the link to the resource.')

export type LinkAccess = typeof LinkAccessSchema.infer

export const ActivityLogFileEntitySchema = type({
  type: type("'file'").describe('The type of entity.'),
  key: type('string').describe('Unique identifier of the file.'),
  name: type('string').describe('Name of the file.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a file on Figma Design or FigJam.',
  ),
  link_access: LinkAccessSchema.describe('Access policy for users who have the link to the file.'),
  proto_link_access: type("'view' | 'org_view' | 'inherit'").describe(
    "Access policy for users who have the link to the file's prototype.",
  ),
}).describe('A Figma Design or FigJam file')

export type ActivityLogFileEntity = typeof ActivityLogFileEntitySchema.infer

export const ActivityLogFileRepoEntitySchema = type({
  type: type("'file_repo'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the file branch.'),
  name: type('string').describe('Name of the file.'),
  main_file_key: type('string').describe('Key of the main file.'),
}).describe('A file branch that diverges from and can be merged back into the main file')

export type ActivityLogFileRepoEntity = typeof ActivityLogFileRepoEntitySchema.infer

export const ActivityLogProjectEntitySchema = type({
  type: type("'project'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the project.'),
  name: type('string').describe('Name of the project.'),
}).describe('A project that a collection of Figma files are grouped under')

export type ActivityLogProjectEntity = typeof ActivityLogProjectEntitySchema.infer

export const ActivityLogTeamEntitySchema = type({
  type: type("'team'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the team.'),
  name: type('string').describe('Name of the team.'),
}).describe('A Figma team that contains multiple users and projects')

export type ActivityLogTeamEntity = typeof ActivityLogTeamEntitySchema.infer

export const ActivityLogWorkspaceEntitySchema = type({
  type: type("'workspace'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the workspace.'),
  name: type('string').describe('Name of the workspace.'),
}).describe(
  'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
)

export type ActivityLogWorkspaceEntity = typeof ActivityLogWorkspaceEntitySchema.infer

export const ActivityLogOrgEntitySchema = type({
  type: type("'org'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the organization.'),
  name: type('string').describe('Name of the organization.'),
}).describe('A Figma organization')

export type ActivityLogOrgEntity = typeof ActivityLogOrgEntitySchema.infer

export const ActivityLogPluginEntitySchema = type({
  type: type("'plugin'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the plugin.'),
  name: type('string').describe('Name of the plugin.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a plugin is available on Figma Design or FigJam.',
  ),
}).describe('A Figma plugin')

export type ActivityLogPluginEntity = typeof ActivityLogPluginEntitySchema.infer

export const ActivityLogWidgetEntitySchema = type({
  type: type("'widget'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the widget.'),
  name: type('string').describe('Name of the widget.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a widget available on Figma Design or FigJam.',
  ),
}).describe('A Figma widget')

export type ActivityLogWidgetEntity = typeof ActivityLogWidgetEntitySchema.infer

export const ActivityLogSchema = type({
  id: type('string').describe('The ID of the event.'),
  timestamp: type('number').describe('The timestamp of the event in seconds since the Unix epoch.'),
  actor: type(
    type({
      'type?': type("'user'").describe('The type of the user.'),
      'id?': type('string').describe('The ID of the user.'),
      name: type('string').describe(
        'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
      ),
      'email?': type('string').describe('The email of the user.'),
    }),
  )
    .or('null')
    .describe('The user who performed the action.'),
  action: type({
    type: type('string').describe('The type of the action.'),
    details: type(type({}))
      .or('null')
      .describe('Metadata of the action. Each action type supports its own metadata attributes.'),
  }).describe('The task or activity the actor performed.'),
  entity: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(ActivityLogUserEntitySchema).and({ type: "'user'" })).or(
                  type(ActivityLogFileEntitySchema).and({ type: "'file'" }),
                ),
              ).or(type(ActivityLogFileRepoEntitySchema).and({ type: "'file_repo'" })),
            ).or(type(ActivityLogProjectEntitySchema).and({ type: "'project'" })),
          ).or(type(ActivityLogTeamEntitySchema).and({ type: "'team'" })),
        ).or(type(ActivityLogWorkspaceEntitySchema).and({ type: "'workspace'" })),
      ).or(type(ActivityLogOrgEntitySchema).and({ type: "'org'" })),
    ).or(type(ActivityLogPluginEntitySchema).and({ type: "'plugin'" })),
  )
    .or(type(ActivityLogWidgetEntitySchema).and({ type: "'widget'" }))
    .describe(
      'The resource the actor took the action on. It can be a user, file, project or other resource types.',
    ),
  context: type({
    client_name: type('string | null').describe(
      'The third-party application that triggered the event, if applicable.',
    ),
    ip_address: type('string').describe(
      'The IP address from of the client that sent the event request.',
    ),
    is_figma_support_team_action: type('boolean').describe(
      "If Figma's Support team triggered the event. This is either true or false.",
    ),
    org_id: type('string').describe('The id of the organization where the event took place.'),
    team_id: type('string | null').describe(
      'The id of the team where the event took place -- if this took place in a specific team.',
    ),
  }).describe('Contextual information about the event.'),
}).describe('An event returned by the Activity Logs API.')

export type ActivityLog = typeof ActivityLogSchema.infer

export const DeveloperLogActionSchema = type({
  event_name: type('string').describe(
    'The route path (for REST API requests) or tool name (for MCP server calls).',
  ),
  event_source: type("'rest_api' | 'mcp_server'").describe('The source of the event.'),
}).describe('The API endpoint or tool that was called.')

export type DeveloperLogAction = typeof DeveloperLogActionSchema.infer

export const DeveloperLogActorSchema = type({
  'user_id?': type('string | null').describe(
    'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  'user_name?': type('string | null').describe(
    'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  'user_email?': type('string | null').describe(
    'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  token_name: type('string').describe(
    'The name of the token, or the OAuth app name for OAuth tokens.',
  ),
  token_type: type("'developer_token' | 'plan_access_token' | 'oauth_token'").describe(
    'The type of token used for authentication.',
  ),
}).describe('The token used and associated user for the request.')

export type DeveloperLogActor = typeof DeveloperLogActorSchema.infer

export const DeveloperLogResourceSchema = type({
  'id_or_key?': type('string | null').describe(
    'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
  ),
  'name?': type('string | null').describe(
    'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
  ),
  'type?': type("'file' | 'team' | 'project' | null").describe(
    'The type of resource; null for requests without an associated resource (e.g. activity logs).',
  ),
  org_id: type('string').describe(
    'The ID of the organization associated with the request (e.g. that owns the resource).',
  ),
}).describe('The resource accessed by the request.')

export type DeveloperLogResource = typeof DeveloperLogResourceSchema.infer

export const DeveloperLogContextSchema = type({
  ip_address: type('string').describe('The IP address of the client that made the request.'),
  'city?': type('string | null').describe('The city of the client, if available.'),
  'country_region?': type('string | null').describe('The region of the client, if available.'),
  'country?': type('string | null').describe('The country of the client, if available.'),
}).describe('Context about the request.')

export type DeveloperLogContext = typeof DeveloperLogContextSchema.infer

export const DeveloperLogSchema = type({
  uuid: type('string').describe('The unique identifier of the log entry.'),
  timestamp: type('string').describe('The ISO 8601 timestamp of when the request was made.'),
  action: DeveloperLogActionSchema,
  actor: DeveloperLogActorSchema,
  resource: DeveloperLogResourceSchema,
  context: DeveloperLogContextSchema,
}).describe('A log entry from the Developer Log, representing a REST API or MCP server request.')

export type DeveloperLog = typeof DeveloperLogSchema.infer

export const AiUsageDailyRowSchema = type({
  plan_id: type('string').describe('The id of the plan the usage belongs to.'),
  user_id: type('string').describe('The id of the Figma user that consumed the credits.'),
  'user_email?': type('string | null').describe(
    "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
  ),
  day: type('string').describe(
    'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
  ),
  editor_type: type(
    "'design' | 'figjam' | 'slides' | 'sites' | 'buzz' | 'make' | 'not_applicable'",
  ).describe(
    'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
  ),
  seat_credits_sum: type('number.integer').describe(
    'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
  ),
  plan_credits_sum: type('number.integer').describe(
    'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
  ),
  'workspace_id?': type('string | null').describe(
    'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
  ),
  'workspace_name?': type('string | null').describe(
    'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
  ),
  'team_id?': type('string | null').describe(
    'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
  ),
  'team_name?': type('string | null').describe(
    'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
  ),
  'license_group_id?': type('string | null').describe(
    'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
  ),
  'license_group_name?': type('string | null').describe(
    'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
  ),
  metering_period_start: type('string').describe(
    'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
  ),
  metering_period_end: type('string').describe(
    'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
  ),
}).describe('A single per-user, per-day AI credit usage aggregate for the plan.')

export type AiUsageDailyRow = typeof AiUsageDailyRowSchema.infer

export const PaymentStatusSchema = type({
  'type?': type("'UNPAID' | 'PAID' | 'TRIAL'").describe(
    'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
  ),
}).describe("An object describing the user's payment status.")

export type PaymentStatus = typeof PaymentStatusSchema.infer

export const PaymentInformationSchema = type({
  user_id: type('string').describe(
    'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
  ),
  resource_id: type('string').describe(
    'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
  ),
  resource_type: type("'PLUGIN' | 'WIDGET' | 'COMMUNITY_FILE'").describe(
    'The type of the resource.',
  ),
  payment_status: PaymentStatusSchema,
  'date_of_purchase?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
  ),
}).describe(
  "An object describing a user's payment information for a plugin, widget, or Community file.",
)

export type PaymentInformation = typeof PaymentInformationSchema.infer

export const VariableScopeSchema = type
  .enumerated(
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
  )
  .describe(
    'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
  )

export type VariableScope = typeof VariableScopeSchema.infer

export const VariableCodeSyntaxSchema = type({
  'WEB?': 'string',
  'ANDROID?': 'string',
  'iOS?': 'string',
}).describe(
  'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
)

export type VariableCodeSyntax = typeof VariableCodeSyntaxSchema.infer

export const VariableComposedColorSchema = type(
  type({ color: type(RGBSchema).or(RGBASchema), opacity: VariableAliasSchema }),
)
  .or(type({ color: VariableAliasSchema, opacity: type('number').or(VariableAliasSchema) }))
  .describe('A color with an independently authored opacity.')

export type VariableComposedColor = typeof VariableComposedColorSchema.infer

export const VariableValueSchema = type(
  type(
    type(
      type(type(type(type('boolean').or('number')).or('string')).or(RGBSchema)).or(RGBASchema),
    ).or(VariableAliasSchema),
  ).or(VariableComposedColorSchema),
)
  .or('null')
  .describe(
    "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  )

export type VariableValue = typeof VariableValueSchema.infer

export const LocalVariableCollectionSchema = type({
  id: type('string').describe('The unique identifier of this variable collection.'),
  name: type('string').describe('The name of this variable collection.'),
  key: type('string').describe('The key of this variable collection.'),
  modes: type(
    type({
      modeId: type('string').describe('The unique identifier of this mode.'),
      'parentModeId?': type('string').describe(
        "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
      ),
      name: type('string').describe('The name of this mode.'),
    }),
  )
    .array()
    .describe('The modes of this variable collection.'),
  defaultModeId: type('string').describe('The id of the default mode.'),
  remote: type('boolean').describe('Whether this variable collection is remote.'),
  'isExtension?': type('boolean').describe(
    'Whether this variable collection is an extension of another variable collection.',
  ),
  'parentVariableCollectionId?': type('string').describe(
    'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
  ),
  'rootVariableCollectionId?': type('string').describe(
    "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
  ),
  'variableOverrides?': type({ '[string]': type({ '[string]': VariableValueSchema }) }).describe(
    'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
  ),
  hiddenFromPublishing: type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
  variableIds: type('string[]').describe(
    'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
  ),
}).describe('A grouping of related Variable objects each with the same modes.')

export type LocalVariableCollection = typeof LocalVariableCollectionSchema.infer

export const LocalVariableSchema = type({
  id: type('string').describe('The unique identifier of this variable.'),
  name: type('string').describe('The name of this variable.'),
  key: type('string').describe('The key of this variable.'),
  variableCollectionId: type('string').describe(
    'The id of the variable collection that contains this variable.',
  ),
  resolvedType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  valuesByMode: type({
    '[string]': type(
      type(type(type(type('boolean').or('number')).or('string')).or(RGBASchema)).or(
        VariableAliasSchema,
      ),
    ).or(VariableComposedColorSchema),
  }).describe('The values for each mode of this variable.'),
  remote: type('boolean').describe('Whether this variable is remote.'),
  description: type('string').describe('The description of this variable.'),
  hiddenFromPublishing: type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
  ),
  scopes: type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
    ),
  codeSyntax: VariableCodeSyntaxSchema,
  'deletedButReferenced?': type('boolean').describe(
    'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
  ),
}).describe(
  'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
)

export type LocalVariable = typeof LocalVariableSchema.infer

export const PublishedVariableCollectionSchema = type({
  id: type('string').describe('The unique identifier of this variable collection.'),
  subscribed_id: type('string').describe(
    'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
  ),
  name: type('string').describe('The name of this variable collection.'),
  key: type('string').describe('The key of this variable collection.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
  ),
}).describe('A grouping of related Variable objects each with the same modes.')

export type PublishedVariableCollection = typeof PublishedVariableCollectionSchema.infer

export const PublishedVariableSchema = type({
  id: type('string').describe('The unique identifier of this variable.'),
  subscribed_id: type('string').describe(
    'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
  ),
  name: type('string').describe('The name of this variable.'),
  key: type('string').describe('The key of this variable.'),
  variableCollectionId: type('string').describe(
    'The id of the variable collection that contains this variable.',
  ),
  resolvedDataType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the variable was last updated.'),
}).describe(
  'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
)

export type PublishedVariable = typeof PublishedVariableSchema.infer

export const VariableCollectionCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable collection.'),
  'id?': type('string').describe('A temporary id for this variable collection.'),
  name: type('string').describe('The name of this variable collection.'),
  'initialModeId?': type('string').describe(
    'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
  ),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
  'parentVariableCollectionId?': type('string').describe(
    'The id of the parent variable collection that this variable collection is extending from.',
  ),
  'initialModeIdToParentModeIdMapping?': type({ '[string]': 'string' }).describe(
    'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
  ),
}).describe('An object that contains details about creating a `VariableCollection`.')

export type VariableCollectionCreate = typeof VariableCollectionCreateSchema.infer

export const VariableCollectionUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable collection.'),
  id: type('string').describe('The id of the variable collection to update.'),
  'name?': type('string').describe('The name of this variable collection.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
}).describe('An object that contains details about updating a `VariableCollection`.')

export type VariableCollectionUpdate = typeof VariableCollectionUpdateSchema.infer

export const VariableCollectionDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable collection.'),
  id: type('string').describe('The id of the variable collection to delete.'),
}).describe('An object that contains details about deleting a `VariableCollection`.')

export type VariableCollectionDelete = typeof VariableCollectionDeleteSchema.infer

export const VariableCollectionChangeSchema = type(
  type(type(VariableCollectionCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableCollectionUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableCollectionDeleteSchema).and({ action: "'DELETE'" }))

export type VariableCollectionChange = typeof VariableCollectionChangeSchema.infer

export const VariableModeCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable mode.'),
  'id?': type('string').describe('A temporary id for this variable mode.'),
  name: type('string').describe('The name of this variable mode.'),
  variableCollectionId: type('string').describe(
    'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
  ),
}).describe('An object that contains details about creating a `VariableMode`.')

export type VariableModeCreate = typeof VariableModeCreateSchema.infer

export const VariableModeUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable mode.'),
  id: type('string').describe('The id of the variable mode to update.'),
  'name?': type('string').describe('The name of this variable mode.'),
  variableCollectionId: type('string').describe(
    'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
  ),
}).describe('An object that contains details about updating a `VariableMode`.')

export type VariableModeUpdate = typeof VariableModeUpdateSchema.infer

export const VariableModeDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable mode.'),
  id: type('string').describe(
    'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
  ),
}).describe('An object that contains details about deleting a `VariableMode`.')

export type VariableModeDelete = typeof VariableModeDeleteSchema.infer

export const VariableModeChangeSchema = type(
  type(type(VariableModeCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableModeUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableModeDeleteSchema).and({ action: "'DELETE'" }))

export type VariableModeChange = typeof VariableModeChangeSchema.infer

export const VariableCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable.'),
  'id?': type('string').describe('A temporary id for this variable.'),
  name: type('string').describe('The name of this variable.'),
  variableCollectionId: type('string').describe(
    'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
  ),
  resolvedType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  'description?': type('string').describe('The description of this variable.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.',
  ),
  'scopes?': type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    ),
  'codeSyntax?': VariableCodeSyntaxSchema,
}).describe('An object that contains details about creating a `Variable`.')

export type VariableCreate = typeof VariableCreateSchema.infer

export const VariableUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable.'),
  id: type('string').describe('The id of the variable to update.'),
  'name?': type('string').describe('The name of this variable.'),
  'description?': type('string').describe('The description of this variable.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.',
  ),
  'scopes?': type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    ),
  'codeSyntax?': VariableCodeSyntaxSchema,
}).describe('An object that contains details about updating a `Variable`.')

export type VariableUpdate = typeof VariableUpdateSchema.infer

export const VariableDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable.'),
  id: type('string').describe('The id of the variable to delete.'),
}).describe('An object that contains details about deleting a `Variable`.')

export type VariableDelete = typeof VariableDeleteSchema.infer

export const VariableChangeSchema = type(
  type(type(VariableCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableDeleteSchema).and({ action: "'DELETE'" }))

export type VariableChange = typeof VariableChangeSchema.infer

export const VariableModeValueSchema = type({
  variableId: type('string').describe(
    'The target variable. You can use the temporary id of a variable.',
  ),
  modeId: type('string').describe(
    'Must correspond to a mode in the variable collection that contains the target variable.',
  ),
  value: VariableValueSchema,
}).describe(
  'An object that represents a value for a given mode of a variable. All properties are required.',
)

export type VariableModeValue = typeof VariableModeValueSchema.infer

export const LibraryAnalyticsComponentActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  component_key: type('string').describe('Unique, stable id of the component.'),
  component_name: type('string').describe('Name of the component.'),
  'component_set_key?': type('string').describe(
    'Unique, stable id of the component set that this component belongs to.',
  ),
  'component_set_name?': type('string').describe(
    'Name of the component set that this component belongs to.',
  ),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics component actions data broken down by asset.')

export type LibraryAnalyticsComponentActionsByAsset =
  typeof LibraryAnalyticsComponentActionsByAssetSchema.infer

export const LibraryAnalyticsComponentActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics action data broken down by team.')

export type LibraryAnalyticsComponentActionsByTeam =
  typeof LibraryAnalyticsComponentActionsByTeamSchema.infer

export const LibraryAnalyticsComponentUsagesByAssetSchema = type({
  component_key: type('string').describe('Unique, stable id of the component.'),
  component_name: type('string').describe('Name of the component.'),
  'component_set_key?': type('string').describe(
    'Unique, stable id of the component set that this component belongs to.',
  ),
  'component_set_name?': type('string').describe(
    'Name of the component set that this component belongs to.',
  ),
  usages: type('number').describe(
    'The number of instances of the component within the organization.',
  ),
  teams_using: type('number').describe(
    'The number of teams using the component within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the component within the organization.',
  ),
}).describe('Library analytics component usage data broken down by component.')

export type LibraryAnalyticsComponentUsagesByAsset =
  typeof LibraryAnalyticsComponentUsagesByAssetSchema.infer

export const LibraryAnalyticsComponentUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of component instances from the library used within the file.',
  ),
}).describe('Library analytics component usage data broken down by file.')

export type LibraryAnalyticsComponentUsagesByFile =
  typeof LibraryAnalyticsComponentUsagesByFileSchema.infer

export const LibraryAnalyticsStyleActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  style_key: type('string').describe('Unique, stable id of the style.'),
  style_name: type('string').describe('The name of the style.'),
  style_type: type('string').describe('The type of the style.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics style actions data broken down by asset.')

export type LibraryAnalyticsStyleActionsByAsset =
  typeof LibraryAnalyticsStyleActionsByAssetSchema.infer

export const LibraryAnalyticsStyleActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics style action data broken down by team.')

export type LibraryAnalyticsStyleActionsByTeam =
  typeof LibraryAnalyticsStyleActionsByTeamSchema.infer

export const LibraryAnalyticsStyleUsagesByAssetSchema = type({
  style_key: type('string').describe('Unique, stable id of the style.'),
  style_name: type('string').describe('The name of the style.'),
  style_type: type('string').describe('The type of the style.'),
  usages: type('number').describe('The number of usages of the style within the organization.'),
  teams_using: type('number').describe(
    'The number of teams using the style within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the style within the organization.',
  ),
}).describe('Library analytics style usage data broken down by component.')

export type LibraryAnalyticsStyleUsagesByAsset =
  typeof LibraryAnalyticsStyleUsagesByAssetSchema.infer

export const LibraryAnalyticsStyleUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of times styles from this library are used within the file.',
  ),
}).describe('Library analytics style usage data broken down by file.')

export type LibraryAnalyticsStyleUsagesByFile = typeof LibraryAnalyticsStyleUsagesByFileSchema.infer

export const LibraryAnalyticsVariableActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  variable_key: type('string').describe('Unique, stable id of the variable.'),
  variable_name: type('string').describe('The name of the variable.'),
  variable_type: type('string').describe('The type of the variable.'),
  collection_key: type('string').describe(
    'Unique, stable id of the collection the variable belongs to.',
  ),
  collection_name: type('string').describe('The name of the collection the variable belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics variable actions data broken down by asset.')

export type LibraryAnalyticsVariableActionsByAsset =
  typeof LibraryAnalyticsVariableActionsByAssetSchema.infer

export const LibraryAnalyticsVariableActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics variable action data broken down by team.')

export type LibraryAnalyticsVariableActionsByTeam =
  typeof LibraryAnalyticsVariableActionsByTeamSchema.infer

export const LibraryAnalyticsVariableUsagesByAssetSchema = type({
  variable_key: type('string').describe('Unique, stable id of the variable.'),
  variable_name: type('string').describe('The name of the variable.'),
  variable_type: type('string').describe('The type of the variable.'),
  collection_key: type('string').describe(
    'Unique, stable id of the collection the variable belongs to.',
  ),
  collection_name: type('string').describe('The name of the collection the variable belongs to.'),
  usages: type('number').describe('The number of usages of the variable within the organization.'),
  teams_using: type('number').describe(
    'The number of teams using the variable within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the variable within the organization.',
  ),
}).describe('Library analytics variable usage data broken down by component.')

export type LibraryAnalyticsVariableUsagesByAsset =
  typeof LibraryAnalyticsVariableUsagesByAssetSchema.infer

export const LibraryAnalyticsVariableUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of times variables from this library are used within the file.',
  ),
}).describe('Library analytics variable usage data broken down by file.')

export type LibraryAnalyticsVariableUsagesByFile =
  typeof LibraryAnalyticsVariableUsagesByFileSchema.infer

export const ResponsePaginationSchema = type({
  'prev_page?': type('string').describe('A URL that calls the previous page of the response.'),
  'next_page?': type('string').describe('A URL that calls the next page of the response.'),
}).describe(
  'If pagination is needed due to the length of the response, identifies the next and previous pages.',
)

export type ResponsePagination = typeof ResponsePaginationSchema.infer

export const ResponseCursorSchema = type({ 'before?': 'number', 'after?': 'number' }).describe(
  'Pagination cursor',
)

export type ResponseCursor = typeof ResponseCursorSchema.infer

export const ErrorResponsePayloadWithErrMessageSchema = type({
  status: type('number').describe('Status code'),
  err: type('string').describe('A string describing the error'),
}).describe('A response indicating an error occurred.')

export type ErrorResponsePayloadWithErrMessage =
  typeof ErrorResponsePayloadWithErrMessageSchema.infer

export const ErrorResponsePayloadWithErrorBooleanSchema = type({
  error: type('true').describe('For erroneous requests, this value is always `true`.'),
  status: type('number').describe('Status code'),
  message: type('string').describe('A string describing the error'),
}).describe('A response indicating an error occurred.')

export type ErrorResponsePayloadWithErrorBoolean =
  typeof ErrorResponsePayloadWithErrorBooleanSchema.infer

export const RoleSchema = type("'owner' | 'editor' | 'viewer'").describe(
  'The role of the user making the API request in relation to the resource.',
)

export type Role = typeof RoleSchema.infer

export const CreateTeamRequestSchema = type({
  name: type('string').describe('The name of the team.'),
  'description?': type('string | null').describe('A description of the team.'),
  sharing_audience_control: type(
    "'org_view' | 'org_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe(
    'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
  ),
  'org_discoverability?': type("'hidden' | 'discoverable' | null").describe(
    'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
  ),
  'workspace_id?': type('string | null').describe(
    'The workspace in which to create the team. Required for workspace audiences.',
  ),
  '+': 'reject',
}).describe('Properties for the team to create.')

export type CreateTeamRequest = typeof CreateTeamRequestSchema.infer

export const InviteTeamMembersRequestSchema = type({
  emails: type('string.email[]')
    .and(type('1 <= unknown[] <= 99'))
    .describe('The email addresses to invite.'),
  role: type("'viewer' | 'editor' | 'admin'").describe(
    'The role to grant each invited member. Existing roles are never downgraded.',
  ),
  '+': 'reject',
}).describe('Members to invite to a team and the role to assign them.')

export type InviteTeamMembersRequest = typeof InviteTeamMembersRequestSchema.infer

export const TeamSchema = type({
  id: type('string').describe('The unique identifier of the team.'),
  name: type('string').describe('The name of the team.'),
  description: type('string | null').describe('A description of the team.'),
  sharing_audience_control: type(
    "'org_view' | 'org_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe('The audience that can discover and join the team.'),
  org_discoverability: type("'hidden' | 'discoverable' | null").describe(
    'Whether organization members can discover an invite-only team.',
  ),
  workspace_id: type('string | null').describe('The workspace containing the team.'),
  owner_user_id: type('string | null').describe('The ID of the user who owns the team.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the team was created.'),
}).describe('A Figma team.')

export type Team = typeof TeamSchema.infer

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
      schema: type({
        name: type('string').describe('The name of the file as it appears in the editor.'),
        role: RoleSchema.describe(
          'The role of the user making the API request in relation to the file.',
        ),
        lastModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the file was last modified.'),
        editorType: type("'figma' | 'figjam'").describe(
          'The type of editor associated with this file.',
        ),
        'thumbnailUrl?': type('string').describe('A URL to a thumbnail image of the file.'),
        version: type('string').describe(
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        ),
        document: DocumentNodeSchema,
        components: type({ '[string]': ComponentSchema }).describe(
          'A mapping from component IDs to component metadata.',
        ),
        componentSets: type({ '[string]': ComponentSetSchema }).describe(
          'A mapping from component set IDs to component set metadata.',
        ),
        schemaVersion: type('number').describe(
          'The version of the file schema that this file uses.',
        ),
        styles: type({ '[string]': StyleSchema }).describe(
          'A mapping from style IDs to style metadata.',
        ),
        'linkAccess?': type('string').describe('The share permission level of the file link.'),
        'mainFileKey?': type('string').describe(
          'The key of the main file for this file. If present, this file is a component or component set.',
        ),
        'branches?': type(
          type({
            key: type('string').describe('The key of the branch.'),
            name: type('string').describe('The name of the branch.'),
            thumbnail_url: type('string').describe('A URL to a thumbnail image of the branch.'),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
          }),
        )
          .array()
          .describe('A list of branches for this file.'),
      }),
    },
  },
}
export const GetFileNodesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe('The name of the file as it appears in the editor.'),
        role: RoleSchema.describe(
          'The role of the user making the API request in relation to the file.',
        ),
        lastModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the file was last modified.'),
        editorType: type("'figma' | 'figjam'").describe(
          'The type of editor associated with this file.',
        ),
        thumbnailUrl: type('string').describe('A URL to a thumbnail image of the file.'),
        version: type('string').describe(
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        ),
        nodes: type({
          '[string]': type({
            document: NodeSchema,
            components: type({ '[string]': ComponentSchema }).describe(
              'A mapping from component IDs to component metadata.',
            ),
            componentSets: type({ '[string]': ComponentSetSchema }).describe(
              'A mapping from component set IDs to component set metadata.',
            ),
            schemaVersion: type('number').describe(
              'The version of the file schema that this file uses.',
            ),
            styles: type({ '[string]': StyleSchema }).describe(
              'A mapping from style IDs to style metadata.',
            ),
          }),
        }).describe('A mapping from node IDs to node metadata.'),
      }),
    },
  },
}
export const GetImagesResponseResponse = {
  description: 'Response from the GET /v1/images/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: type({
        err: type('null').describe('For successful requests, this value is always `null`.'),
        images: type({
          '[string]': type('string.url | null').describe('A URL to the requested image.'),
        }).describe('A map from node IDs to URLs of the rendered images.'),
      }),
    },
  },
}
export const GetImageFillsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  content: {
    'application/json': {
      schema: type({
        error: type('false').describe('For successful requests, this value is always `false`.'),
        status: type('200').describe('Status code'),
        meta: type({
          images: type({
            '[string]': type('string.url').describe('A URL to the requested image fill.'),
          }).describe('A map of image references to URLs of the image fills.'),
        }),
      }),
    },
  },
}
export const GetFileMetaResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  content: {
    'application/json': {
      schema: type({
        file: type({
          name: type('string').describe('The name of the file.'),
          'folder_name?': type('string').describe('The name of the project containing the file.'),
          last_touched_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC ISO 8601 time at which the file content was last modified.'),
          creator: UserSchema.describe('The user who created the file.'),
          'last_touched_by?': UserSchema.describe('The user who last modified the file contents.'),
          'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the file.'),
          editorType: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'sites' | 'make'").describe(
            'The type of editor associated with this file.',
          ),
          'role?': RoleSchema.describe(
            'The role of the user making the API request in relation to the file.',
          ),
          'link_access?': LinkAccessSchema.describe(
            'Access policy for users who have the link to the file.',
          ),
          'url?': type('string').describe('The URL of the file.'),
          'version?': type('string').describe(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        }).describe('The file metadata.'),
      }),
    },
  },
}
export const PostFileDuplicateResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  content: {
    'application/json': {
      schema: type({
        file_key: type('string').describe('The key of the newly created standalone file.'),
        name: type('string').describe('The name of the duplicated file.'),
        folder_id: type('string').describe('The ID of the folder containing the duplicated file.'),
        editor_type: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'make'").describe(
          'The type of editor associated with the duplicated file.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the duplicated file was created.'),
      }),
    },
  },
}
export const PostFileDuplicateErrorResponseResponse = {
  description: 'The request failed. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).or(
        ErrorResponsePayloadWithErrorBooleanSchema,
      ),
    },
  },
}
export const GetTeamProjectsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/projects endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe("The team's name."),
        projects: type(ProjectSchema).array().describe('An array of projects.'),
      }),
    },
  },
}
export const GetProjectMetaResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: type({
        id: type('string').describe('The unique identifier of the project.'),
        name: type('string').describe('The name of the project.'),
        thumbnail_url: type('string | null').describe(
          'A URL to a thumbnail image of the project. May be null if the project has no files.',
        ),
        file_count: type('number.integer').describe('The number of files in the project.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the project was last updated.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the project was created.'),
      }),
    },
  },
}
export const GetProjectFilesResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe("The project's name."),
        files: type(
          type({
            key: type('string').describe("The file's key."),
            name: type('string').describe("The file's name."),
            'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the file was last modified.'),
          }),
        )
          .array()
          .describe('An array of files.'),
      }),
    },
  },
}
export const CreateFolderResponseResponse = {
  description: 'Response containing the created Folder resource.',
  content: {
    'application/json': {
      schema: type(FolderSchema).and(
        type({
          sharing_audience_control: type(
            "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
          ).describe('The audience that can access the folder.'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which the folder was created.'),
        }),
      ),
    },
  },
}
export const GetTeamFoldersResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe("The team's name."),
        folders: type(FolderSchema)
          .array()
          .describe(
            "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
          ),
      }),
    },
  },
}
export const GetFolderFoldersResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe("The parent folder's name."),
        folders: type(FolderSchema)
          .array()
          .describe(
            "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
          ),
      }),
    },
  },
}
export const GetFolderMetaResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: type({
        id: type('string').describe('The ID of the folder.'),
        name: type('string').describe('The name of the folder.'),
        thumbnail_url: type('string | null').describe(
          'A URL to a thumbnail image of the folder. Null if the folder has no files.',
        ),
        file_count: type('number.integer').describe('The number of files in the folder.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the folder was last updated.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the folder was created.'),
      }),
    },
  },
}
export const GetFolderFilesResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  content: {
    'application/json': {
      schema: type({
        name: type('string').describe("The folder's name."),
        files: type(
          type({
            key: type('string').describe("The file's key."),
            name: type('string').describe("The file's name."),
            'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the file was last modified.'),
            'branches?': type(
              type({
                key: type('string').describe("The branch's file key."),
                name: type('string').describe("The branch's name."),
                'thumbnail_url?': type('string').describe("The branch's thumbnail URL."),
                last_modified: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
              }),
            )
              .array()
              .describe(
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
              ),
          }),
        )
          .array()
          .describe('An array of the files directly in the folder.'),
      }),
    },
  },
}
export const GetFileVersionsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  content: {
    'application/json': {
      schema: type({
        versions: type(VersionSchema).array().describe('An array of versions.'),
        pagination: ResponsePaginationSchema,
      }),
    },
  },
}
export const GetCommentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  content: {
    'application/json': {
      schema: type({ comments: type(CommentSchema).array().describe('An array of comments.') }),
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
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    },
  },
}
export const GetCommentReactionsResponseResponse = {
  description:
    'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: type({
        reactions: type(ReactionSchema).array().describe('An array of reactions.'),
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
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    },
  },
}
export const DeleteCommentReactionResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    },
  },
}
export const GetMeResponseResponse = {
  description: 'Response from the GET /v1/me endpoint.',
  content: {
    'application/json': {
      schema: type(UserSchema).and(
        type({
          email: type('string').describe(
            "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
          ),
        }),
      ),
    },
  },
}
export const GetTeamComponentsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          components: type(PublishedComponentSchema).array(),
          'cursor?': ResponseCursorSchema,
        }),
      }),
    },
  },
}
export const GetFileComponentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ components: type(PublishedComponentSchema).array() }),
      }),
    },
  },
}
export const GetComponentResponseResponse = {
  description: 'Response from the GET /v1/components/{key} endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PublishedComponentSchema,
      }),
    },
  },
}
export const GetTeamComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          component_sets: type(PublishedComponentSetSchema).array(),
          'cursor?': ResponseCursorSchema,
        }),
      }),
    },
  },
}
export const GetFileComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ component_sets: type(PublishedComponentSetSchema).array() }),
      }),
    },
  },
}
export const GetComponentSetResponseResponse = {
  description: 'Response from the GET /v1/component_sets/{key} endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PublishedComponentSetSchema,
      }),
    },
  },
}
export const GetTeamStylesResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ styles: type(PublishedStyleSchema).array(), 'cursor?': ResponseCursorSchema }),
      }),
    },
  },
}
export const GetFileStylesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ styles: type(PublishedStyleSchema).array() }),
      }),
    },
  },
}
export const GetStyleResponseResponse = {
  description: 'Response from the GET /v1/styles/{key} endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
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
      schema: type({
        webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.'),
        'pagination?': ResponsePaginationSchema,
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
      schema: type({ webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.') }),
    },
  },
}
export const GetWebhookRequestsResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  content: {
    'application/json': {
      schema: type({
        requests: type(WebhookV2RequestSchema).array().describe('An array of webhook requests.'),
      }),
    },
  },
}
export const GetActivityLogsResponseResponse = {
  description: 'Response from the GET /v1/activity_logs endpoint.',
  content: {
    'application/json': {
      schema: type({
        'status?': type('200').describe('The response status code.'),
        'error?': type('false').describe('For successful requests, this value is always `false`.'),
        'meta?': type({
          'activity_logs?': type(ActivityLogSchema)
            .array()
            .describe(
              'An array of activity logs sorted by timestamp in ascending order by default.',
            ),
          'cursor?': type('string').describe('Encodes the last event (the most recent event)'),
          'next_page?': type('boolean').describe('Whether there is a next page of events'),
        }),
      }),
    },
  },
}
export const PostDeveloperLogsResponseResponse = {
  description: 'Response from the POST /v1/developer_logs endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          items: type(DeveloperLogSchema)
            .array()
            .describe('An array of developer log entries sorted by timestamp in descending order.'),
          'cursor?': type('string | null').describe(
            'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
          ),
          has_more: type('boolean').describe(
            'Whether there are more results available after this page.',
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
      schema: type({
        rows: type(AiUsageDailyRowSchema)
          .array()
          .describe(
            'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          ),
        next_cursor: type('string').describe(
          'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
        ),
        has_next_page: type('boolean').describe(
          'Whether there is a next page of results to fetch.',
        ),
      }),
    },
  },
}
export const GetPaymentsResponseResponse = {
  description: 'Response from the GET /v1/payments endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PaymentInformationSchema,
      }),
    },
  },
}
export const GetLocalVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  content: {
    'application/json': {
      schema: type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          variables: type({ '[string]': LocalVariableSchema }).describe(
            'A map of variable ids to variables',
          ),
          variableCollections: type({ '[string]': LocalVariableCollectionSchema }).describe(
            'A map of variable collection ids to variable collections',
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
      schema: type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          variables: type({ '[string]': PublishedVariableSchema }).describe(
            'A map of variable ids to variables',
          ),
          variableCollections: type({ '[string]': PublishedVariableCollectionSchema }).describe(
            'A map of variable collection ids to variable collections',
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
      schema: type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          tempIdToRealId: type({ '[string]': 'string' }).describe(
            'A map of temporary ids in the request to the real ids of the newly created objects',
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
      schema: type({
        dev_resources: type(DevResourceSchema).array().describe('An array of dev resources.'),
      }),
    },
  },
}
export const PostDevResourcesResponseResponse = {
  description: 'Response from the POST /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: type({
        links_created: type(DevResourceSchema).array().describe('An array of links created.'),
        'errors?': type(
          type({
            'file_key?': type('string | null').describe('The file key.'),
            'node_id?': type('string | null').describe('The node id.'),
            error: type('string').describe('The error message.'),
          }),
        )
          .array()
          .describe('An array of errors.'),
      }),
    },
  },
}
export const PutDevResourcesResponseResponse = {
  description: 'Response from the PUT /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: type({
        'links_updated?': type(DevResourceSchema).array().describe('An array of links updated.'),
        'errors?': type(
          type({
            'id?': type('string').describe('The id of the dev resource.'),
            error: type('string').describe('The error message.'),
          }),
        )
          .array()
          .describe('An array of errors.'),
        links_created: 'unknown',
      }),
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
      schema: type({
        rows: type(type(LibraryAnalyticsComponentActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsComponentActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsComponentUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  content: {
    'application/json': {
      schema: type({
        rows: type(type(LibraryAnalyticsComponentUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsComponentUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  content: {
    'application/json': {
      schema: type({
        rows: type(type(LibraryAnalyticsStyleActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsStyleActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  content: {
    'application/json': {
      schema: type({
        rows: type(type(LibraryAnalyticsStyleUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsStyleUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  content: {
    'application/json': {
      schema: type({
        rows: type(type(LibraryAnalyticsVariableActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsVariableActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  content: {
    'application/json': {
      schema: type({
        rows: type(type(LibraryAnalyticsVariableUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsVariableUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    },
  },
}
export const GetOEmbedResponseResponse = {
  description: 'Response from the GET /v1/oembed endpoint.',
  content: {
    'application/json': {
      schema: type({
        version: type('string').describe('The oEmbed specification version. Always "1.0".'),
        type: type('string').describe('The oEmbed response type. Always "rich".'),
        title: type('string').describe('The title of the Figma file or published Make site.'),
        'key?': type('string').describe(
          'The key of the Figma file. Not present for published Makes',
        ),
        url: type('string').describe('The canonical URL of the resource.'),
        provider_name: type('string').describe(
          'The name of the content provider. Always "Figma" or "Make".',
        ),
        provider_url: type('string').describe(
          'The URL of the content provider\'s website. Always "https://www.figma.com".',
        ),
        cache_age: type('number.integer').describe(
          'Suggested cache lifetime for this response in seconds. Always 3600.',
        ),
        width: type('number.integer').describe('Width of the embed in pixels.'),
        height: type('number.integer').describe('Height of the embed in pixels.'),
        html: type('string').describe(
          'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
        ),
        'is_published_site?': type('boolean').describe(
          'Only present and "true" when the resource is a published Make.',
        ),
        'folder_name?': type('string').describe(
          'The name of the folder containing the file, if the file resides in a folder.',
        ),
        'thumbnail_url?': type('string').describe('URL of a thumbnail image for the file.'),
        'thumbnail_width?': type('number.integer').describe(
          'Width of the thumbnail image in pixels.',
        ),
        'thumbnail_height?': type('number.integer').describe(
          'Height of the thumbnail image in pixels.',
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
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('400').describe('Status code') }),
      ),
    },
  },
}
export const BadRequestErrorResponseWithErrorBooleanResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('400').describe('Status code') }),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrorBooleanResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('401').describe('Status code') }),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrMessageResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('401').describe('Status code') }),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrMessageResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('403').describe('Status code') }),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrorBooleanResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('403').describe('Status code') }),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrMessageResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('404').describe('Status code') }),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrorBooleanResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('404').describe('Status code') }),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrMessageResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('429').describe('Status code') }),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrorBooleanResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('429').describe('Status code') }),
      ),
    },
  },
}
export const NotImplementedErrorResponseWithErrMessageResponse = {
  description: 'The server does not support the functionality required to fulfill the request.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('501').describe('Status code') }),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrMessageResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrMessageSchema).and(
        type({ status: type('500').describe('Status code') }),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrorBooleanResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: type(ErrorResponsePayloadWithErrorBooleanSchema).and(
        type({ status: type('500').describe('Status code') }),
      ),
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
      schema: type({
        invites: type(
          type({
            email: type('string.email').describe('The normalized email address that was invited.'),
            role: type("'viewer' | 'editor' | 'admin'").describe(
              'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
            ),
          }),
        )
          .array()
          .describe(
            'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          ),
        errors: type(
          type({
            email: type('string.email').describe(
              'The normalized email address that could not be invited.',
            ),
            error: type('string').describe('A human-readable explanation of the failure.'),
          }),
        )
          .array()
          .describe(
            'The email addresses that could not be invited. The other addresses in the request are still processed.',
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
      schema: type(ErrorResponsePayloadWithErrMessageSchema).or(
        ErrorResponsePayloadWithErrorBooleanSchema,
      ),
    },
  },
}

export const getV1FilesFileKeyHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'version?': 'string',
      'ids?': 'string',
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'geometry?': 'string',
      'plugin_data?': 'string',
      'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      name: type('string').describe('The name of the file as it appears in the editor.'),
      role: RoleSchema.describe(
        'The role of the user making the API request in relation to the file.',
      ),
      lastModified: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the file was last modified.'),
      editorType: type("'figma' | 'figjam'").describe(
        'The type of editor associated with this file.',
      ),
      'thumbnailUrl?': type('string').describe('A URL to a thumbnail image of the file.'),
      version: type('string').describe(
        'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      ),
      document: DocumentNodeSchema,
      components: type({ '[string]': ComponentSchema }).describe(
        'A mapping from component IDs to component metadata.',
      ),
      componentSets: type({ '[string]': ComponentSetSchema }).describe(
        'A mapping from component set IDs to component set metadata.',
      ),
      schemaVersion: type('number').describe('The version of the file schema that this file uses.'),
      styles: type({ '[string]': StyleSchema }).describe(
        'A mapping from style IDs to style metadata.',
      ),
      'linkAccess?': type('string').describe('The share permission level of the file link.'),
      'mainFileKey?': type('string').describe(
        'The key of the main file for this file. If present, this file is a component or component set.',
      ),
      'branches?': type(
        type({
          key: type('string').describe('The key of the branch.'),
          name: type('string').describe('The name of the branch.'),
          thumbnail_url: type('string').describe('A URL to a thumbnail image of the branch.'),
          last_modified: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
        }),
      )
        .array()
        .describe('A list of branches for this file.'),
    })['~standard'],
  },
})

export const getV1FilesFileKeyNodesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      ids: 'string',
      'version?': 'string',
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'geometry?': 'string',
      'plugin_data?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      name: type('string').describe('The name of the file as it appears in the editor.'),
      role: RoleSchema.describe(
        'The role of the user making the API request in relation to the file.',
      ),
      lastModified: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the file was last modified.'),
      editorType: type("'figma' | 'figjam'").describe(
        'The type of editor associated with this file.',
      ),
      thumbnailUrl: type('string').describe('A URL to a thumbnail image of the file.'),
      version: type('string').describe(
        'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      ),
      nodes: type({
        '[string]': type({
          document: NodeSchema,
          components: type({ '[string]': ComponentSchema }).describe(
            'A mapping from component IDs to component metadata.',
          ),
          componentSets: type({ '[string]': ComponentSetSchema }).describe(
            'A mapping from component set IDs to component set metadata.',
          ),
          schemaVersion: type('number').describe(
            'The version of the file schema that this file uses.',
          ),
          styles: type({ '[string]': StyleSchema }).describe(
            'A mapping from style IDs to style metadata.',
          ),
        }),
      }).describe('A mapping from node IDs to node metadata.'),
    })['~standard'],
  },
})

export const getV1ImagesFileKeyHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      ids: 'string',
      'version?': 'string',
      'scale?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0.01 & number <= 4'),
      'format?': "'jpg' | 'png' | 'svg' | 'pdf'",
      'svg_outline_text?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'svg_include_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'svg_include_node_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'svg_simplify_stroke?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contents_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'use_absolute_bounds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      err: type('null').describe('For successful requests, this value is always `null`.'),
      images: type({
        '[string]': type('string.url | null').describe('A URL to the requested image.'),
      }).describe('A map from node IDs to URLs of the rendered images.'),
    })['~standard'],
  },
})

export const getV1FilesFileKeyImagesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      error: type('false').describe('For successful requests, this value is always `false`.'),
      status: type('200').describe('Status code'),
      meta: type({
        images: type({
          '[string]': type('string.url').describe('A URL to the requested image fill.'),
        }).describe('A map of image references to URLs of the image fills.'),
      }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyMetaHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      file: type({
        name: type('string').describe('The name of the file.'),
        'folder_name?': type('string').describe('The name of the project containing the file.'),
        last_touched_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the file content was last modified.'),
        creator: UserSchema.describe('The user who created the file.'),
        'last_touched_by?': UserSchema.describe('The user who last modified the file contents.'),
        'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the file.'),
        editorType: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'sites' | 'make'").describe(
          'The type of editor associated with this file.',
        ),
        'role?': RoleSchema.describe(
          'The role of the user making the API request in relation to the file.',
        ),
        'link_access?': LinkAccessSchema.describe(
          'Access policy for users who have the link to the file.',
        ),
        'url?': type('string').describe('The URL of the file.'),
        'version?': type('string').describe(
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        ),
      }).describe('The file metadata.'),
    })['~standard'],
  },
})

export const postV1FilesFileKeyDuplicateHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      folder_id: type('string').describe('The ID of the folder to create the duplicated file in.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      file_key: type('string').describe('The key of the newly created standalone file.'),
      name: type('string').describe('The name of the duplicated file.'),
      folder_id: type('string').describe('The ID of the folder containing the duplicated file.'),
      editor_type: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'make'").describe(
        'The type of editor associated with the duplicated file.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the duplicated file was created.'),
    })['~standard'],
  },
})

export const postV1TeamsHandler = defineHandler({
  json: { '~standard': CreateTeamRequestSchema['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getV1TeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const postV1TeamsTeamIdInvitesHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  json: { '~standard': InviteTeamMembersRequestSchema['~standard'] },
  response: {
    '~standard': type({
      invites: type(
        type({
          email: type('string.email').describe('The normalized email address that was invited.'),
          role: type("'viewer' | 'editor' | 'admin'").describe(
            'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
          ),
        }),
      )
        .array()
        .describe(
          'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
        ),
      errors: type(
        type({
          email: type('string.email').describe(
            'The normalized email address that could not be invited.',
          ),
          error: type('string').describe('A human-readable explanation of the failure.'),
        }),
      )
        .array()
        .describe(
          'The email addresses that could not be invited. The other addresses in the request are still processed.',
        ),
    })['~standard'],
  },
})

export const getV1TeamsTeamIdProjectsHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: type('string').describe("The team's name."),
      projects: type(ProjectSchema).array().describe('An array of projects.'),
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdMetaHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string').describe('The unique identifier of the project.'),
      name: type('string').describe('The name of the project.'),
      thumbnail_url: type('string | null').describe(
        'A URL to a thumbnail image of the project. May be null if the project has no files.',
      ),
      file_count: type('number.integer').describe('The number of files in the project.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the project was last updated.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the project was created.'),
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdFilesHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      name: type('string').describe("The project's name."),
      files: type(
        type({
          key: type('string').describe("The file's key."),
          name: type('string').describe("The file's name."),
          'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
          last_modified: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC ISO 8601 time at which the file was last modified.'),
        }),
      )
        .array()
        .describe('An array of files.'),
    })['~standard'],
  },
})

export const postV1TeamsTeamIdFoldersHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  json: { '~standard': CreateFolderRequestSchema['~standard'] },
  response: {
    '~standard': type(FolderSchema).and(
      type({
        sharing_audience_control: type(
          "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
        ).describe('The audience that can access the folder.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the folder was created.'),
      }),
    )['~standard'],
  },
})

export const getV1FilesFileKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number <= 50'),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      versions: type(VersionSchema).array().describe('An array of versions.'),
      pagination: ResponsePaginationSchema,
    })['~standard'],
  },
})

export const getV1FilesFileKeyCommentsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'as_md?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ comments: type(CommentSchema).array().describe('An array of comments.') })[
      '~standard'
    ],
  },
})

export const postV1FilesFileKeyCommentsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      message: type('string').describe('The text contents of the comment to post.'),
      'comment_id?': type('string').describe(
        'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
      ),
      'client_meta?': type(type(type(VectorSchema).or(FrameOffsetSchema)).or(RegionSchema))
        .or(FrameOffsetRegionSchema)
        .describe('The position where to place the comment.'),
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteV1FilesFileKeyCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string', comment_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
    })['~standard'],
  },
})

export const getV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string', comment_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'cursor?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      reactions: type(ReactionSchema).array().describe('An array of reactions.'),
      pagination: ResponsePaginationSchema,
    })['~standard'],
  },
})

export const postV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string', comment_id: 'string' })['~standard'] },
  json: { '~standard': type({ emoji: EmojiSchema })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
    })['~standard'],
  },
})

export const deleteV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string', comment_id: 'string' })['~standard'] },
  query: { '~standard': type({ emoji: EmojiSchema })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
    })['~standard'],
  },
})

export const getV1MeHandler = defineHandler({
  response: {
    '~standard': type(UserSchema).and(
      type({
        email: type('string').describe(
          "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
        ),
      }),
    )['~standard'],
  },
})

export const getV1TeamsTeamIdComponentsHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        components: type(PublishedComponentSchema).array(),
        'cursor?': ResponseCursorSchema,
      }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyComponentsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({ components: type(PublishedComponentSchema).array() }),
    })['~standard'],
  },
})

export const getV1ComponentsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: PublishedComponentSchema,
    })['~standard'],
  },
})

export const getV1TeamsTeamIdComponentSetsHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        component_sets: type(PublishedComponentSetSchema).array(),
        'cursor?': ResponseCursorSchema,
      }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyComponentSetsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({ component_sets: type(PublishedComponentSetSchema).array() }),
    })['~standard'],
  },
})

export const getV1ComponentSetsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: PublishedComponentSetSchema,
    })['~standard'],
  },
})

export const getV1TeamsTeamIdStylesHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({ styles: type(PublishedStyleSchema).array(), 'cursor?': ResponseCursorSchema }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyStylesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({ styles: type(PublishedStyleSchema).array() }),
    })['~standard'],
  },
})

export const getV1StylesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The status of the request.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: PublishedStyleSchema,
    })['~standard'],
  },
})

export const getV1ActivityLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'events?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('200').describe('The response status code.'),
      'error?': type('false').describe('For successful requests, this value is always `false`.'),
      'meta?': type({
        'activity_logs?': type(ActivityLogSchema)
          .array()
          .describe('An array of activity logs sorted by timestamp in ascending order by default.'),
        'cursor?': type('string').describe('Encodes the last event (the most recent event)'),
        'next_page?': type('boolean').describe('Whether there is a next page of events'),
      }),
    })['~standard'],
  },
})

export const postV1DeveloperLogsHandler = defineHandler({
  json: {
    '~standard': type({
      'token_type?': type("'plan_access_token' | 'developer_token' | 'oauth_token'").describe(
        'Filter by the type of token used for authentication.',
      ),
      'token?': type('string').describe(
        'Filter by token value(s). Multiple values can be separated by commas.',
      ),
      'token_name?': type('string').describe(
        'Filter by token name prefix(es). Multiple values can be separated by commas.',
      ),
      'user_email?': type('string').describe(
        'Filter by user email prefix(es). Multiple values can be separated by commas.',
      ),
      'ip_address?': type('string').describe(
        'Filter by IP address prefix(es). Multiple values can be separated by commas.',
      ),
      'event_source?': type("'rest_api' | 'mcp_server'").describe('Filter by event source.'),
      'date_range?': type("'last_24h' | 'last_7d' | 'last_30d'").describe('Filter by date range.'),
      'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of entries to return.',
      ),
      'cursor?': type('string').describe(
        'A cursor returned from a previous request, used for pagination.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The response status code.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        items: type(DeveloperLogSchema)
          .array()
          .describe('An array of developer log entries sorted by timestamp in descending order.'),
        'cursor?': type('string | null').describe(
          'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
        ),
        has_more: type('boolean').describe(
          'Whether there are more results available after this page.',
        ),
      }),
    })['~standard'],
  },
})

export const getV1AiUsageDailyHandler = defineHandler({
  query: {
    '~standard': type({
      start_date: 'string',
      end_date: 'string',
      'user_email?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(AiUsageDailyRowSchema)
        .array()
        .describe(
          'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
        ),
      next_cursor: type('string').describe(
        'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
      ),
      has_next_page: type('boolean').describe('Whether there is a next page of results to fetch.'),
    })['~standard'],
  },
})

export const getV1PaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'plugin_payment_token?': 'string',
      'user_id?': 'string',
      'community_file_id?': 'string',
      'plugin_id?': 'string',
      'widget_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The response status code.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: PaymentInformationSchema,
    })['~standard'],
  },
})

export const getV1FilesFileKeyVariablesLocalHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The response status code.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        variables: type({ '[string]': LocalVariableSchema }).describe(
          'A map of variable ids to variables',
        ),
        variableCollections: type({ '[string]': LocalVariableCollectionSchema }).describe(
          'A map of variable collection ids to variable collections',
        ),
      }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyVariablesPublishedHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: type('200').describe('The response status code.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        variables: type({ '[string]': PublishedVariableSchema }).describe(
          'A map of variable ids to variables',
        ),
        variableCollections: type({ '[string]': PublishedVariableCollectionSchema }).describe(
          'A map of variable collection ids to variable collections',
        ),
      }),
    })['~standard'],
  },
})

export const postV1FilesFileKeyVariablesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'variableCollections?': type(VariableCollectionChangeSchema)
        .array()
        .describe('For creating, updating, and deleting variable collections.'),
      'variableModes?': type(VariableModeChangeSchema)
        .array()
        .describe('For creating, updating, and deleting modes within variable collections.'),
      'variables?': type(VariableChangeSchema)
        .array()
        .describe('For creating, updating, and deleting variables.'),
      'variableModeValues?': type(VariableModeValueSchema)
        .array()
        .describe('For setting a specific value, given a variable and a mode.'),
    }).narrow((data) => Object.keys(data).length >= 1)['~standard'],
  },
  response: {
    '~standard': type({
      status: type('200').describe('The response status code.'),
      error: type('false').describe('For successful requests, this value is always `false`.'),
      meta: type({
        tempIdToRealId: type({ '[string]': 'string' }).describe(
          'A map of temporary ids in the request to the real ids of the newly created objects',
        ),
      }),
    })['~standard'],
  },
})

export const getV1FilesFileKeyDevResourcesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'node_ids?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      dev_resources: type(DevResourceSchema).array().describe('An array of dev resources.'),
    })['~standard'],
  },
})

export const putV1DevResourcesHandler = defineHandler({
  json: {
    '~standard': type({
      dev_resources: type(
        type({
          id: type('string').describe('Unique identifier of the dev resource'),
          'name?': type('string').describe('The name of the dev resource.'),
          'url?': type('string').describe('The URL of the dev resource.'),
        }),
      )
        .array()
        .describe('An array of dev resources.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'links_updated?': type(DevResourceSchema).array().describe('An array of links updated.'),
      'errors?': type(
        type({
          'id?': type('string').describe('The id of the dev resource.'),
          error: type('string').describe('The error message.'),
        }),
      )
        .array()
        .describe('An array of errors.'),
      links_created: 'unknown',
    })['~standard'],
  },
})

export const postV1DevResourcesHandler = defineHandler({
  json: {
    '~standard': type({
      dev_resources: type(
        type({
          name: type('string').describe('The name of the dev resource.'),
          url: type('string').describe('The URL of the dev resource.'),
          file_key: type('string').describe('The file key where the dev resource belongs.'),
          node_id: type('string').describe('The target node to attach the dev resource to.'),
        }),
      )
        .array()
        .describe('An array of dev resources.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      links_created: type(DevResourceSchema).array().describe('An array of links created.'),
      'errors?': type(
        type({
          'file_key?': type('string | null').describe('The file key.'),
          'node_id?': type('string | null').describe('The node id.'),
          error: type('string').describe('The error message.'),
        }),
      )
        .array()
        .describe('An array of errors.'),
    })['~standard'],
  },
})

export const deleteV1FilesFileKeyDevResourcesDevResourceIdHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string', dev_resource_id: 'string' })['~standard'] },
})

export const getV1AnalyticsLibrariesFileKeyComponentActionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      group_by: "'component' | 'team'",
      'start_date?': 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsComponentActionsByAssetSchema).array())
        .or(type(LibraryAnalyticsComponentActionsByTeamSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1AnalyticsLibrariesFileKeyComponentUsagesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'cursor?': 'string', group_by: "'component' | 'file'" })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsComponentUsagesByAssetSchema).array())
        .or(type(LibraryAnalyticsComponentUsagesByFileSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1AnalyticsLibrariesFileKeyStyleActionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      group_by: "'style' | 'team'",
      'start_date?': 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsStyleActionsByAssetSchema).array())
        .or(type(LibraryAnalyticsStyleActionsByTeamSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1AnalyticsLibrariesFileKeyStyleUsagesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'cursor?': 'string', group_by: "'style' | 'file'" })['~standard'] },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsStyleUsagesByAssetSchema).array())
        .or(type(LibraryAnalyticsStyleUsagesByFileSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1AnalyticsLibrariesFileKeyVariableActionsHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      group_by: "'variable' | 'team'",
      'start_date?': 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsVariableActionsByAssetSchema).array())
        .or(type(LibraryAnalyticsVariableActionsByTeamSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1AnalyticsLibrariesFileKeyVariableUsagesHandler = defineHandler({
  param: { '~standard': type({ file_key: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'cursor?': 'string', group_by: "'variable' | 'file'" })['~standard'],
  },
  response: {
    '~standard': type({
      rows: type(type(LibraryAnalyticsVariableUsagesByAssetSchema).array())
        .or(type(LibraryAnalyticsVariableUsagesByFileSchema).array())
        .describe('An array of analytics data.'),
      next_page: type('boolean').describe(
        'Whether there is a next page of data that can be fetched.',
      ),
      'cursor?': type('string').describe(
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      ),
    })['~standard'],
  },
})

export const getV1OembedHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'maxwidth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxheight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      version: type('string').describe('The oEmbed specification version. Always "1.0".'),
      type: type('string').describe('The oEmbed response type. Always "rich".'),
      title: type('string').describe('The title of the Figma file or published Make site.'),
      'key?': type('string').describe('The key of the Figma file. Not present for published Makes'),
      url: type('string').describe('The canonical URL of the resource.'),
      provider_name: type('string').describe(
        'The name of the content provider. Always "Figma" or "Make".',
      ),
      provider_url: type('string').describe(
        'The URL of the content provider\'s website. Always "https://www.figma.com".',
      ),
      cache_age: type('number.integer').describe(
        'Suggested cache lifetime for this response in seconds. Always 3600.',
      ),
      width: type('number.integer').describe('Width of the embed in pixels.'),
      height: type('number.integer').describe('Height of the embed in pixels.'),
      html: type('string').describe(
        'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
      ),
      'is_published_site?': type('boolean').describe(
        'Only present and "true" when the resource is a published Make.',
      ),
      'folder_name?': type('string').describe(
        'The name of the folder containing the file, if the file resides in a folder.',
      ),
      'thumbnail_url?': type('string').describe('URL of a thumbnail image for the file.'),
      'thumbnail_width?': type('number.integer').describe(
        'Width of the thumbnail image in pixels.',
      ),
      'thumbnail_height?': type('number.integer').describe(
        'Height of the thumbnail image in pixels.',
      ),
    })['~standard'],
  },
})

export const getV2TeamsTeamIdFoldersHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: type('string').describe("The team's name."),
      folders: type(FolderSchema)
        .array()
        .describe(
          "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
        ),
    })['~standard'],
  },
})

export const getV2FoldersFolderIdFoldersHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: type('string').describe("The parent folder's name."),
      folders: type(FolderSchema)
        .array()
        .describe(
          "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
        ),
    })['~standard'],
  },
})

export const getV2FoldersFolderIdFilesHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      name: type('string').describe("The folder's name."),
      files: type(
        type({
          key: type('string').describe("The file's key."),
          name: type('string').describe("The file's name."),
          'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
          last_modified: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC ISO 8601 time at which the file was last modified.'),
          'branches?': type(
            type({
              key: type('string').describe("The branch's file key."),
              name: type('string').describe("The branch's name."),
              'thumbnail_url?': type('string').describe("The branch's thumbnail URL."),
              last_modified: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
            }),
          )
            .array()
            .describe(
              "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
            ),
        }),
      )
        .array()
        .describe('An array of the files directly in the folder.'),
    })['~standard'],
  },
})

export const getV2FoldersFolderIdMetaHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string').describe('The ID of the folder.'),
      name: type('string').describe('The name of the folder.'),
      thumbnail_url: type('string | null').describe(
        'A URL to a thumbnail image of the folder. Null if the folder has no files.',
      ),
      file_count: type('number.integer').describe('The number of files in the folder.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the folder was last updated.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC ISO 8601 time at which the folder was created.'),
    })['~standard'],
  },
})

export const getV2WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'context?': 'string',
      'context_id?': 'string',
      'plan_api_id?': 'string',
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.'),
      'pagination?': ResponsePaginationSchema,
    })['~standard'],
  },
})

export const postV2WebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      event_type: WebhookV2EventSchema,
      'team_id?': type('string').describe(
        "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
      ),
      context: type('string').describe(
        'Context to create the webhook for. Must be "team", "project", or "file".',
      ),
      context_id: type('string').describe(
        'The id of the context you want to receive updates about.',
      ),
      endpoint: type('string').describe(
        'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
      ),
      passcode: type('string').describe(
        'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
      ),
      'status?': WebhookV2StatusSchema.describe(
        'State of the webhook, including any error state it may be in',
      ),
      'description?': type('string').describe(
        'User provided description or name for the webhook. Max length 150 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      event_type: WebhookV2EventSchema,
      endpoint: type('string').describe(
        'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
      ),
      passcode: type('string').describe(
        'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
      ),
      'status?': WebhookV2StatusSchema.describe(
        'State of the webhook, including any error state it may be in',
      ),
      'description?': type('string').describe(
        'User provided description or name for the webhook. Max length 150 characters.',
      ),
      team_id: 'unknown',
    })['~standard'],
  },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const getV2TeamsTeamIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.'),
    })['~standard'],
  },
})

export const getV2WebhooksWebhookIdRequestsHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      requests: type(WebhookV2RequestSchema).array().describe('An array of webhook requests.'),
    })['~standard'],
  },
})
