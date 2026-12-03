import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const VariableAliasSchema = z
  .object({
    type: z.literal('VARIABLE_ALIAS'),
    id: z
      .string()
      .meta({
        description:
          'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
      }),
  })
  .meta({ description: 'Contains a variable alias' })

export type VariableAlias = z.infer<typeof VariableAliasSchema>

export const IsLayerTraitSchema = z.object({
  id: z
    .string()
    .meta({ description: 'A string uniquely identifying this node within the document.' }),
  name: z.string().meta({ description: 'The name given to the node by the user in the tool.' }),
  type: z.string().meta({ description: 'The type of the node' }),
  visible: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether or not the node is visible on the canvas.' })
    .exactOptional(),
  locked: z
    .boolean()
    .default(false)
    .meta({ description: 'If true, layer is locked and cannot be edited' })
    .exactOptional(),
  isFixed: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether the layer is fixed while the parent is scrolling',
      deprecated: true,
    })
    .exactOptional(),
  scrollBehavior: z
    .enum(['SCROLLS', 'FIXED', 'STICKY_SCROLLS'])
    .default('SCROLLS')
    .meta({ description: 'How layer should be treated when the frame is resized' }),
  rotation: z
    .number()
    .default(0)
    .meta({ description: 'The rotation of the node, if not 0.' })
    .exactOptional(),
  componentPropertyReferences: z
    .record(z.string(), z.string())
    .meta({
      description:
        "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
    })
    .exactOptional(),
  pluginData: z
    .any()
    .meta({
      description:
        'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
    })
    .exactOptional(),
  sharedPluginData: z
    .any()
    .meta({
      description:
        'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
    })
    .exactOptional(),
  boundVariables: z
    .object({
      size: z
        .object({ x: VariableAliasSchema.exactOptional(), y: VariableAliasSchema.exactOptional() })
        .exactOptional(),
      individualStrokeWeights: z
        .object({
          top: VariableAliasSchema.exactOptional(),
          bottom: VariableAliasSchema.exactOptional(),
          left: VariableAliasSchema.exactOptional(),
          right: VariableAliasSchema.exactOptional(),
        })
        .exactOptional(),
      characters: VariableAliasSchema.exactOptional(),
      itemSpacing: VariableAliasSchema.exactOptional(),
      paddingLeft: VariableAliasSchema.exactOptional(),
      paddingRight: VariableAliasSchema.exactOptional(),
      paddingTop: VariableAliasSchema.exactOptional(),
      paddingBottom: VariableAliasSchema.exactOptional(),
      visible: VariableAliasSchema.exactOptional(),
      topLeftRadius: VariableAliasSchema.exactOptional(),
      topRightRadius: VariableAliasSchema.exactOptional(),
      bottomLeftRadius: VariableAliasSchema.exactOptional(),
      bottomRightRadius: VariableAliasSchema.exactOptional(),
      minWidth: VariableAliasSchema.exactOptional(),
      maxWidth: VariableAliasSchema.exactOptional(),
      minHeight: VariableAliasSchema.exactOptional(),
      maxHeight: VariableAliasSchema.exactOptional(),
      counterAxisSpacing: VariableAliasSchema.exactOptional(),
      opacity: VariableAliasSchema.exactOptional(),
      fontFamily: z.array(VariableAliasSchema).exactOptional(),
      fontSize: z.array(VariableAliasSchema).exactOptional(),
      fontStyle: z.array(VariableAliasSchema).exactOptional(),
      fontWeight: z.array(VariableAliasSchema).exactOptional(),
      letterSpacing: z.array(VariableAliasSchema).exactOptional(),
      lineHeight: z.array(VariableAliasSchema).exactOptional(),
      paragraphSpacing: z.array(VariableAliasSchema).exactOptional(),
      paragraphIndent: z.array(VariableAliasSchema).exactOptional(),
      fills: z.array(VariableAliasSchema).exactOptional(),
      strokes: z.array(VariableAliasSchema).exactOptional(),
      componentProperties: z.record(z.string(), VariableAliasSchema).exactOptional(),
      textRangeFills: z.array(VariableAliasSchema).exactOptional(),
      effects: z.array(VariableAliasSchema).exactOptional(),
      layoutGrids: z.array(VariableAliasSchema).exactOptional(),
      rectangleCornerRadii: z
        .object({
          RECTANGLE_TOP_LEFT_CORNER_RADIUS: VariableAliasSchema.exactOptional(),
          RECTANGLE_TOP_RIGHT_CORNER_RADIUS: VariableAliasSchema.exactOptional(),
          RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS: VariableAliasSchema.exactOptional(),
          RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS: VariableAliasSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
    })
    .exactOptional(),
  explicitVariableModes: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
    })
    .exactOptional(),
})

export type IsLayerTrait = z.infer<typeof IsLayerTraitSchema>

export const BlendModeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
  })

export type BlendMode = z.infer<typeof BlendModeSchema>

export const HasBlendModeAndOpacityTraitSchema = z.object({
  blendMode: BlendModeSchema.meta({
    description:
      'How this node blends with nodes behind it in the scene (see blend mode section for more details)',
  }),
  opacity: z
    .number()
    .min(0)
    .max(1)
    .default(1)
    .meta({ description: 'Opacity of the node' })
    .exactOptional(),
})

export type HasBlendModeAndOpacityTrait = z.infer<typeof HasBlendModeAndOpacityTraitSchema>

export const RectangleSchema = z
  .object({
    x: z.number().meta({ description: 'X coordinate of top left corner of the rectangle.' }),
    y: z.number().meta({ description: 'Y coordinate of top left corner of the rectangle.' }),
    width: z.number().meta({ description: 'Width of the rectangle.' }),
    height: z.number().meta({ description: 'Height of the rectangle.' }),
  })
  .meta({ description: 'A rectangle that expresses a bounding box in absolute coordinates.' })

export type Rectangle = z.infer<typeof RectangleSchema>

export const LayoutConstraintSchema = z
  .object({
    vertical: z
      .enum(['TOP', 'BOTTOM', 'CENTER', 'TOP_BOTTOM', 'SCALE'])
      .meta({
        description:
          'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
      }),
    horizontal: z
      .enum(['LEFT', 'RIGHT', 'CENTER', 'LEFT_RIGHT', 'SCALE'])
      .meta({
        description:
          'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
      }),
  })
  .meta({ description: 'Layout constraint relative to containing Frame' })

export type LayoutConstraint = z.infer<typeof LayoutConstraintSchema>

export const TransformSchema = z
  .array(z.array(z.number()).length(3))
  .length(2)
  .meta({
    description:
      'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
  })

export type Transform = z.infer<typeof TransformSchema>

export const VectorSchema = z
  .object({
    x: z.number().meta({ description: 'X coordinate of the vector.' }),
    y: z.number().meta({ description: 'Y coordinate of the vector.' }),
  })
  .meta({ description: 'A 2d vector.' })

export type Vector = z.infer<typeof VectorSchema>

export const HasLayoutTraitSchema = z.object({
  absoluteBoundingBox: z
    .xor([RectangleSchema, z.null()])
    .meta({ description: 'Bounding box of the node in absolute space coordinates.' }),
  absoluteRenderBounds: z
    .xor([RectangleSchema, z.null()])
    .meta({
      description:
        "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
    }),
  preserveRatio: z
    .boolean()
    .default(false)
    .meta({ description: 'Keep height and width constrained to same ratio.' })
    .exactOptional(),
  constraints: LayoutConstraintSchema.meta({
    description: 'Horizontal and vertical layout constraints for node.',
  }).exactOptional(),
  relativeTransform: TransformSchema.meta({
    description:
      'The top two rows of a matrix that represents the 2D transform of this node relative to its parent. The bottom row of the matrix is implicitly always (0, 0, 1). Use to transform coordinates in geometry. Only present if `geometry=paths` is passed.',
  }).exactOptional(),
  size: VectorSchema.meta({
    description:
      'Width and height of element. This is different from the width and height of the bounding box in that the absolute bounding box represents the element after scaling and rotation. Only present if `geometry=paths` is passed.',
  }).exactOptional(),
  layoutAlign: z
    .enum(['INHERIT', 'STRETCH', 'MIN', 'CENTER', 'MAX'])
    .meta({
      description:
        '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
    })
    .exactOptional(),
  layoutGrow: z
    .union([z.literal(0), z.literal(1)])
    .default(0)
    .meta({
      description:
        "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
    })
    .exactOptional(),
  layoutPositioning: z
    .enum(['AUTO', 'ABSOLUTE'])
    .default('AUTO')
    .meta({
      description:
        "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
    })
    .exactOptional(),
  minWidth: z
    .number()
    .default(0)
    .meta({
      description:
        'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    })
    .exactOptional(),
  maxWidth: z
    .number()
    .default(0)
    .meta({
      description:
        'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    })
    .exactOptional(),
  minHeight: z
    .number()
    .default(0)
    .meta({
      description:
        'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    })
    .exactOptional(),
  maxHeight: z
    .number()
    .default(0)
    .meta({
      description:
        'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
    })
    .exactOptional(),
  layoutSizingHorizontal: z
    .enum(['FIXED', 'HUG', 'FILL'])
    .meta({
      description:
        'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
    })
    .exactOptional(),
  layoutSizingVertical: z
    .enum(['FIXED', 'HUG', 'FILL'])
    .meta({
      description:
        'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
    })
    .exactOptional(),
  gridRowCount: z
    .number()
    .meta({
      description:
        'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridColumnCount: z
    .number()
    .meta({
      description:
        'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridRowGap: z
    .number()
    .default(0)
    .meta({
      description:
        'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridColumnGap: z
    .number()
    .default(0)
    .meta({
      description:
        'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridColumnsSizing: z
    .string()
    .meta({
      description:
        'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridRowsSizing: z
    .string()
    .meta({
      description:
        'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridChildHorizontalAlign: z
    .enum(['AUTO', 'MIN', 'CENTER', 'MAX'])
    .meta({
      description:
        'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridChildVerticalAlign: z
    .enum(['AUTO', 'MIN', 'CENTER', 'MAX'])
    .meta({
      description:
        'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridRowSpan: z
    .number()
    .default(1)
    .meta({
      description:
        'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridColumnSpan: z
    .number()
    .default(1)
    .meta({
      description:
        'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridRowAnchorIndex: z
    .number()
    .default(0)
    .meta({
      description:
        'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
  gridColumnAnchorIndex: z
    .number()
    .default(0)
    .meta({
      description:
        'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
    })
    .exactOptional(),
})

export type HasLayoutTrait = z.infer<typeof HasLayoutTraitSchema>

export const RGBASchema = z
  .object({
    r: z.number().min(0).max(1).meta({ description: 'Red channel value, between 0 and 1.' }),
    g: z.number().min(0).max(1).meta({ description: 'Green channel value, between 0 and 1.' }),
    b: z.number().min(0).max(1).meta({ description: 'Blue channel value, between 0 and 1.' }),
    a: z.number().min(0).max(1).meta({ description: 'Alpha channel value, between 0 and 1.' }),
  })
  .meta({ description: 'An RGBA color' })

export type RGBA = z.infer<typeof RGBASchema>

export const BasePaintSchema = z.object({
  visible: z.boolean().default(true).meta({ description: 'Is the paint enabled?' }).exactOptional(),
  opacity: z
    .number()
    .min(0)
    .max(1)
    .default(1)
    .meta({
      description:
        'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
    })
    .exactOptional(),
  blendMode: BlendModeSchema.meta({
    description: 'How this node blends with nodes behind it in the scene',
  }),
})

export type BasePaint = z.infer<typeof BasePaintSchema>

export const SolidPaintSchema = z.intersection(
  z
    .object({
      type: z
        .literal('SOLID')
        .meta({
          description:
            'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
      color: RGBASchema.meta({ description: 'Solid color of the paint' }),
      boundVariables: z
        .object({ color: VariableAliasSchema.exactOptional() })
        .meta({ description: 'The variables bound to a particular field on this paint' })
        .exactOptional(),
    })
    .meta({ description: 'A solid color' }),
  BasePaintSchema,
)

export type SolidPaint = z.infer<typeof SolidPaintSchema>

export const ColorStopSchema = z
  .object({
    position: z
      .number()
      .meta({ description: 'Value between 0 and 1 representing position along gradient axis.' }),
    color: RGBASchema.meta({ description: 'Color attached to corresponding position.' }),
    boundVariables: z
      .object({ color: VariableAliasSchema.exactOptional() })
      .meta({ description: 'The variables bound to a particular gradient stop' })
      .exactOptional(),
  })
  .meta({
    description:
      'A single color stop with its position along the gradient axis, color, and bound variables if any',
  })

export type ColorStop = z.infer<typeof ColorStopSchema>

export const GradientPaintSchema = z.intersection(
  z
    .object({
      type: z
        .enum(['GRADIENT_LINEAR', 'GRADIENT_RADIAL', 'GRADIENT_ANGULAR', 'GRADIENT_DIAMOND'])
        .meta({
          description:
            "The string literal representing the paint's type. Always check the `type` before reading other properties.",
        }),
      gradientHandlePositions: z
        .array(VectorSchema)
        .meta({
          description:
            'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
        }),
      gradientStops: z
        .array(ColorStopSchema)
        .meta({
          description:
            'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
        }),
    })
    .meta({ description: 'A gradient' }),
  BasePaintSchema,
)

export type GradientPaint = z.infer<typeof GradientPaintSchema>

export const ImageFiltersSchema = z
  .object({
    exposure: z.number().default(0).exactOptional(),
    contrast: z.number().default(0).exactOptional(),
    saturation: z.number().default(0).exactOptional(),
    temperature: z.number().default(0).exactOptional(),
    tint: z.number().default(0).exactOptional(),
    highlights: z.number().default(0).exactOptional(),
    shadows: z.number().default(0).exactOptional(),
  })
  .meta({ description: 'Image filters to apply to the node.' })

export type ImageFilters = z.infer<typeof ImageFiltersSchema>

export const ImagePaintSchema = z.intersection(
  z
    .object({
      type: z
        .literal('IMAGE')
        .meta({
          description:
            'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
      scaleMode: z
        .enum(['FILL', 'FIT', 'TILE', 'STRETCH'])
        .meta({ description: 'Image scaling mode.' }),
      imageRef: z
        .string()
        .meta({
          description:
            'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
        }),
      imageTransform: TransformSchema.meta({
        description:
          'Affine transform applied to the image, only present if `scaleMode` is `STRETCH`',
      }).exactOptional(),
      scalingFactor: z
        .number()
        .meta({
          description: 'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
        })
        .exactOptional(),
      filters: ImageFiltersSchema.meta({
        description:
          'Defines what image filters have been applied to this paint, if any. If this property is not defined, no filters have been applied.',
      }).exactOptional(),
      rotation: z
        .number()
        .default(0)
        .meta({ description: 'Image rotation, in degrees.' })
        .exactOptional(),
      gifRef: z
        .string()
        .meta({
          description:
            'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
        })
        .exactOptional(),
    })
    .meta({ description: 'An image' }),
  BasePaintSchema,
)

export type ImagePaint = z.infer<typeof ImagePaintSchema>

export const PatternPaintSchema = z.intersection(
  z
    .object({
      type: z
        .literal('PATTERN')
        .meta({
          description:
            'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
        }),
      sourceNodeId: z
        .string()
        .meta({ description: 'The node id of the source node for the pattern' }),
      tileType: z
        .enum(['RECTANGULAR', 'HORIZONTAL_HEXAGONAL', 'VERTICAL_HEXAGONAL'])
        .meta({ description: 'The tile type for the pattern' }),
      scalingFactor: z.number().meta({ description: 'The scaling factor for the pattern' }),
      spacing: VectorSchema.meta({ description: 'The spacing for the pattern' }),
      horizontalAlignment: z
        .enum(['START', 'CENTER', 'END'])
        .meta({ description: 'The horizontal alignment for the pattern' }),
      verticalAlignment: z
        .enum(['START', 'CENTER', 'END'])
        .meta({ description: 'The vertical alignment for the pattern' }),
    })
    .meta({ description: 'A pattern' }),
  BasePaintSchema,
)

export type PatternPaint = z.infer<typeof PatternPaintSchema>

export const PaintSchema = z.xor([
  SolidPaintSchema,
  GradientPaintSchema,
  ImagePaintSchema,
  PatternPaintSchema,
])

export type Paint = z.infer<typeof PaintSchema>

export const MinimalFillsTraitSchema = z.object({
  fills: z.array(PaintSchema).meta({ description: 'An array of fill paints applied to the node.' }),
  styles: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
    })
    .exactOptional(),
})

export type MinimalFillsTrait = z.infer<typeof MinimalFillsTraitSchema>

export const MinimalStrokesTraitSchema = z.object({
  strokes: z
    .array(PaintSchema)
    .meta({ description: 'An array of stroke paints applied to the node.' })
    .exactOptional(),
  strokeWeight: z
    .number()
    .default(1)
    .meta({ description: 'The weight of strokes on the node.' })
    .exactOptional(),
  strokeAlign: z
    .enum(['INSIDE', 'OUTSIDE', 'CENTER'])
    .meta({
      description:
        'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
    })
    .exactOptional(),
  strokeJoin: z
    .enum(['MITER', 'BEVEL', 'ROUND'])
    .default('MITER')
    .meta({
      description:
        'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
    })
    .exactOptional(),
  strokeDashes: z
    .array(z.number())
    .meta({
      description:
        'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
    })
    .exactOptional(),
})

export type MinimalStrokesTrait = z.infer<typeof MinimalStrokesTraitSchema>

export const PaintOverrideSchema = z
  .object({
    fills: z
      .array(PaintSchema)
      .meta({ description: 'Paints applied to characters.' })
      .exactOptional(),
    inheritFillStyleId: z
      .string()
      .meta({ description: 'ID of style node, if any, that this inherits fill data from.' })
      .exactOptional(),
  })
  .meta({ description: 'Paint metadata to override default paints.' })

export type PaintOverride = z.infer<typeof PaintOverrideSchema>

export const PathSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'A series of path commands that encodes how to draw the path.' }),
    windingRule: z
      .enum(['NONZERO', 'EVENODD'])
      .meta({
        description:
          'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
      }),
    overrideID: z
      .number()
      .meta({
        description:
          'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a single path' })

export type Path = z.infer<typeof PathSchema>

export const HasGeometryTraitSchema = z.intersection(
  z.intersection(MinimalFillsTraitSchema, MinimalStrokesTraitSchema),
  z.object({
    fillOverrideTable: z
      .record(z.string(), z.xor([PaintOverrideSchema, z.null()]))
      .meta({
        description:
          'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
      })
      .exactOptional(),
    fillGeometry: z
      .array(PathSchema)
      .meta({
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
      })
      .exactOptional(),
    strokeGeometry: z
      .array(PathSchema)
      .meta({
        description:
          'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
      })
      .exactOptional(),
    strokeCap: z
      .enum([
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
      .default('NONE')
      .meta({ description: 'A string enum describing the end caps of vector paths.' })
      .exactOptional(),
    strokeMiterAngle: z
      .number()
      .default(28.96)
      .meta({
        description:
          'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
      })
      .exactOptional(),
  }),
)

export type HasGeometryTrait = z.infer<typeof HasGeometryTraitSchema>

export const ConstraintSchema = z
  .object({
    type: z
      .enum(['SCALE', 'WIDTH', 'HEIGHT'])
      .meta({
        description:
          'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
      }),
    value: z.number().meta({ description: 'See type property for effect of this field.' }),
  })
  .meta({ description: 'Sizing constraint for exports.' })

export type Constraint = z.infer<typeof ConstraintSchema>

export const ExportSettingSchema = z
  .object({
    suffix: z.string(),
    format: z.enum(['JPG', 'PNG', 'SVG', 'PDF']),
    constraint: ConstraintSchema,
  })
  .meta({ description: 'An export setting.' })

export type ExportSetting = z.infer<typeof ExportSettingSchema>

export const HasExportSettingsTraitSchema = z.object({
  exportSettings: z
    .array(ExportSettingSchema)
    .meta({
      description: 'An array of export settings representing images to export from the node.',
    })
    .exactOptional(),
})

export type HasExportSettingsTrait = z.infer<typeof HasExportSettingsTraitSchema>

export const BaseShadowEffectSchema = z
  .object({
    color: RGBASchema.meta({ description: 'The color of the shadow' }),
    blendMode: BlendModeSchema.meta({ description: 'Blend mode of the shadow' }),
    offset: VectorSchema.meta({
      description: 'How far the shadow is projected in the x and y directions',
    }),
    radius: z
      .number()
      .min(0)
      .meta({ description: 'Radius of the blur effect (applies to shadows as well)' }),
    spread: z
      .number()
      .default(0)
      .meta({
        description:
          'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
      })
      .exactOptional(),
    visible: z.boolean().meta({ description: 'Whether this shadow is visible.' }),
    boundVariables: z
      .object({
        radius: VariableAliasSchema.exactOptional(),
        spread: VariableAliasSchema.exactOptional(),
        color: VariableAliasSchema.exactOptional(),
        offsetX: VariableAliasSchema.exactOptional(),
        offsetY: VariableAliasSchema.exactOptional(),
      })
      .meta({ description: 'The variables bound to a particular field on this shadow effect' })
      .exactOptional(),
  })
  .meta({ description: 'Base properties shared by all shadow effects' })

export type BaseShadowEffect = z.infer<typeof BaseShadowEffectSchema>

export const DropShadowEffectSchema = z.intersection(
  z
    .object({
      type: z
        .literal('DROP_SHADOW')
        .meta({
          description:
            "A string literal representing the effect's type. Always check the type before reading other properties.",
        }),
      showShadowBehindNode: z
        .boolean()
        .default(false)
        .meta({
          description: 'Whether to show the shadow behind translucent or transparent pixels',
        }),
    })
    .meta({ description: 'A drop shadow effect' }),
  BaseShadowEffectSchema,
)

export type DropShadowEffect = z.infer<typeof DropShadowEffectSchema>

export const InnerShadowEffectSchema = z.intersection(
  z
    .object({
      type: z
        .literal('INNER_SHADOW')
        .meta({
          description:
            "A string literal representing the effect's type. Always check the type before reading other properties.",
        })
        .exactOptional(),
    })
    .meta({ description: 'An inner shadow effect' }),
  BaseShadowEffectSchema,
)

export type InnerShadowEffect = z.infer<typeof InnerShadowEffectSchema>

export const BaseBlurEffectSchema = z
  .object({
    type: z
      .enum(['LAYER_BLUR', 'BACKGROUND_BLUR'])
      .meta({
        description:
          "A string literal representing the effect's type. Always check the type before reading other properties.",
      }),
    visible: z.boolean().meta({ description: 'Whether this blur is active.' }),
    radius: z.number().min(0).meta({ description: 'Radius of the blur effect' }),
    boundVariables: z
      .object({ radius: VariableAliasSchema.exactOptional() })
      .meta({ description: 'The variables bound to a particular field on this blur effect' })
      .exactOptional(),
  })
  .meta({ description: 'Base properties shared by all blur effects' })

export type BaseBlurEffect = z.infer<typeof BaseBlurEffectSchema>

export const NormalBlurEffectSchema = z.intersection(
  z
    .object({
      blurType: z
        .literal('NORMAL')
        .meta({
          description:
            "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
        })
        .exactOptional(),
    })
    .meta({ description: 'A normal blur effect' }),
  BaseBlurEffectSchema,
)

export type NormalBlurEffect = z.infer<typeof NormalBlurEffectSchema>

export const ProgressiveBlurEffectSchema = z.intersection(
  z
    .object({
      blurType: z
        .literal('PROGRESSIVE')
        .meta({
          description:
            "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
        }),
      startRadius: z.number().meta({ description: 'The starting radius of the progressive blur' }),
      startOffset: VectorSchema.meta({
        description: 'The starting offset of the progressive blur',
      }),
      endOffset: VectorSchema.meta({ description: 'The ending offset of the progressive blur' }),
    })
    .meta({ description: 'A progressive blur effect' }),
  BaseBlurEffectSchema,
)

export type ProgressiveBlurEffect = z.infer<typeof ProgressiveBlurEffectSchema>

export const BlurEffectSchema = z.xor([NormalBlurEffectSchema, ProgressiveBlurEffectSchema])

export type BlurEffect = z.infer<typeof BlurEffectSchema>

export const TextureEffectSchema = z
  .object({
    type: z
      .literal('TEXTURE')
      .meta({
        description:
          "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
      }),
    visible: z.boolean().meta({ description: 'Whether the texture effect is visible.' }),
    noiseSize: z.number().meta({ description: 'The size of the texture effect' }),
    radius: z.number().meta({ description: 'The radius of the texture effect' }),
    clipToShape: z.boolean().meta({ description: 'Whether the texture is clipped to the shape' }),
  })
  .meta({ description: 'A texture effect' })

export type TextureEffect = z.infer<typeof TextureEffectSchema>

export const BaseNoiseEffectSchema = z
  .object({
    type: z
      .literal('NOISE')
      .meta({
        description:
          "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
      }),
    color: RGBASchema.meta({ description: 'The color of the noise effect' }),
    visible: z.boolean().meta({ description: 'Whether the noise effect is visible.' }),
    blendMode: BlendModeSchema.meta({ description: 'Blend mode of the noise effect' }),
    noiseSize: z.number().meta({ description: 'The size of the noise effect' }),
    density: z.number().meta({ description: 'The density of the noise effect' }),
  })
  .meta({ description: 'A noise effect' })

export type BaseNoiseEffect = z.infer<typeof BaseNoiseEffectSchema>

export const MonotoneNoiseEffectSchema = z.intersection(
  z
    .object({
      noiseType: z
        .literal('MONOTONE')
        .meta({ description: "The string literal 'MONOTONE' representing the noise type." }),
    })
    .meta({ description: 'A monotone noise effect' }),
  BaseNoiseEffectSchema,
)

export type MonotoneNoiseEffect = z.infer<typeof MonotoneNoiseEffectSchema>

export const MultitoneNoiseEffectSchema = z.intersection(
  z
    .object({
      noiseType: z
        .literal('MULTITONE')
        .meta({ description: "The string literal 'MULTITONE' representing the noise type." }),
      opacity: z.number().meta({ description: 'The opacity of the noise effect' }),
    })
    .meta({ description: 'A multitone noise effect' }),
  BaseNoiseEffectSchema,
)

export type MultitoneNoiseEffect = z.infer<typeof MultitoneNoiseEffectSchema>

export const DuotoneNoiseEffectSchema = z.intersection(
  z
    .object({
      noiseType: z
        .literal('DUOTONE')
        .meta({ description: "The string literal 'DUOTONE' representing the noise type." }),
      secondaryColor: RGBASchema.meta({ description: 'The secondary color of the noise effect' }),
    })
    .meta({ description: 'A duotone noise effect' }),
  BaseNoiseEffectSchema,
)

export type DuotoneNoiseEffect = z.infer<typeof DuotoneNoiseEffectSchema>

export const NoiseEffectSchema = z.xor([
  MonotoneNoiseEffectSchema,
  MultitoneNoiseEffectSchema,
  DuotoneNoiseEffectSchema,
])

export type NoiseEffect = z.infer<typeof NoiseEffectSchema>

export const EffectSchema = z.xor([
  z.intersection(DropShadowEffectSchema, z.object({ type: z.literal('DROP_SHADOW') })),
  z.intersection(InnerShadowEffectSchema, z.object({ type: z.literal('INNER_SHADOW') })),
  z.intersection(BlurEffectSchema, z.object({ type: z.enum(['LAYER_BLUR', 'BACKGROUND_BLUR']) })),
  z.intersection(TextureEffectSchema, z.object({ type: z.literal('TEXTURE') })),
  z.intersection(NoiseEffectSchema, z.object({ type: z.literal('NOISE') })),
])

export type Effect = z.infer<typeof EffectSchema>

export const HasEffectsTraitSchema = z.object({
  effects: z
    .array(EffectSchema)
    .meta({
      description:
        'An array of effects attached to this node (see effects section for more details)',
    }),
})

export type HasEffectsTrait = z.infer<typeof HasEffectsTraitSchema>

export const HasMaskTraitSchema = z.object({
  isMask: z
    .boolean()
    .default(false)
    .meta({ description: 'Does this node mask sibling nodes in front of it?' })
    .exactOptional(),
  maskType: z
    .enum(['ALPHA', 'VECTOR', 'LUMINANCE'])
    .meta({
      description:
        "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
    })
    .exactOptional(),
  isMaskOutline: z
    .boolean()
    .default(false)
    .meta({
      description: 'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
      deprecated: true,
    })
    .exactOptional(),
})

export type HasMaskTrait = z.infer<typeof HasMaskTraitSchema>

export const EasingTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
  })

export type EasingType = z.infer<typeof EasingTypeSchema>

export const AfterTimeoutTriggerSchema = z.object({
  type: z.literal('AFTER_TIMEOUT'),
  timeout: z.number(),
})

export type AfterTimeoutTrigger = z.infer<typeof AfterTimeoutTriggerSchema>

export const OnKeyDownTriggerSchema = z.object({
  type: z.literal('ON_KEY_DOWN'),
  device: z.enum(['KEYBOARD', 'XBOX_ONE', 'PS4', 'SWITCH_PRO', 'UNKNOWN_CONTROLLER']),
  keyCodes: z.array(z.number()),
})

export type OnKeyDownTrigger = z.infer<typeof OnKeyDownTriggerSchema>

export const OnMediaHitTriggerSchema = z.object({
  type: z.literal('ON_MEDIA_HIT'),
  mediaHitTime: z.number(),
})

export type OnMediaHitTrigger = z.infer<typeof OnMediaHitTriggerSchema>

export const TriggerSchema = z
  .xor([
    z.object({ type: z.enum(['ON_CLICK', 'ON_HOVER', 'ON_PRESS', 'ON_DRAG']) }),
    AfterTimeoutTriggerSchema,
    z.object({
      type: z.enum(['MOUSE_ENTER', 'MOUSE_LEAVE', 'MOUSE_UP', 'MOUSE_DOWN']),
      delay: z.number(),
      deprecatedVersion: z
        .boolean()
        .meta({
          description:
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
        })
        .exactOptional(),
    }),
    OnKeyDownTriggerSchema,
    OnMediaHitTriggerSchema,
    z.object({ type: z.literal('ON_MEDIA_END') }),
  ])
  .meta({
    description:
      'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  })

export type Trigger = z.infer<typeof TriggerSchema>

export const OpenURLActionSchema = z
  .object({ type: z.literal('URL'), url: z.string() })
  .meta({ description: 'An action that opens a URL.' })

export type OpenURLAction = z.infer<typeof OpenURLActionSchema>

export const UpdateMediaRuntimeActionSchema = z
  .xor([
    z
      .object({
        type: z.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: z.string().nullable(),
        mediaAction: z.enum([
          'PLAY',
          'PAUSE',
          'TOGGLE_PLAY_PAUSE',
          'MUTE',
          'UNMUTE',
          'TOGGLE_MUTE_UNMUTE',
        ]),
      })
      .meta({
        description:
          'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
      }),
    z
      .object({
        type: z.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: z.string().nullable().exactOptional(),
        mediaAction: z.enum(['SKIP_FORWARD', 'SKIP_BACKWARD']),
        amountToSkip: z.number(),
      })
      .meta({
        description:
          'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
      }),
    z
      .object({
        type: z.literal('UPDATE_MEDIA_RUNTIME'),
        destinationId: z.string().nullable().exactOptional(),
        mediaAction: z.literal('SKIP_TO'),
        newTimestamp: z.number(),
      })
      .meta({
        description:
          'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
      }),
  ])
  .meta({
    description:
      'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  })

export type UpdateMediaRuntimeAction = z.infer<typeof UpdateMediaRuntimeActionSchema>

export const VariableDataTypeSchema = z
  .enum(['BOOLEAN', 'FLOAT', 'STRING', 'COLOR', 'VARIABLE_ALIAS', 'EXPRESSION'])
  .meta({ description: 'Defines the types of data a VariableData object can hold' })

export type VariableDataType = z.infer<typeof VariableDataTypeSchema>

export const VariableResolvedDataTypeSchema = z
  .enum(['BOOLEAN', 'FLOAT', 'STRING', 'COLOR'])
  .meta({ description: 'Defines the types of data a VariableData object can eventually equal' })

export type VariableResolvedDataType = z.infer<typeof VariableResolvedDataTypeSchema>

export const RGBSchema = z
  .object({
    r: z.number().min(0).max(1).meta({ description: 'Red channel value, between 0 and 1.' }),
    g: z.number().min(0).max(1).meta({ description: 'Green channel value, between 0 and 1.' }),
    b: z.number().min(0).max(1).meta({ description: 'Blue channel value, between 0 and 1.' }),
  })
  .meta({ description: 'An RGB color' })

export type RGB = z.infer<typeof RGBSchema>

export const ExpressionFunctionSchema = z
  .enum([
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
  ])
  .meta({ description: 'Defines the list of operators available to use in an Expression.' })

export type ExpressionFunction = z.infer<typeof ExpressionFunctionSchema>

type VariableDataType2 = {
  type?: z.infer<typeof VariableDataTypeSchema>
  resolvedType?: z.infer<typeof VariableResolvedDataTypeSchema>
  value?:
    | boolean
    | number
    | string
    | z.infer<typeof RGBSchema>
    | z.infer<typeof RGBASchema>
    | z.infer<typeof VariableAliasSchema>
    | z.infer<typeof ExpressionSchema>
}

export const VariableDataSchema: z.ZodType<VariableDataType2> = z
  .object({
    type: VariableDataTypeSchema.exactOptional(),
    resolvedType: VariableResolvedDataTypeSchema.exactOptional(),
    value: z
      .xor([
        z.boolean(),
        z.number(),
        z.string(),
        RGBSchema,
        RGBASchema,
        VariableAliasSchema,
        z.lazy(() => ExpressionSchema),
      ])
      .exactOptional(),
  })
  .meta({ description: 'A value to set a variable to during prototyping.' })

export type VariableData = z.infer<typeof VariableDataSchema>

type ExpressionType = {
  expressionFunction: z.infer<typeof ExpressionFunctionSchema>
  expressionArguments: z.infer<typeof VariableDataSchema>[]
}

export const ExpressionSchema: z.ZodType<ExpressionType> = z
  .object({
    expressionFunction: ExpressionFunctionSchema,
    expressionArguments: z.array(z.lazy(() => VariableDataSchema)),
  })
  .meta({
    description:
      'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  })

export type Expression = z.infer<typeof ExpressionSchema>

export const SetVariableActionSchema = z
  .object({
    type: z.literal('SET_VARIABLE'),
    variableId: z.string().nullable(),
    variableValue: VariableDataSchema.exactOptional(),
  })
  .meta({ description: 'Sets a variable to a specific value.' })

export type SetVariableAction = z.infer<typeof SetVariableActionSchema>

export const SetVariableModeActionSchema = z
  .looseObject({
    type: z.literal('SET_VARIABLE_MODE'),
    variableCollectionId: z.string().nullable().exactOptional(),
    variableModeId: z.string().nullable().exactOptional(),
  })
  .refine((val) => ['variableId', 'variableMode'].every((key) => Object.hasOwn(val, key)))
  .meta({ description: 'Sets a variable to a specific mode.' })

export type SetVariableModeAction = z.infer<typeof SetVariableModeActionSchema>

export const NavigationSchema = z
  .enum(['NAVIGATE', 'SWAP', 'OVERLAY', 'SCROLL_TO', 'CHANGE_TO'])
  .meta({
    description:
      'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
  })

export type Navigation = z.infer<typeof NavigationSchema>

export const EasingSchema = z
  .object({
    type: EasingTypeSchema.meta({ description: 'The type of easing curve.' }),
    easingFunctionCubicBezier: z
      .object({
        x1: z.number().meta({ description: 'The x component of the first control point.' }),
        y1: z.number().meta({ description: 'The y component of the first control point.' }),
        x2: z.number().meta({ description: 'The x component of the second control point.' }),
        y2: z.number().meta({ description: 'The y component of the second control point.' }),
      })
      .meta({ description: 'A cubic bezier curve that defines the easing.' })
      .exactOptional(),
    easingFunctionSpring: z
      .object({ mass: z.number(), stiffness: z.number(), damping: z.number() })
      .meta({ description: 'A spring function that defines the easing.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes an easing curve.' })

export type Easing = z.infer<typeof EasingSchema>

export const SimpleTransitionSchema = z
  .object({
    type: z.enum(['DISSOLVE', 'SMART_ANIMATE', 'SCROLL_ANIMATE']),
    duration: z.number().meta({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema.meta({ description: 'The easing curve of the transition.' }),
  })
  .meta({ description: 'Describes an animation used when navigating in a prototype.' })

export type SimpleTransition = z.infer<typeof SimpleTransitionSchema>

export const DirectionalTransitionSchema = z
  .object({
    type: z.enum(['MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT']),
    direction: z.enum(['LEFT', 'RIGHT', 'TOP', 'BOTTOM']),
    duration: z.number().meta({ description: 'The duration of the transition in milliseconds.' }),
    easing: EasingSchema.meta({ description: 'The easing curve of the transition.' }),
    matchLayers: z
      .boolean()
      .meta({
        description:
          'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes an animation used when navigating in a prototype.' })

export type DirectionalTransition = z.infer<typeof DirectionalTransitionSchema>

export const TransitionSchema = z.xor([SimpleTransitionSchema, DirectionalTransitionSchema])

export type Transition = z.infer<typeof TransitionSchema>

export const NodeActionSchema = z
  .object({
    type: z.literal('NODE'),
    destinationId: z.string().nullable(),
    navigation: NavigationSchema,
    transition: z.xor([TransitionSchema, z.null()]),
    preserveScrollPosition: z
      .boolean()
      .meta({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      })
      .exactOptional(),
    overlayRelativePosition: VectorSchema.meta({
      description:
        'Applicable only when `navigation` is `"OVERLAY"` and the destination is a frame with `overlayPosition` equal to `"MANUAL"`. This value represents the offset by which the overlay is opened relative to this node.',
    }).exactOptional(),
    resetVideoPosition: z
      .boolean()
      .meta({
        description:
          'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
      })
      .exactOptional(),
    resetScrollPosition: z
      .boolean()
      .meta({
        description:
          'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
      })
      .exactOptional(),
    resetInteractiveComponents: z
      .boolean()
      .meta({
        description:
          'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An action that navigates to a specific node in the Figma viewer.' })

export type NodeAction = z.infer<typeof NodeActionSchema>

type ActionType =
  | { type: 'BACK' | 'CLOSE' }
  | z.infer<typeof OpenURLActionSchema>
  | z.infer<typeof UpdateMediaRuntimeActionSchema>
  | z.infer<typeof SetVariableActionSchema>
  | z.infer<typeof SetVariableModeActionSchema>
  | z.infer<typeof ConditionalActionSchema>
  | z.infer<typeof NodeActionSchema>

export const ActionSchema: z.ZodType<ActionType> = z
  .xor([
    z.object({ type: z.enum(['BACK', 'CLOSE']) }),
    OpenURLActionSchema,
    UpdateMediaRuntimeActionSchema,
    SetVariableActionSchema,
    SetVariableModeActionSchema,
    z.lazy(() => ConditionalActionSchema),
    NodeActionSchema,
  ])
  .meta({ description: 'An action that is performed when a trigger is activated.' })

export type Action = z.infer<typeof ActionSchema>

type ConditionalActionType = {
  type: 'CONDITIONAL'
  conditionalBlocks: z.infer<typeof ConditionalBlockSchema>[]
}

export const ConditionalActionSchema: z.ZodType<ConditionalActionType> = z
  .object({
    type: z.literal('CONDITIONAL'),
    conditionalBlocks: z.array(z.lazy(() => ConditionalBlockSchema)),
  })
  .meta({
    description:
      'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  })

export type ConditionalAction = z.infer<typeof ConditionalActionSchema>

type ConditionalBlockType = {
  condition?: z.infer<typeof VariableDataSchema>
  actions: z.infer<typeof ActionSchema>[]
}

export const ConditionalBlockSchema: z.ZodType<ConditionalBlockType> = z
  .object({
    condition: VariableDataSchema.exactOptional(),
    actions: z.array(z.lazy(() => ActionSchema)),
  })
  .meta({
    description:
      'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  })

export type ConditionalBlock = z.infer<typeof ConditionalBlockSchema>

export const InteractionSchema = z
  .object({
    trigger: z
      .xor([TriggerSchema, z.null()])
      .meta({ description: 'The user event that initiates the interaction.' }),
    actions: z
      .array(ActionSchema)
      .meta({ description: 'The actions that are performed when the trigger is activated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An interaction in the Figma viewer, containing a trigger and one or more actions.',
  })

export type Interaction = z.infer<typeof InteractionSchema>

export const TransitionSourceTraitSchema = z.object({
  transitionNodeID: z
    .string()
    .meta({ description: 'Node ID of node to transition to in prototyping' })
    .exactOptional(),
  transitionDuration: z
    .number()
    .meta({
      description:
        'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
    })
    .exactOptional(),
  transitionEasing: EasingTypeSchema.meta({
    description: 'The easing curve used in the prototyping transition on this node.',
  }).exactOptional(),
  interactions: z
    .array(
      InteractionSchema.meta({
        description:
          'An array of the interactions on this node, each containing a trigger and one or more actions.',
      }),
    )
    .exactOptional(),
})

export type TransitionSourceTrait = z.infer<typeof TransitionSourceTraitSchema>

export const LayoutGridSchema = z
  .object({
    pattern: z
      .enum(['COLUMNS', 'ROWS', 'GRID'])
      .meta({
        description:
          'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
      }),
    sectionSize: z
      .number()
      .meta({ description: 'Width of column grid or height of row grid or square grid spacing.' }),
    visible: z.boolean().meta({ description: 'Is the grid currently visible?' }),
    color: RGBASchema.meta({ description: 'Color of the grid' }),
    alignment: z
      .enum(['MIN', 'MAX', 'STRETCH', 'CENTER'])
      .meta({
        description:
          'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
      }),
    gutterSize: z.number().meta({ description: 'Spacing in between columns and rows' }),
    offset: z.number().meta({ description: 'Spacing before the first column or row' }),
    count: z.number().meta({ description: 'Number of columns or rows' }),
    boundVariables: z
      .object({
        gutterSize: VariableAliasSchema.exactOptional(),
        numSections: VariableAliasSchema.exactOptional(),
        sectionSize: VariableAliasSchema.exactOptional(),
        offset: VariableAliasSchema.exactOptional(),
      })
      .meta({ description: 'The variables bound to a particular field on this layout grid' })
      .exactOptional(),
  })
  .meta({ description: 'Guides to align and place objects within a frames.' })

export type LayoutGrid = z.infer<typeof LayoutGridSchema>

export const HasFramePropertiesTraitSchema = z.object({
  clipsContent: z
    .boolean()
    .meta({ description: 'Whether or not this node clip content outside of its bounds' }),
  background: z
    .array(PaintSchema)
    .meta({
      description:
        'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
      deprecated: true,
    })
    .exactOptional(),
  backgroundColor: RGBASchema.meta({
    description:
      'Background color of the node. This is deprecated, as frames now support more than a solid color as a background. Please use the `fills` field instead.',
    deprecated: true,
  }).exactOptional(),
  layoutGrids: z
    .array(LayoutGridSchema)
    .meta({
      description:
        'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
    })
    .exactOptional(),
  overflowDirection: z
    .enum([
      'HORIZONTAL_SCROLLING',
      'VERTICAL_SCROLLING',
      'HORIZONTAL_AND_VERTICAL_SCROLLING',
      'NONE',
    ])
    .default('NONE')
    .meta({ description: 'Whether a node has primary axis scrolling, horizontal or vertical.' })
    .exactOptional(),
  layoutMode: z
    .enum(['NONE', 'HORIZONTAL', 'VERTICAL', 'GRID'])
    .default('NONE')
    .meta({ description: 'Whether this layer uses auto-layout to position its children.' })
    .exactOptional(),
  primaryAxisSizingMode: z
    .enum(['FIXED', 'AUTO'])
    .default('AUTO')
    .meta({
      description:
        'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  counterAxisSizingMode: z
    .enum(['FIXED', 'AUTO'])
    .default('AUTO')
    .meta({
      description:
        'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  primaryAxisAlignItems: z
    .enum(['MIN', 'CENTER', 'MAX', 'SPACE_BETWEEN'])
    .default('MIN')
    .meta({
      description:
        "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
    })
    .exactOptional(),
  counterAxisAlignItems: z
    .enum(['MIN', 'CENTER', 'MAX', 'BASELINE'])
    .default('MIN')
    .meta({
      description:
        "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
    })
    .exactOptional(),
  paddingLeft: z
    .number()
    .default(0)
    .meta({
      description:
        'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  paddingRight: z
    .number()
    .default(0)
    .meta({
      description:
        'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  paddingTop: z
    .number()
    .default(0)
    .meta({
      description:
        'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  paddingBottom: z
    .number()
    .default(0)
    .meta({
      description:
        'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  itemSpacing: z
    .number()
    .default(0)
    .meta({
      description:
        'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  itemReverseZIndex: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  strokesIncludedInLayout: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
    })
    .exactOptional(),
  layoutWrap: z
    .enum(['NO_WRAP', 'WRAP'])
    .meta({ description: 'Whether this auto-layout frame has wrapping enabled.' })
    .exactOptional(),
  counterAxisSpacing: z
    .number()
    .meta({
      description:
        'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
    })
    .exactOptional(),
  counterAxisAlignContent: z
    .enum(['AUTO', 'SPACE_BETWEEN'])
    .default('AUTO')
    .meta({
      description:
        'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
    })
    .exactOptional(),
})

export type HasFramePropertiesTrait = z.infer<typeof HasFramePropertiesTraitSchema>

export const CornerTraitSchema = z.object({
  cornerRadius: z
    .number()
    .default(0)
    .meta({ description: 'Radius of each corner if a single radius is set for all corners' })
    .exactOptional(),
  cornerSmoothing: z
    .number()
    .meta({
      description:
        'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
    })
    .exactOptional(),
  rectangleCornerRadii: z
    .array(z.number())
    .length(4)
    .meta({
      description:
        'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
    })
    .exactOptional(),
})

export type CornerTrait = z.infer<typeof CornerTraitSchema>

export const StrokeWeightsSchema = z
  .object({
    top: z.number().meta({ description: 'The top stroke weight.' }),
    right: z.number().meta({ description: 'The right stroke weight.' }),
    bottom: z.number().meta({ description: 'The bottom stroke weight.' }),
    left: z.number().meta({ description: 'The left stroke weight.' }),
  })
  .meta({ description: 'Individual stroke weights' })

export type StrokeWeights = z.infer<typeof StrokeWeightsSchema>

export const IndividualStrokesTraitSchema = z.object({
  individualStrokeWeights: StrokeWeightsSchema.meta({
    description:
      'An object including the top, bottom, left, and right stroke weights. Only returned if individual stroke weights are used.',
  }).exactOptional(),
})

export type IndividualStrokesTrait = z.infer<typeof IndividualStrokesTraitSchema>

export const VariableWidthStrokesTraitSchema = z.object({})

export type VariableWidthStrokesTrait = z.infer<typeof VariableWidthStrokesTraitSchema>

export const ComplexStrokesTraitSchema = z.object({})

export type ComplexStrokesTrait = z.infer<typeof ComplexStrokesTraitSchema>

export const DevStatusTraitSchema = z.object({
  devStatus: z
    .object({
      type: z.enum(['NONE', 'READY_FOR_DEV', 'COMPLETED']),
      description: z
        .string()
        .meta({
          description:
            'An optional field where the designer can add more information about the design and what has changed.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
    })
    .exactOptional(),
})

export type DevStatusTrait = z.infer<typeof DevStatusTraitSchema>

export const AnnotationsTraitSchema = z.object({})

export type AnnotationsTrait = z.infer<typeof AnnotationsTraitSchema>

export const ComponentPropertyTypeSchema = z
  .enum(['BOOLEAN', 'INSTANCE_SWAP', 'TEXT', 'VARIANT', 'SLOT'])
  .meta({ description: 'Component property type.' })

export type ComponentPropertyType = z.infer<typeof ComponentPropertyTypeSchema>

export const SlotContentIdSchema = z
  .object({
    guid: z
      .object({ sessionID: z.int(), localID: z.int() })
      .meta({ description: 'Identifier for the slot content.' }),
  })
  .meta({ description: 'Identifier for the content of a slot component property.' })

export type SlotContentId = z.infer<typeof SlotContentIdSchema>

export const InstanceSwapPreferredValueSchema = z
  .object({
    type: z
      .enum(['COMPONENT', 'COMPONENT_SET'])
      .meta({ description: 'Type of node for this preferred value.' }),
    key: z.string().meta({ description: 'Key of this component or component set.' }),
  })
  .meta({ description: 'Instance swap preferred value.' })

export type InstanceSwapPreferredValue = z.infer<typeof InstanceSwapPreferredValueSchema>

export const SlotSettingsSchema = z
  .object({
    stretchChildOnInsert: z
      .boolean()
      .meta({ description: 'Whether layers inserted into the slot fill its counter axis.' })
      .exactOptional(),
    displayEmptyByDefault: z
      .boolean()
      .meta({ description: 'Whether an empty slot is shown by default.' })
      .exactOptional(),
    minChildren: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Minimum number of children allowed in the slot. null means no minimum.',
      })
      .exactOptional(),
    maxChildren: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Maximum number of children allowed in the slot. null means no maximum.',
      })
      .exactOptional(),
    allowPreferredValuesOnly: z
      .boolean()
      .meta({ description: 'Whether slot contents are limited to preferred values.' })
      .exactOptional(),
  })
  .meta({ description: 'Slot-specific configuration for a SLOT component property.' })

export type SlotSettings = z.infer<typeof SlotSettingsSchema>

export const ComponentPropertyDefinitionSchema = z
  .object({
    type: ComponentPropertyTypeSchema.meta({ description: 'Type of this component property.' }),
    defaultValue: z
      .xor([z.boolean(), z.string(), SlotContentIdSchema])
      .meta({ description: 'Initial value of this property for instances.' }),
    variantOptions: z
      .array(z.string())
      .meta({
        description: 'All possible values for this property. Only exists on VARIANT properties.',
      })
      .exactOptional(),
    preferredValues: z
      .array(InstanceSwapPreferredValueSchema)
      .meta({
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      })
      .exactOptional(),
    slotSettings: SlotSettingsSchema.meta({
      description: 'Settings for a SLOT property.',
    }).exactOptional(),
  })
  .meta({ description: 'A property of a component.' })

export type ComponentPropertyDefinition = z.infer<typeof ComponentPropertyDefinitionSchema>

export const ComponentPropertiesTraitSchema = z.object({
  componentPropertyDefinitions: z
    .record(z.string(), ComponentPropertyDefinitionSchema)
    .meta({
      description:
        'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
    })
    .exactOptional(),
})

export type ComponentPropertiesTrait = z.infer<typeof ComponentPropertiesTraitSchema>

export const ConnectorEndpointSchema = z
  .xor([
    z.object({
      endpointNodeId: z
        .string()
        .meta({ description: 'Node ID that this endpoint attaches to.' })
        .exactOptional(),
      position: VectorSchema.meta({
        description: 'The position of the endpoint relative to the node.',
      }).exactOptional(),
    }),
    z.object({
      endpointNodeId: z
        .string()
        .meta({ description: 'Node ID that this endpoint attaches to.' })
        .exactOptional(),
      magnet: z
        .enum(['AUTO', 'TOP', 'BOTTOM', 'LEFT', 'RIGHT', 'CENTER'])
        .meta({ description: 'The magnet type is a string enum.' })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'Stores canvas location for a connector start/end point.' })

export type ConnectorEndpoint = z.infer<typeof ConnectorEndpointSchema>

export const ConnectorLineTypeSchema = z
  .enum(['STRAIGHT', 'ELBOWED', 'CURVED'])
  .meta({ description: 'Connector line type.' })

export type ConnectorLineType = z.infer<typeof ConnectorLineTypeSchema>

export const ConnectorTextBackgroundSchema = z.intersection(
  CornerTraitSchema,
  MinimalFillsTraitSchema,
)

export type ConnectorTextBackground = z.infer<typeof ConnectorTextBackgroundSchema>

export const HasTextSublayerTraitSchema = z.object({
  characters: z.string().meta({ description: 'Text contained within a text box.' }),
})

export type HasTextSublayerTrait = z.infer<typeof HasTextSublayerTraitSchema>

export const ConnectorNodeSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.object({
                type: z
                  .literal('CONNECTOR')
                  .meta({
                    description:
                      'The type of this node, represented by the string literal "CONNECTOR"',
                  }),
                connectorStart: ConnectorEndpointSchema.meta({
                  description: 'The starting point of the connector.',
                }),
                connectorEnd: ConnectorEndpointSchema.meta({
                  description: 'The ending point of the connector.',
                }),
                connectorStartStrokeCap: z
                  .enum([
                    'NONE',
                    'LINE_ARROW',
                    'TRIANGLE_ARROW',
                    'DIAMOND_FILLED',
                    'CIRCLE_FILLED',
                    'TRIANGLE_FILLED',
                  ])
                  .default('NONE')
                  .meta({
                    description:
                      'A string enum describing the end cap of the start of the connector.',
                  }),
                connectorEndStrokeCap: z
                  .enum([
                    'NONE',
                    'LINE_ARROW',
                    'TRIANGLE_ARROW',
                    'DIAMOND_FILLED',
                    'CIRCLE_FILLED',
                    'TRIANGLE_FILLED',
                  ])
                  .default('NONE')
                  .meta({
                    description:
                      'A string enum describing the end cap of the end of the connector.',
                  }),
                connectorLineType: ConnectorLineTypeSchema.meta({
                  description: 'Connector line type.',
                }),
                textBackground: ConnectorTextBackgroundSchema.meta({
                  description: 'Connector text background.',
                }).exactOptional(),
              }),
              IsLayerTraitSchema,
            ),
            HasLayoutTraitSchema,
          ),
          HasBlendModeAndOpacityTraitSchema,
        ),
        HasEffectsTraitSchema,
      ),
      HasExportSettingsTraitSchema,
    ),
    HasTextSublayerTraitSchema,
  ),
  MinimalStrokesTraitSchema,
)

export type ConnectorNode = z.infer<typeof ConnectorNodeSchema>

export const ArcDataSchema = z
  .object({
    startingAngle: z.number().default(0).meta({ description: 'Start of the sweep in radians.' }),
    endingAngle: z.number().default(0).meta({ description: 'End of the sweep in radians.' }),
    innerRadius: z
      .number()
      .min(0)
      .max(1)
      .default(0)
      .meta({ description: 'Inner radius value between 0 and 1' }),
  })
  .meta({
    description:
      'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
  })

export type ArcData = z.infer<typeof ArcDataSchema>

export const DefaultShapeTraitsSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(IsLayerTraitSchema, HasBlendModeAndOpacityTraitSchema),
                HasLayoutTraitSchema,
              ),
              HasGeometryTraitSchema,
            ),
            HasExportSettingsTraitSchema,
          ),
          HasEffectsTraitSchema,
        ),
        HasMaskTraitSchema,
      ),
      TransitionSourceTraitSchema,
    ),
    VariableWidthStrokesTraitSchema,
  ),
  ComplexStrokesTraitSchema,
)

export type DefaultShapeTraits = z.infer<typeof DefaultShapeTraitsSchema>

export const EllipseNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('ELLIPSE')
        .meta({
          description: 'The type of this node, represented by the string literal "ELLIPSE"',
        }),
      arcData: ArcDataSchema,
    }),
    DefaultShapeTraitsSchema,
  ),
  AnnotationsTraitSchema,
)

export type EllipseNode = z.infer<typeof EllipseNodeSchema>

export const EmbedNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('EMBED')
        .meta({ description: 'The type of this node, represented by the string literal "EMBED"' }),
    }),
    IsLayerTraitSchema,
  ),
  HasExportSettingsTraitSchema,
)

export type EmbedNode = z.infer<typeof EmbedNodeSchema>

export const ComponentPropertySchema = z
  .object({
    type: ComponentPropertyTypeSchema.meta({ description: 'Type of this component property.' }),
    value: z
      .xor([z.boolean(), z.string(), SlotContentIdSchema])
      .meta({ description: 'Value of the property for this component instance.' }),
    preferredValues: z
      .array(InstanceSwapPreferredValueSchema)
      .meta({
        description:
          'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
      })
      .exactOptional(),
    boundVariables: z
      .object({ value: VariableAliasSchema.exactOptional() })
      .meta({ description: 'The variables bound to a particular field on this component property' })
      .exactOptional(),
  })
  .meta({ description: 'A property of a component.' })

export type ComponentProperty = z.infer<typeof ComponentPropertySchema>

export const OverridesSchema = z
  .object({
    id: z.string().meta({ description: 'A unique ID for a node.' }),
    overriddenFields: z.array(z.string()).meta({ description: 'An array of properties.' }),
  })
  .meta({
    description: 'Fields directly overridden on an instance. Inherited overrides are not included.',
  })

export type Overrides = z.infer<typeof OverridesSchema>

export const LineNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('LINE')
        .meta({ description: 'The type of this node, represented by the string literal "LINE"' }),
    }),
    DefaultShapeTraitsSchema,
  ),
  AnnotationsTraitSchema,
)

export type LineNode = z.infer<typeof LineNodeSchema>

export const LinkUnfurlNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('LINK_UNFURL')
        .meta({
          description: 'The type of this node, represented by the string literal "LINK_UNFURL"',
        }),
    }),
    IsLayerTraitSchema,
  ),
  HasExportSettingsTraitSchema,
)

export type LinkUnfurlNode = z.infer<typeof LinkUnfurlNodeSchema>

export const RectangularShapeTraitsSchema = z.intersection(
  z.intersection(
    z.intersection(DefaultShapeTraitsSchema, CornerTraitSchema),
    IndividualStrokesTraitSchema,
  ),
  AnnotationsTraitSchema,
)

export type RectangularShapeTraits = z.infer<typeof RectangularShapeTraitsSchema>

export const RectangleNodeSchema = z.intersection(
  z.object({
    type: z
      .literal('RECTANGLE')
      .meta({
        description: 'The type of this node, represented by the string literal "RECTANGLE"',
      }),
  }),
  RectangularShapeTraitsSchema,
)

export type RectangleNode = z.infer<typeof RectangleNodeSchema>

export const CornerRadiusShapeTraitsSchema = z.intersection(
  DefaultShapeTraitsSchema,
  CornerTraitSchema,
)

export type CornerRadiusShapeTraits = z.infer<typeof CornerRadiusShapeTraitsSchema>

export const RegularPolygonNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('REGULAR_POLYGON')
        .meta({
          description: 'The type of this node, represented by the string literal "REGULAR_POLYGON"',
        }),
    }),
    CornerRadiusShapeTraitsSchema,
  ),
  AnnotationsTraitSchema,
)

export type RegularPolygonNode = z.infer<typeof RegularPolygonNodeSchema>

export const ShapeTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Geometric shape type.' })

export type ShapeType = z.infer<typeof ShapeTypeSchema>

export const ShapeWithTextNodeSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.intersection(
                    z.object({
                      type: z
                        .literal('SHAPE_WITH_TEXT')
                        .meta({
                          description:
                            'The type of this node, represented by the string literal "SHAPE_WITH_TEXT"',
                        }),
                      shapeType: ShapeTypeSchema.meta({
                        description:
                          'Geometric shape type. Most shape types have the same name as their tooltip but there are a few exceptions. ENG_DATABASE: Cylinder, ENG_QUEUE: Horizontal cylinder, ENG_FILE: File, ENG_FOLDER: Folder.',
                      }),
                    }),
                    IsLayerTraitSchema,
                  ),
                  HasLayoutTraitSchema,
                ),
                HasBlendModeAndOpacityTraitSchema,
              ),
              MinimalFillsTraitSchema,
            ),
            HasMaskTraitSchema,
          ),
          HasEffectsTraitSchema,
        ),
        HasExportSettingsTraitSchema,
      ),
      HasTextSublayerTraitSchema,
    ),
    CornerTraitSchema,
  ),
  MinimalStrokesTraitSchema,
)

export type ShapeWithTextNode = z.infer<typeof ShapeWithTextNodeSchema>

export const SliceNodeSchema = z.intersection(
  z.object({
    type: z
      .literal('SLICE')
      .meta({ description: 'The type of this node, represented by the string literal "SLICE"' }),
  }),
  IsLayerTraitSchema,
)

export type SliceNode = z.infer<typeof SliceNodeSchema>

export const StarNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('STAR')
        .meta({ description: 'The type of this node, represented by the string literal "STAR"' }),
    }),
    CornerRadiusShapeTraitsSchema,
  ),
  AnnotationsTraitSchema,
)

export type StarNode = z.infer<typeof StarNodeSchema>

export const StickyNodeSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  type: z
                    .literal('STICKY')
                    .meta({
                      description:
                        'The type of this node, represented by the string literal "STICKY"',
                    }),
                  authorVisible: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'If true, author name is visible.' })
                    .exactOptional(),
                }),
                IsLayerTraitSchema,
              ),
              HasLayoutTraitSchema,
            ),
            HasBlendModeAndOpacityTraitSchema,
          ),
          MinimalFillsTraitSchema,
        ),
        HasMaskTraitSchema,
      ),
      HasEffectsTraitSchema,
    ),
    HasExportSettingsTraitSchema,
  ),
  HasTextSublayerTraitSchema,
)

export type StickyNode = z.infer<typeof StickyNodeSchema>

export const TableCellNodeSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          type: z
            .literal('TABLE_CELL')
            .meta({
              description: 'The type of this node, represented by the string literal "TABLE_CELL"',
            }),
        }),
        IsLayerTraitSchema,
      ),
      MinimalFillsTraitSchema,
    ),
    HasLayoutTraitSchema,
  ),
  HasTextSublayerTraitSchema,
)

export type TableCellNode = z.infer<typeof TableCellNodeSchema>

export const HyperlinkSchema = z
  .object({
    type: z
      .enum(['URL', 'NODE'])
      .meta({ description: 'The type of hyperlink. Can be either `URL` or `NODE`.' }),
    url: z
      .string()
      .meta({ description: 'The URL that the hyperlink points to, if `type` is `URL`.' })
      .exactOptional(),
    nodeID: z
      .string()
      .meta({
        description: 'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A link to either a URL or another frame (node) in the document.' })

export type Hyperlink = z.infer<typeof HyperlinkSchema>

export const BaseTypeStyleSchema = z.object({
  fontFamily: z
    .string()
    .meta({ description: 'Font family of text (standard name).' })
    .exactOptional(),
  fontPostScriptName: z
    .string()
    .nullable()
    .meta({ description: 'PostScript font name.' })
    .exactOptional(),
  fontStyle: z
    .string()
    .meta({ description: 'Describes visual weight or emphasis, such as Bold or Italic.' })
    .exactOptional(),
  italic: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether or not text is italicized.' })
    .exactOptional(),
  fontWeight: z.number().meta({ description: 'Numeric font weight.' }).exactOptional(),
  fontSize: z.number().meta({ description: 'Font size in px.' }).exactOptional(),
  textCase: z
    .enum(['ORIGINAL', 'UPPER', 'LOWER', 'TITLE', 'SMALL_CAPS', 'SMALL_CAPS_FORCED'])
    .meta({ description: 'Text casing applied to the node, default is the original casing.' })
    .exactOptional(),
  textAlignHorizontal: z
    .enum(['LEFT', 'RIGHT', 'CENTER', 'JUSTIFIED'])
    .meta({ description: 'Horizontal text alignment as string enum.' })
    .exactOptional(),
  textAlignVertical: z
    .enum(['TOP', 'CENTER', 'BOTTOM'])
    .meta({ description: 'Vertical text alignment as string enum.' })
    .exactOptional(),
  letterSpacing: z
    .number()
    .meta({ description: 'Space between characters in px.' })
    .exactOptional(),
  fills: z
    .array(PaintSchema)
    .meta({ description: 'An array of fill paints applied to the characters.' })
    .exactOptional(),
  hyperlink: HyperlinkSchema.meta({ description: 'Link to a URL or frame.' }).exactOptional(),
  opentypeFlags: z
    .record(z.string(), z.number())
    .meta({
      description:
        "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
    })
    .exactOptional(),
  semanticWeight: z
    .enum(['BOLD', 'NORMAL'])
    .meta({
      description:
        'Indicates how the font weight was overridden when there is a text style override.',
    })
    .exactOptional(),
  semanticItalic: z
    .enum(['ITALIC', 'NORMAL'])
    .meta({
      description:
        'Indicates how the font style was overridden when there is a text style override.',
    })
    .exactOptional(),
})

export type BaseTypeStyle = z.infer<typeof BaseTypeStyleSchema>

export const TypeStyleSchema = z.intersection(
  z
    .object({
      paragraphSpacing: z
        .number()
        .default(0)
        .meta({ description: 'Space between paragraphs in px, 0 if not present.' })
        .exactOptional(),
      paragraphIndent: z
        .number()
        .default(0)
        .meta({ description: 'Paragraph indentation in px, 0 if not present.' })
        .exactOptional(),
      listSpacing: z
        .number()
        .default(0)
        .meta({ description: 'Space between list items in px, 0 if not present.' })
        .exactOptional(),
      textDecoration: z
        .enum(['NONE', 'STRIKETHROUGH', 'UNDERLINE'])
        .default('NONE')
        .meta({ description: 'Text decoration applied to the node, default is none.' })
        .exactOptional(),
      fontVariantPosition: z
        .enum(['NORMAL', 'SUPER', 'SUB'])
        .default('NORMAL')
        .meta({ description: 'Whether the text is formatted as superscript or subscript.' })
        .exactOptional(),
      textAutoResize: z
        .enum(['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE'])
        .default('NONE')
        .meta({
          description:
            'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
        })
        .exactOptional(),
      textTruncation: z
        .enum(['DISABLED', 'ENDING'])
        .default('DISABLED')
        .meta({
          description:
            'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
        })
        .exactOptional(),
      maxLines: z
        .number()
        .meta({
          description:
            'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
        })
        .exactOptional(),
      lineHeightPx: z.number().meta({ description: 'Line height in px.' }).exactOptional(),
      lineHeightPercent: z
        .number()
        .default(100)
        .meta({
          description:
            'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
        })
        .exactOptional(),
      lineHeightPercentFontSize: z
        .number()
        .meta({
          description:
            'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
        })
        .exactOptional(),
      lineHeightUnit: z
        .enum(['PIXELS', 'FONT_SIZE_%', 'INTRINSIC_%'])
        .meta({ description: 'The unit of the line height value specified by the user.' })
        .exactOptional(),
      isOverrideOverTextStyle: z
        .boolean()
        .meta({
          description:
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
        })
        .exactOptional(),
      boundVariables: z
        .object({
          fontFamily: VariableAliasSchema.exactOptional(),
          fontSize: VariableAliasSchema.exactOptional(),
          fontStyle: VariableAliasSchema.exactOptional(),
          fontWeight: VariableAliasSchema.exactOptional(),
          letterSpacing: VariableAliasSchema.exactOptional(),
          lineHeight: VariableAliasSchema.exactOptional(),
          paragraphSpacing: VariableAliasSchema.exactOptional(),
          paragraphIndent: VariableAliasSchema.exactOptional(),
        })
        .meta({ description: 'The variables bound to a particular field on this style' })
        .exactOptional(),
    })
    .meta({ description: 'Metadata for character formatting.' }),
  BaseTypeStyleSchema,
)

export type TypeStyle = z.infer<typeof TypeStyleSchema>

export const TypePropertiesTraitSchema = z.object({
  characters: z.string().meta({ description: 'The raw characters in the text node.' }),
  style: TypeStyleSchema.meta({ description: 'Style of text including font family and weight.' }),
  characterStyleOverrides: z
    .array(z.number())
    .meta({
      description:
        "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
    }),
  layoutVersion: z
    .number()
    .meta({
      description:
        'Internal property, preserved for backward compatibility. Avoid using this value.',
    })
    .exactOptional(),
  styleOverrideTable: z
    .record(z.string(), TypeStyleSchema)
    .meta({ description: 'Map from ID to TypeStyle for looking up style overrides.' }),
  lineTypes: z
    .array(z.enum(['NONE', 'ORDERED', 'UNORDERED']))
    .meta({
      description:
        'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
    }),
  lineIndentations: z
    .array(z.number())
    .meta({
      description:
        'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
    }),
})

export type TypePropertiesTrait = z.infer<typeof TypePropertiesTraitSchema>

export const TextNodeSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.object({
        type: z
          .literal('TEXT')
          .meta({ description: 'The type of this node, represented by the string literal "TEXT"' }),
      }),
      DefaultShapeTraitsSchema,
    ),
    TypePropertiesTraitSchema,
  ),
  AnnotationsTraitSchema,
)

export type TextNode = z.infer<typeof TextNodeSchema>

export const TextPathTypeStyleSchema = z.intersection(
  z
    .object({
      isOverrideOverTextStyle: z
        .boolean()
        .meta({
          description:
            'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
        })
        .exactOptional(),
      boundVariables: z
        .object({
          fontFamily: VariableAliasSchema.exactOptional(),
          fontSize: VariableAliasSchema.exactOptional(),
          fontStyle: VariableAliasSchema.exactOptional(),
          fontWeight: VariableAliasSchema.exactOptional(),
          letterSpacing: VariableAliasSchema.exactOptional(),
        })
        .meta({ description: 'The variables bound to a particular field on this style' })
        .exactOptional(),
    })
    .meta({ description: 'Metadata for character formatting for styles used in text paths.' }),
  BaseTypeStyleSchema,
)

export type TextPathTypeStyle = z.infer<typeof TextPathTypeStyleSchema>

export const TextPathPropertiesTraitSchema = z
  .looseObject({
    characters: z.string().meta({ description: 'The raw characters in the text path node.' }),
    style: TextPathTypeStyleSchema.meta({
      description: 'Style of text including font family and weight.',
    }),
    characterStyleOverrides: z
      .array(z.number())
      .meta({
        description:
          "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
      }),
    layoutVersion: z
      .number()
      .meta({
        description:
          'Internal property, preserved for backward compatibility. Avoid using this value.',
      })
      .exactOptional(),
    styleOverrideTable: z
      .record(z.string(), TextPathTypeStyleSchema)
      .meta({ description: 'Map from ID to TextPathTypeStyle for looking up style overrides.' }),
  })
  .refine((val) => ['textPathStartData'].every((key) => Object.hasOwn(val, key)))

export type TextPathPropertiesTrait = z.infer<typeof TextPathPropertiesTraitSchema>

export const TextPathNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('TEXT_PATH')
        .meta({
          description: 'The type of this node, represented by the string literal "TEXT_PATH"',
        }),
    }),
    DefaultShapeTraitsSchema,
  ),
  TextPathPropertiesTraitSchema,
)

export type TextPathNode = z.infer<typeof TextPathNodeSchema>

export const TransformModifiersTraitSchema = z.object({})

export type TransformModifiersTrait = z.infer<typeof TransformModifiersTraitSchema>

export const VectorNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('VECTOR')
        .meta({ description: 'The type of this node, represented by the string literal "VECTOR"' }),
    }),
    CornerRadiusShapeTraitsSchema,
  ),
  AnnotationsTraitSchema,
)

export type VectorNode = z.infer<typeof VectorNodeSchema>

export const WashiTapeNodeSchema = z.intersection(
  z.object({
    type: z
      .literal('WASHI_TAPE')
      .meta({
        description: 'The type of this node, represented by the string literal "WASHI_TAPE"',
      }),
  }),
  DefaultShapeTraitsSchema,
)

export type WashiTapeNode = z.infer<typeof WashiTapeNodeSchema>

type HasChildrenTraitType = { children: z.infer<typeof SubcanvasNodeSchema>[] }

export const HasChildrenTraitSchema: z.ZodType<HasChildrenTraitType> = z.object({
  children: z
    .array(z.lazy(() => SubcanvasNodeSchema))
    .meta({ description: 'An array of nodes that are direct children of this node' }),
})

export type HasChildrenTrait = z.infer<typeof HasChildrenTraitSchema>

type SubcanvasNodeType =
  | z.infer<typeof BooleanOperationNodeSchema>
  | z.infer<typeof ComponentNodeSchema>
  | z.infer<typeof ComponentSetNodeSchema>
  | z.infer<typeof ConnectorNodeSchema>
  | z.infer<typeof EllipseNodeSchema>
  | z.infer<typeof EmbedNodeSchema>
  | z.infer<typeof FrameNodeSchema>
  | z.infer<typeof GroupNodeSchema>
  | z.infer<typeof InstanceNodeSchema>
  | z.infer<typeof LineNodeSchema>
  | z.infer<typeof LinkUnfurlNodeSchema>
  | z.infer<typeof RectangleNodeSchema>
  | z.infer<typeof RegularPolygonNodeSchema>
  | z.infer<typeof SectionNodeSchema>
  | z.infer<typeof ShapeWithTextNodeSchema>
  | z.infer<typeof SliceNodeSchema>
  | z.infer<typeof StarNodeSchema>
  | z.infer<typeof StickyNodeSchema>
  | z.infer<typeof TableNodeSchema>
  | z.infer<typeof TableCellNodeSchema>
  | z.infer<typeof TextNodeSchema>
  | z.infer<typeof TextPathNodeSchema>
  | z.infer<typeof TransformGroupNodeSchema>
  | z.infer<typeof VectorNodeSchema>
  | z.infer<typeof WashiTapeNodeSchema>
  | z.infer<typeof WidgetNodeSchema>

export const SubcanvasNodeSchema: z.ZodType<SubcanvasNodeType> = z.xor([
  z.intersection(
    z.lazy(() => BooleanOperationNodeSchema),
    z.object({ type: z.literal('BOOLEAN_OPERATION') }),
  ),
  z.intersection(
    z.lazy(() => ComponentNodeSchema),
    z.object({ type: z.literal('COMPONENT') }),
  ),
  z.intersection(
    z.lazy(() => ComponentSetNodeSchema),
    z.object({ type: z.literal('COMPONENT_SET') }),
  ),
  z.intersection(ConnectorNodeSchema, z.object({ type: z.literal('CONNECTOR') })),
  z.intersection(EllipseNodeSchema, z.object({ type: z.literal('ELLIPSE') })),
  z.intersection(EmbedNodeSchema, z.object({ type: z.literal('EMBED') })),
  z.intersection(
    z.lazy(() => FrameNodeSchema),
    z.object({ type: z.literal('FRAME') }),
  ),
  z.intersection(
    z.lazy(() => GroupNodeSchema),
    z.object({ type: z.literal('GROUP') }),
  ),
  z.intersection(
    z.lazy(() => InstanceNodeSchema),
    z.object({ type: z.literal('INSTANCE') }),
  ),
  z.intersection(LineNodeSchema, z.object({ type: z.literal('LINE') })),
  z.intersection(LinkUnfurlNodeSchema, z.object({ type: z.literal('LINK_UNFURL') })),
  z.intersection(RectangleNodeSchema, z.object({ type: z.literal('RECTANGLE') })),
  z.intersection(RegularPolygonNodeSchema, z.object({ type: z.literal('REGULAR_POLYGON') })),
  z.intersection(
    z.lazy(() => SectionNodeSchema),
    z.object({ type: z.literal('SECTION') }),
  ),
  z.intersection(ShapeWithTextNodeSchema, z.object({ type: z.literal('SHAPE_WITH_TEXT') })),
  z.intersection(SliceNodeSchema, z.object({ type: z.literal('SLICE') })),
  z.intersection(StarNodeSchema, z.object({ type: z.literal('STAR') })),
  z.intersection(StickyNodeSchema, z.object({ type: z.literal('STICKY') })),
  z.intersection(
    z.lazy(() => TableNodeSchema),
    z.object({ type: z.literal('TABLE') }),
  ),
  z.intersection(TableCellNodeSchema, z.object({ type: z.literal('TABLE_CELL') })),
  z.intersection(TextNodeSchema, z.object({ type: z.literal('TEXT') })),
  z.intersection(TextPathNodeSchema, z.object({ type: z.literal('TEXT_PATH') })),
  z.intersection(
    z.lazy(() => TransformGroupNodeSchema),
    z.object({ type: z.literal('TRANSFORM_GROUP') }),
  ),
  z.intersection(VectorNodeSchema, z.object({ type: z.literal('VECTOR') })),
  z.intersection(WashiTapeNodeSchema, z.object({ type: z.literal('WASHI_TAPE') })),
  z.intersection(
    z.lazy(() => WidgetNodeSchema),
    z.object({ type: z.literal('WIDGET') }),
  ),
])

export type SubcanvasNode = z.infer<typeof SubcanvasNodeSchema>

type BooleanOperationNodeType = {
  type: 'BOOLEAN_OPERATION'
  booleanOperation: 'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'
} & z.infer<typeof IsLayerTraitSchema> &
  z.infer<typeof HasBlendModeAndOpacityTraitSchema> &
  z.infer<typeof HasChildrenTraitSchema> &
  z.infer<typeof HasLayoutTraitSchema> &
  z.infer<typeof HasGeometryTraitSchema> &
  z.infer<typeof HasExportSettingsTraitSchema> &
  z.infer<typeof HasEffectsTraitSchema> &
  z.infer<typeof HasMaskTraitSchema> &
  z.infer<typeof TransitionSourceTraitSchema>

export const BooleanOperationNodeSchema: z.ZodType<BooleanOperationNodeType> = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.object({
                    type: z
                      .literal('BOOLEAN_OPERATION')
                      .meta({
                        description:
                          'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      }),
                    booleanOperation: z
                      .enum(['UNION', 'INTERSECT', 'SUBTRACT', 'EXCLUDE'])
                      .meta({
                        description:
                          'A string enum indicating the type of boolean operation applied.',
                      }),
                  }),
                  IsLayerTraitSchema,
                ),
                HasBlendModeAndOpacityTraitSchema,
              ),
              z.lazy(() => HasChildrenTraitSchema),
            ),
            HasLayoutTraitSchema,
          ),
          HasGeometryTraitSchema,
        ),
        HasExportSettingsTraitSchema,
      ),
      HasEffectsTraitSchema,
    ),
    HasMaskTraitSchema,
  ),
  TransitionSourceTraitSchema,
)

export type BooleanOperationNode = z.infer<typeof BooleanOperationNodeSchema>

type ComponentNodeType = { type: 'COMPONENT' } & z.infer<typeof FrameTraitsSchema> &
  z.infer<typeof ComponentPropertiesTraitSchema>

export const ComponentNodeSchema: z.ZodType<ComponentNodeType> = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('COMPONENT')
        .meta({
          description: 'The type of this node, represented by the string literal "COMPONENT"',
        }),
    }),
    z.lazy(() => FrameTraitsSchema),
  ),
  ComponentPropertiesTraitSchema,
)

export type ComponentNode = z.infer<typeof ComponentNodeSchema>

type FrameTraitsType = z.infer<typeof IsLayerTraitSchema> &
  z.infer<typeof HasBlendModeAndOpacityTraitSchema> &
  z.infer<typeof HasChildrenTraitSchema> &
  z.infer<typeof HasLayoutTraitSchema> &
  z.infer<typeof HasFramePropertiesTraitSchema> &
  z.infer<typeof CornerTraitSchema> &
  z.infer<typeof HasGeometryTraitSchema> &
  z.infer<typeof HasExportSettingsTraitSchema> &
  z.infer<typeof HasEffectsTraitSchema> &
  z.infer<typeof HasMaskTraitSchema> &
  z.infer<typeof TransitionSourceTraitSchema> &
  z.infer<typeof IndividualStrokesTraitSchema> &
  z.infer<typeof VariableWidthStrokesTraitSchema> &
  z.infer<typeof ComplexStrokesTraitSchema> &
  z.infer<typeof DevStatusTraitSchema> &
  z.infer<typeof AnnotationsTraitSchema>

export const FrameTraitsSchema: z.ZodType<FrameTraitsType> = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z.intersection(
                        z.intersection(
                          z.intersection(
                            z.intersection(IsLayerTraitSchema, HasBlendModeAndOpacityTraitSchema),
                            z.lazy(() => HasChildrenTraitSchema),
                          ),
                          HasLayoutTraitSchema,
                        ),
                        HasFramePropertiesTraitSchema,
                      ),
                      CornerTraitSchema,
                    ),
                    HasGeometryTraitSchema,
                  ),
                  HasExportSettingsTraitSchema,
                ),
                HasEffectsTraitSchema,
              ),
              HasMaskTraitSchema,
            ),
            TransitionSourceTraitSchema,
          ),
          IndividualStrokesTraitSchema,
        ),
        VariableWidthStrokesTraitSchema,
      ),
      ComplexStrokesTraitSchema,
    ),
    DevStatusTraitSchema,
  ),
  AnnotationsTraitSchema,
)

export type FrameTraits = z.infer<typeof FrameTraitsSchema>

type ComponentSetNodeType = { type: 'COMPONENT_SET' } & z.infer<typeof FrameTraitsSchema> &
  z.infer<typeof ComponentPropertiesTraitSchema>

export const ComponentSetNodeSchema: z.ZodType<ComponentSetNodeType> = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('COMPONENT_SET')
        .meta({
          description: 'The type of this node, represented by the string literal "COMPONENT_SET"',
        }),
    }),
    z.lazy(() => FrameTraitsSchema),
  ),
  ComponentPropertiesTraitSchema,
)

export type ComponentSetNode = z.infer<typeof ComponentSetNodeSchema>

type FrameNodeType = { type: 'FRAME' } & z.infer<typeof FrameTraitsSchema>

export const FrameNodeSchema: z.ZodType<FrameNodeType> = z.intersection(
  z.object({
    type: z
      .literal('FRAME')
      .meta({ description: 'The type of this node, represented by the string literal "FRAME"' }),
  }),
  z.lazy(() => FrameTraitsSchema),
)

export type FrameNode = z.infer<typeof FrameNodeSchema>

type GroupNodeType = { type: 'GROUP' } & z.infer<typeof FrameTraitsSchema>

export const GroupNodeSchema: z.ZodType<GroupNodeType> = z.intersection(
  z.object({
    type: z
      .literal('GROUP')
      .meta({ description: 'The type of this node, represented by the string literal "GROUP"' }),
  }),
  z.lazy(() => FrameTraitsSchema),
)

export type GroupNode = z.infer<typeof GroupNodeSchema>

type InstanceNodeType = {
  type: 'INSTANCE'
  componentId: string
  isExposedInstance?: boolean
  exposedInstances?: string[]
  componentProperties?: { [key: string]: z.infer<typeof ComponentPropertySchema> }
  overrides: z.infer<typeof OverridesSchema>[]
} & z.infer<typeof FrameTraitsSchema>

export const InstanceNodeSchema: z.ZodType<InstanceNodeType> = z.intersection(
  z.object({
    type: z
      .literal('INSTANCE')
      .meta({ description: 'The type of this node, represented by the string literal "INSTANCE"' }),
    componentId: z.string().meta({ description: 'ID of component that this instance came from.' }),
    isExposedInstance: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, this node has been marked as exposed to its containing component or component set.',
      })
      .exactOptional(),
    exposedInstances: z
      .array(z.string())
      .meta({ description: "IDs of instances that have been exposed to this node's level." })
      .exactOptional(),
    componentProperties: z
      .record(z.string(), ComponentPropertySchema)
      .meta({
        description:
          'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      })
      .exactOptional(),
    overrides: z
      .array(OverridesSchema)
      .meta({
        description:
          'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      }),
  }),
  z.lazy(() => FrameTraitsSchema),
)

export type InstanceNode = z.infer<typeof InstanceNodeSchema>

type SectionNodeType = { type: 'SECTION'; sectionContentsHidden: boolean } & z.infer<
  typeof IsLayerTraitSchema
> &
  z.infer<typeof HasGeometryTraitSchema> &
  z.infer<typeof HasChildrenTraitSchema> &
  z.infer<typeof HasLayoutTraitSchema> &
  z.infer<typeof DevStatusTraitSchema>

export const SectionNodeSchema: z.ZodType<SectionNodeType> = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            type: z
              .literal('SECTION')
              .meta({
                description: 'The type of this node, represented by the string literal "SECTION"',
              }),
            sectionContentsHidden: z
              .boolean()
              .default(false)
              .meta({ description: 'Whether the contents of the section are visible' }),
          }),
          IsLayerTraitSchema,
        ),
        HasGeometryTraitSchema,
      ),
      z.lazy(() => HasChildrenTraitSchema),
    ),
    HasLayoutTraitSchema,
  ),
  DevStatusTraitSchema,
)

export type SectionNode = z.infer<typeof SectionNodeSchema>

type TableNodeType = { type: 'TABLE' } & z.infer<typeof IsLayerTraitSchema> &
  z.infer<typeof HasChildrenTraitSchema> &
  z.infer<typeof HasLayoutTraitSchema> &
  z.infer<typeof MinimalStrokesTraitSchema> &
  z.infer<typeof HasEffectsTraitSchema> &
  z.infer<typeof HasBlendModeAndOpacityTraitSchema> &
  z.infer<typeof HasExportSettingsTraitSchema>

export const TableNodeSchema: z.ZodType<TableNodeType> = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.object({
                type: z
                  .literal('TABLE')
                  .meta({
                    description: 'The type of this node, represented by the string literal "TABLE"',
                  }),
              }),
              IsLayerTraitSchema,
            ),
            z.lazy(() => HasChildrenTraitSchema),
          ),
          HasLayoutTraitSchema,
        ),
        MinimalStrokesTraitSchema,
      ),
      HasEffectsTraitSchema,
    ),
    HasBlendModeAndOpacityTraitSchema,
  ),
  HasExportSettingsTraitSchema,
)

export type TableNode = z.infer<typeof TableNodeSchema>

type TransformGroupNodeType = { type: 'TRANSFORM_GROUP' } & z.infer<typeof FrameTraitsSchema> &
  z.infer<typeof TransformModifiersTraitSchema>

export const TransformGroupNodeSchema: z.ZodType<TransformGroupNodeType> = z.intersection(
  z.intersection(
    z.object({
      type: z
        .literal('TRANSFORM_GROUP')
        .meta({
          description: 'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        }),
    }),
    z.lazy(() => FrameTraitsSchema),
  ),
  TransformModifiersTraitSchema,
)

export type TransformGroupNode = z.infer<typeof TransformGroupNodeSchema>

type WidgetNodeType = { type: 'WIDGET' } & z.infer<typeof IsLayerTraitSchema> &
  z.infer<typeof HasExportSettingsTraitSchema> &
  z.infer<typeof HasChildrenTraitSchema>

export const WidgetNodeSchema: z.ZodType<WidgetNodeType> = z.intersection(
  z.intersection(
    z.intersection(
      z.object({
        type: z
          .literal('WIDGET')
          .meta({
            description: 'The type of this node, represented by the string literal "WIDGET"',
          }),
      }),
      IsLayerTraitSchema,
    ),
    HasExportSettingsTraitSchema,
  ),
  z.lazy(() => HasChildrenTraitSchema),
)

export type WidgetNode = z.infer<typeof WidgetNodeSchema>

export const FlowStartingPointSchema = z
  .object({
    nodeId: z.string().meta({ description: 'Unique identifier specifying the frame.' }),
    name: z.string().meta({ description: 'Name of flow.' }),
  })
  .meta({
    description:
      'A flow starting point used when launching a prototype to enter Presentation view.',
  })

export type FlowStartingPoint = z.infer<typeof FlowStartingPointSchema>

export const SizeSchema = z
  .object({
    width: z.number().meta({ description: 'The width of a size.' }),
    height: z.number().meta({ description: 'the height of a size.' }),
  })
  .meta({ description: 'A width and a height.' })

export type Size = z.infer<typeof SizeSchema>

export const PrototypeDeviceSchema = z
  .object({
    type: z.enum(['NONE', 'PRESET', 'CUSTOM', 'PRESENTATION']),
    size: SizeSchema.exactOptional(),
    presetIdentifier: z.string().exactOptional(),
    rotation: z.enum(['NONE', 'CCW_90']),
  })
  .meta({ description: 'The device used to view a prototype.' })

export type PrototypeDevice = z.infer<typeof PrototypeDeviceSchema>

export const MeasurementStartEndSchema = z
  .object({ nodeId: z.string(), side: z.enum(['TOP', 'RIGHT', 'BOTTOM', 'LEFT']) })
  .meta({ description: 'The node and side a measurement is pinned to' })

export type MeasurementStartEnd = z.infer<typeof MeasurementStartEndSchema>

export const MeasurementOffsetInnerSchema = z
  .object({ type: z.literal('INNER'), relative: z.number() })
  .meta({ description: 'Measurement offset relative to the inside of the start node' })

export type MeasurementOffsetInner = z.infer<typeof MeasurementOffsetInnerSchema>

export const MeasurementOffsetOuterSchema = z
  .object({ type: z.literal('OUTER'), fixed: z.number() })
  .meta({ description: 'Measurement offset relative to the outside of the start node' })

export type MeasurementOffsetOuter = z.infer<typeof MeasurementOffsetOuterSchema>

export const MeasurementSchema = z
  .object({
    id: z.string(),
    start: MeasurementStartEndSchema,
    end: MeasurementStartEndSchema,
    offset: z.xor([MeasurementOffsetInnerSchema, MeasurementOffsetOuterSchema]),
    freeText: z
      .string()
      .meta({ description: 'When manually overridden, the displayed value of the measurement' })
      .exactOptional(),
  })
  .meta({ description: 'A pinned distance between two nodes in Dev Mode' })

export type Measurement = z.infer<typeof MeasurementSchema>

export const CanvasNodeSchema = z.intersection(
  z.intersection(
    z.object({
      type: z.literal('CANVAS'),
      children: z.array(SubcanvasNodeSchema),
      backgroundColor: RGBASchema.meta({ description: 'Background color of the canvas.' }),
      prototypeStartNodeID: z
        .string()
        .nullable()
        .meta({
          description:
            'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
          deprecated: true,
        }),
      flowStartingPoints: z
        .array(FlowStartingPointSchema)
        .meta({
          description:
            'An array of flow starting points sorted by its position in the prototype settings panel.',
        }),
      prototypeDevice: PrototypeDeviceSchema.meta({
        description: 'The device used to view a prototype.',
      }),
      prototypeBackgrounds: z
        .array(RGBASchema)
        .meta({
          description:
            'The background color of the prototype (currently only supports a single solid color paint).',
        })
        .exactOptional(),
      measurements: z.array(MeasurementSchema).exactOptional(),
    }),
    IsLayerTraitSchema,
  ),
  HasExportSettingsTraitSchema,
)

export type CanvasNode = z.infer<typeof CanvasNodeSchema>

export const DocumentNodeSchema = z.intersection(
  z.object({ type: z.literal('DOCUMENT'), children: z.array(CanvasNodeSchema) }),
  IsLayerTraitSchema,
)

export type DocumentNode = z.infer<typeof DocumentNodeSchema>

export const NodeSchema = z.xor([
  z.intersection(BooleanOperationNodeSchema, z.object({ type: z.literal('BOOLEAN_OPERATION') })),
  z.intersection(ComponentNodeSchema, z.object({ type: z.literal('COMPONENT') })),
  z.intersection(ComponentSetNodeSchema, z.object({ type: z.literal('COMPONENT_SET') })),
  z.intersection(ConnectorNodeSchema, z.object({ type: z.literal('CONNECTOR') })),
  z.intersection(EllipseNodeSchema, z.object({ type: z.literal('ELLIPSE') })),
  z.intersection(EmbedNodeSchema, z.object({ type: z.literal('EMBED') })),
  z.intersection(FrameNodeSchema, z.object({ type: z.literal('FRAME') })),
  z.intersection(GroupNodeSchema, z.object({ type: z.literal('GROUP') })),
  z.intersection(InstanceNodeSchema, z.object({ type: z.literal('INSTANCE') })),
  z.intersection(LineNodeSchema, z.object({ type: z.literal('LINE') })),
  z.intersection(LinkUnfurlNodeSchema, z.object({ type: z.literal('LINK_UNFURL') })),
  z.intersection(RectangleNodeSchema, z.object({ type: z.literal('RECTANGLE') })),
  z.intersection(RegularPolygonNodeSchema, z.object({ type: z.literal('REGULAR_POLYGON') })),
  z.intersection(SectionNodeSchema, z.object({ type: z.literal('SECTION') })),
  z.intersection(ShapeWithTextNodeSchema, z.object({ type: z.literal('SHAPE_WITH_TEXT') })),
  z.intersection(SliceNodeSchema, z.object({ type: z.literal('SLICE') })),
  z.intersection(StarNodeSchema, z.object({ type: z.literal('STAR') })),
  z.intersection(StickyNodeSchema, z.object({ type: z.literal('STICKY') })),
  z.intersection(TableNodeSchema, z.object({ type: z.literal('TABLE') })),
  z.intersection(TableCellNodeSchema, z.object({ type: z.literal('TABLE_CELL') })),
  z.intersection(TextNodeSchema, z.object({ type: z.literal('TEXT') })),
  z.intersection(TextPathNodeSchema, z.object({ type: z.literal('TEXT_PATH') })),
  z.intersection(TransformGroupNodeSchema, z.object({ type: z.literal('TRANSFORM_GROUP') })),
  z.intersection(VectorNodeSchema, z.object({ type: z.literal('VECTOR') })),
  z.intersection(WashiTapeNodeSchema, z.object({ type: z.literal('WASHI_TAPE') })),
  z.intersection(WidgetNodeSchema, z.object({ type: z.literal('WIDGET') })),
  z.intersection(DocumentNodeSchema, z.object({ type: z.literal('DOCUMENT') })),
  z.intersection(CanvasNodeSchema, z.object({ type: z.literal('CANVAS') })),
])

export type Node = z.infer<typeof NodeSchema>

export const StyleTypeSchema = z
  .enum(['FILL', 'TEXT', 'EFFECT', 'GRID'])
  .meta({ description: 'The type of style' })

export type StyleType = z.infer<typeof StyleTypeSchema>

export const StyleSchema = z
  .object({
    key: z.string().meta({ description: 'The key of the style' }),
    name: z.string().meta({ description: 'Name of the style' }),
    description: z.string().meta({ description: 'Description of the style' }),
    remote: z
      .boolean()
      .meta({ description: "Whether this style is a remote style that doesn't live in this file" }),
    styleType: StyleTypeSchema,
  })
  .meta({
    description:
      "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
  })

export type Style = z.infer<typeof StyleSchema>

export const DocumentationLinkSchema = z
  .object({
    uri: z.string().meta({ description: 'Should be a valid URI (e.g. https://www.figma.com).' }),
  })
  .meta({ description: 'Represents a link to documentation for a component or component set.' })

export type DocumentationLink = z.infer<typeof DocumentationLinkSchema>

export const ComponentSchema = z
  .object({
    key: z.string().meta({ description: 'The key of the component' }),
    name: z.string().meta({ description: 'Name of the component' }),
    description: z
      .string()
      .meta({ description: 'The description of the component as entered in the editor' }),
    componentSetId: z
      .string()
      .meta({ description: 'The ID of the component set if the component belongs to one' })
      .exactOptional(),
    documentationLinks: z
      .array(DocumentationLinkSchema)
      .meta({ description: 'An array of documentation links attached to this component' }),
    remote: z
      .boolean()
      .meta({
        description: "Whether this component is a remote component that doesn't live in this file",
      }),
  })
  .meta({
    description:
      'A description of a main component. Helps you identify which component instances are attached to.',
  })

export type Component = z.infer<typeof ComponentSchema>

export const ComponentSetSchema = z
  .object({
    key: z.string().meta({ description: 'The key of the component set' }),
    name: z.string().meta({ description: 'Name of the component set' }),
    description: z
      .string()
      .meta({ description: 'The description of the component set as entered in the editor' }),
    documentationLinks: z
      .array(DocumentationLinkSchema)
      .meta({ description: 'An array of documentation links attached to this component set' })
      .exactOptional(),
    remote: z
      .boolean()
      .meta({
        description:
          "Whether this component set is a remote component set that doesn't live in this file",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A description of a component set, which is a node containing a set of variants of a component.',
  })

export type ComponentSet = z.infer<typeof ComponentSetSchema>

export const FrameOffsetSchema = z
  .object({
    node_id: z.string().meta({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema.meta({
      description: '2D vector offset within the frame from the top-left corner.',
    }),
  })
  .meta({ description: 'Position of a comment relative to the frame to which it is attached.' })

export type FrameOffset = z.infer<typeof FrameOffsetSchema>

export const RegionSchema = z
  .object({
    x: z.number().meta({ description: 'X coordinate of the position.' }),
    y: z.number().meta({ description: 'Y coordinate of the position.' }),
    region_height: z
      .number()
      .meta({ description: 'The height of the comment region. Must be greater than 0.' }),
    region_width: z
      .number()
      .meta({ description: 'The width of the comment region. Must be greater than 0.' }),
    comment_pin_corner: z
      .enum(['top-left', 'top-right', 'bottom-left', 'bottom-right'])
      .default('bottom-right')
      .meta({
        description:
          "The corner of the comment region to pin to the node's corner as a string enum.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Position of a region comment on the canvas.' })

export type Region = z.infer<typeof RegionSchema>

export const FrameOffsetRegionSchema = z
  .object({
    node_id: z.string().meta({ description: 'Unique id specifying the frame.' }),
    node_offset: VectorSchema.meta({
      description: '2D vector offset within the frame from the top-left corner.',
    }),
    region_height: z
      .number()
      .meta({ description: 'The height of the comment region. Must be greater than 0.' }),
    region_width: z
      .number()
      .meta({ description: 'The width of the comment region. Must be greater than 0.' }),
    comment_pin_corner: z
      .enum(['top-left', 'top-right', 'bottom-left', 'bottom-right'])
      .default('bottom-right')
      .meta({
        description:
          "The corner of the comment region to pin to the node's corner as a string enum.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Position of a region comment relative to the frame to which it is attached.',
  })

export type FrameOffsetRegion = z.infer<typeof FrameOffsetRegionSchema>

export const UserSchema = z
  .object({
    id: z.string().meta({ description: 'Unique stable id of the user.' }),
    handle: z.string().meta({ description: 'Name of the user.' }),
    img_url: z.string().meta({ description: "URL link to the user's profile image." }),
  })
  .meta({ description: 'A description of a user.' })

export type User = z.infer<typeof UserSchema>

export const EmojiSchema = z
  .string()
  .meta({
    description:
      'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
  })

export type Emoji = z.infer<typeof EmojiSchema>

export const ReactionSchema = z
  .object({
    user: UserSchema.meta({ description: 'The user who left the reaction.' }),
    emoji: EmojiSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the reaction was left.' }),
  })
  .meta({ description: 'A reaction left by a user.' })

export type Reaction = z.infer<typeof ReactionSchema>

export const CommentSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for comment.' }),
    client_meta: z
      .xor([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema])
      .meta({
        description:
          'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
      }),
    file_key: z.string().meta({ description: 'The file in which the comment lives' }),
    parent_id: z
      .string()
      .meta({ description: 'If present, the id of the comment to which this is the reply' })
      .exactOptional(),
    user: UserSchema.meta({ description: 'The user who left the comment' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the comment was left' }),
    resolved_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'If set, the UTC ISO 8601 time the comment was resolved' })
      .exactOptional(),
    message: z.string().meta({ description: 'The content of the comment' }),
    order_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Only set for top level comments. The number displayed with the comment in the UI',
      }),
    reactions: z
      .array(ReactionSchema)
      .meta({ description: 'An array of reactions to the comment' }),
  })
  .meta({ description: 'A comment or reply left by a user.' })

export type Comment = z.infer<typeof CommentSchema>

export const FrameInfoSchema = z
  .object({
    nodeId: z
      .string()
      .meta({ description: 'The ID of the frame node within the file.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the frame node.' }).exactOptional(),
    backgroundColor: z
      .string()
      .meta({ description: 'The background color of the frame node.' })
      .exactOptional(),
    pageId: z.string().meta({ description: 'The ID of the page containing the frame node.' }),
    pageName: z.string().meta({ description: 'The name of the page containing the frame node.' }),
    containingStateGroup: z
      .xor([
        z.object({
          nodeId: z
            .string()
            .meta({ description: 'The ID of the state group node.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the state group node.' })
            .exactOptional(),
        }),
        z.null(),
      ])
      .meta({ description: 'Deprecated - Use containingComponentSet instead.', deprecated: true })
      .exactOptional(),
    containingComponentSet: z
      .xor([
        z.object({
          nodeId: z
            .string()
            .meta({ description: 'The ID of the component set node.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the component set node.' })
            .exactOptional(),
        }),
        z.null(),
      ])
      .meta({ description: 'The component set node that contains the frame node.' })
      .exactOptional(),
  })
  .meta({ description: 'Data on the frame a component resides in.' })

export type FrameInfo = z.infer<typeof FrameInfoSchema>

export const PublishedComponentSchema = z
  .object({
    key: z.string().meta({ description: 'The unique identifier for the component.' }),
    file_key: z
      .string()
      .meta({
        description: 'The unique identifier of the Figma file that contains the component.',
      }),
    node_id: z
      .string()
      .meta({ description: 'The unique identifier of the component node within the Figma file.' }),
    thumbnail_url: z
      .string()
      .meta({ description: 'A URL to a thumbnail image of the component.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the component.' }),
    description: z
      .string()
      .meta({ description: 'The description of the component as entered by the publisher.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the component was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the component was last updated.' }),
    user: UserSchema.meta({ description: 'The user who last updated the component.' }),
    containing_frame: FrameInfoSchema.meta({
      description: 'The containing frame of the component.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An arrangement of published UI elements that can be instantiated across figma files.',
  })

export type PublishedComponent = z.infer<typeof PublishedComponentSchema>

export const PublishedComponentSetSchema = z
  .object({
    key: z.string().meta({ description: 'The unique identifier for the component set.' }),
    file_key: z
      .string()
      .meta({
        description: 'The unique identifier of the Figma file that contains the component set.',
      }),
    node_id: z
      .string()
      .meta({
        description: 'The unique identifier of the component set node within the Figma file.',
      }),
    thumbnail_url: z
      .string()
      .meta({ description: 'A URL to a thumbnail image of the component set.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the component set.' }),
    description: z
      .string()
      .meta({ description: 'The description of the component set as entered by the publisher.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the component set was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the component set was last updated.' }),
    user: UserSchema.meta({ description: 'The user who last updated the component set.' }),
    containing_frame: FrameInfoSchema.meta({
      description: 'The containing frame of the component set.',
    }).exactOptional(),
  })
  .meta({ description: 'A node containing a set of variants of a component.' })

export type PublishedComponentSet = z.infer<typeof PublishedComponentSetSchema>

export const PublishedStyleSchema = z
  .object({
    key: z.string().meta({ description: 'The unique identifier for the style' }),
    file_key: z
      .string()
      .meta({ description: 'The unique identifier of the Figma file that contains the style.' }),
    node_id: z.string().meta({ description: 'ID of the style node within the figma file' }),
    style_type: StyleTypeSchema,
    thumbnail_url: z
      .string()
      .meta({ description: 'A URL to a thumbnail image of the style.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the style.' }),
    description: z
      .string()
      .meta({ description: 'The description of the style as entered by the publisher.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the style was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time when the style was last updated.' }),
    user: UserSchema.meta({ description: 'The user who last updated the style.' }),
    sort_position: z
      .string()
      .meta({ description: 'A user specified order number by which the style can be sorted.' }),
  })
  .meta({ description: 'A set of published properties that can be applied to nodes.' })

export type PublishedStyle = z.infer<typeof PublishedStyleSchema>

export const ProjectSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the project.' }),
    name: z.string().meta({ description: 'The name of the project.' }),
  })
  .meta({
    description: 'A Project can be identified by both the Project name, and the Project ID.',
  })

export type Project = z.infer<typeof ProjectSchema>

export const VersionSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for version' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the version was created' }),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The label given to the version in the editor' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the version as entered in the editor' }),
    user: UserSchema.meta({ description: 'The user that created the version' }),
    thumbnail_url: z
      .string()
      .meta({ description: 'A URL to a thumbnail image of the file version.' })
      .exactOptional(),
  })
  .meta({ description: 'A version of a file' })

export type Version = z.infer<typeof VersionSchema>

export const CreateFolderRequestSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the folder.' }),
    sharing_audience_control: z
      .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
      .meta({
        description:
          'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
      }),
  })
  .meta({ description: 'Properties for the folder to create.' })

export type CreateFolderRequest = z.infer<typeof CreateFolderRequestSchema>

export const FolderSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the folder.' }),
    name: z.string().meta({ description: 'The name of the folder.' }),
    parent_folder_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
      }),
    sharing_audience_control: z
      .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
      .meta({ description: 'The audience that can access the folder.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the folder was created.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
  })

export type Folder = z.infer<typeof FolderSchema>

export const WebhookV2EventSchema = z
  .enum([
    'PING',
    'FILE_UPDATE',
    'FILE_VERSION_UPDATE',
    'FILE_DELETE',
    'LIBRARY_PUBLISH',
    'FILE_COMMENT',
    'DEV_MODE_STATUS_UPDATE',
  ])
  .meta({ description: 'An enum representing the possible events that a webhook can subscribe to' })

export type WebhookV2Event = z.infer<typeof WebhookV2EventSchema>

export const WebhookV2StatusSchema = z
  .enum(['ACTIVE', 'PAUSED'])
  .meta({
    description:
      'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
  })

export type WebhookV2Status = z.infer<typeof WebhookV2StatusSchema>

export const WebhookV2Schema = z
  .object({
    id: z.string().meta({ description: 'The ID of the webhook' }),
    event_type: WebhookV2EventSchema.meta({ description: 'The event this webhook triggers on' }),
    team_id: z
      .string()
      .meta({
        description:
          'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
        deprecated: true,
      }),
    context: z
      .string()
      .meta({
        description:
          'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
      }),
    context_id: z
      .string()
      .meta({ description: 'The ID of the context this webhook is attached to' }),
    plan_api_id: z
      .string()
      .meta({
        description: 'The plan API ID of the team or organization where this webhook was created',
      }),
    status: WebhookV2StatusSchema.meta({ description: 'The current status of the webhook' }),
    client_id: z
      .string()
      .nullable()
      .meta({
        description: 'The client ID of the OAuth application that registered this webhook, if any',
      }),
    passcode: z
      .string()
      .meta({
        description:
          'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
      }),
    endpoint: z
      .string()
      .meta({ description: 'The endpoint that will be hit when the webhook is triggered' }),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
      }),
  })
  .meta({ description: 'A description of an HTTP webhook (from Figma back to your application)' })

export type WebhookV2 = z.infer<typeof WebhookV2Schema>

export const WebhookV2RequestInfoSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the webhook' }),
    endpoint: z.string().meta({ description: 'The actual endpoint the request was sent to' }),
    payload: z
      .object({})
      .meta({ description: 'The contents of the request that was sent to the endpoint' }),
    sent_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC ISO 8601 timestamp of when the request was sent' }),
  })
  .meta({ description: 'Information regarding the request sent to a webhook endpoint' })

export type WebhookV2RequestInfo = z.infer<typeof WebhookV2RequestInfoSchema>

export const WebhookV2ResponseInfoSchema = z
  .object({
    status: z.string().meta({ description: 'HTTP status code of the response' }),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC ISO 8601 timestamp of when the response was received' }),
  })
  .nullable()
  .meta({ description: 'Information regarding the reply sent back from a webhook endpoint' })

export type WebhookV2ResponseInfo = z.infer<typeof WebhookV2ResponseInfoSchema>

export const WebhookV2RequestSchema = z
  .object({
    webhook_id: z.string().meta({ description: 'The ID of the webhook the requests were sent to' }),
    request_info: WebhookV2RequestInfoSchema,
    response_info: WebhookV2ResponseInfoSchema,
    error_msg: z
      .string()
      .nullable()
      .meta({ description: 'Error message for this request. NULL if no error occurred' }),
  })
  .meta({
    description: 'Information regarding the most recent interactions sent to a webhook endpoint',
  })

export type WebhookV2Request = z.infer<typeof WebhookV2RequestSchema>

export const LibraryItemDataSchema = z
  .object({
    key: z.string().meta({ description: 'Unique identifier for the library item' }),
    name: z.string().meta({ description: 'Name of the library item' }),
  })
  .meta({
    description:
      'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
  })

export type LibraryItemData = z.infer<typeof LibraryItemDataSchema>

export const CommentFragmentSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'Comment text that is set if a fragment is text based' })
      .exactOptional(),
    mention: z
      .string()
      .meta({ description: 'User id that is set if a fragment refers to a user mention' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
  })

export type CommentFragment = z.infer<typeof CommentFragmentSchema>

export const WebhookBasePayloadSchema = z.object({
  passcode: z
    .string()
    .meta({
      description:
        'The passcode specified when the webhook was created, should match what was initially provided',
    }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC ISO 8601 timestamp of when the event was triggered.' }),
  webhook_id: z.string().meta({ description: 'The id of the webhook that caused the callback' }),
})

export type WebhookBasePayload = z.infer<typeof WebhookBasePayloadSchema>

export const WebhookPingPayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({ event_type: z.literal('PING') }),
)

export type WebhookPingPayload = z.infer<typeof WebhookPingPayloadSchema>

export const WebhookFileUpdatePayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('FILE_UPDATE'),
    file_key: z.string().meta({ description: 'The key of the file that was updated' }),
    file_name: z.string().meta({ description: 'The name of the file that was updated' }),
  }),
)

export type WebhookFileUpdatePayload = z.infer<typeof WebhookFileUpdatePayloadSchema>

export const WebhookFileDeletePayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('FILE_DELETE'),
    file_key: z.string().meta({ description: 'The key of the file that was deleted' }),
    file_name: z.string().meta({ description: 'The name of the file that was deleted' }),
    triggered_by: UserSchema.meta({
      description: 'The user that deleted the file and triggered this event',
    }),
  }),
)

export type WebhookFileDeletePayload = z.infer<typeof WebhookFileDeletePayloadSchema>

export const WebhookFileVersionUpdatePayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('FILE_VERSION_UPDATE'),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC ISO 8601 timestamp of when the version was created' }),
    description: z
      .string()
      .meta({ description: 'Description of the version in the version history' })
      .exactOptional(),
    file_key: z.string().meta({ description: 'The key of the file that was updated' }),
    file_name: z.string().meta({ description: 'The name of the file that was updated' }),
    triggered_by: UserSchema.meta({
      description: 'The user that created the named version and triggered this event',
    }),
    version_id: z.string().meta({ description: 'ID of the published version' }),
  }),
)

export type WebhookFileVersionUpdatePayload = z.infer<typeof WebhookFileVersionUpdatePayloadSchema>

export const WebhookLibraryPublishPayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('LIBRARY_PUBLISH'),
    created_components: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Components that were created by the library publish' }),
    created_styles: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Styles that were created by the library publish' }),
    created_variables: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Variables that were created by the library publish' }),
    modified_components: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Components that were modified by the library publish' }),
    modified_styles: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Styles that were modified by the library publish' }),
    modified_variables: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Variables that were modified by the library publish' }),
    deleted_components: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Components that were deleted by the library publish' }),
    deleted_styles: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Styles that were deleted by the library publish' }),
    deleted_variables: z
      .array(LibraryItemDataSchema)
      .meta({ description: 'Variables that were deleted by the library publish' }),
    description: z
      .string()
      .meta({ description: 'Description of the library publish' })
      .exactOptional(),
    file_key: z.string().meta({ description: 'The key of the file that was published' }),
    file_name: z.string().meta({ description: 'The name of the file that was published' }),
    library_item: LibraryItemDataSchema.meta({
      description: 'The library item that was published',
    }),
    triggered_by: UserSchema.meta({
      description: 'The user that published the library and triggered this event',
    }),
  }),
)

export type WebhookLibraryPublishPayload = z.infer<typeof WebhookLibraryPublishPayloadSchema>

export const WebhookFileCommentPayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('FILE_COMMENT'),
    comment: z.array(CommentFragmentSchema).meta({ description: 'Contents of the comment itself' }),
    comment_id: z.string().meta({ description: 'Unique identifier for comment' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the comment was left' }),
    file_key: z.string().meta({ description: 'The key of the file that was commented on' }),
    file_name: z.string().meta({ description: 'The name of the file that was commented on' }),
    mentions: z
      .array(UserSchema)
      .meta({ description: 'Users that were mentioned in the comment' })
      .exactOptional(),
    triggered_by: UserSchema.meta({
      description: 'The user that made the comment and triggered this event',
    }),
  }),
)

export type WebhookFileCommentPayload = z.infer<typeof WebhookFileCommentPayloadSchema>

export const DevResourceSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of the dev resource' }),
    name: z.string().meta({ description: 'The name of the dev resource.' }),
    url: z.string().meta({ description: 'The URL of the dev resource.' }),
    file_key: z.string().meta({ description: 'The file key where the dev resource belongs.' }),
    node_id: z.string().meta({ description: 'The target node to attach the dev resource to.' }),
  })
  .meta({ description: 'A dev resource in a file' })

export type DevResource = z.infer<typeof DevResourceSchema>

export const WebhookDevModeStatusUpdatePayloadSchema = z.intersection(
  WebhookBasePayloadSchema,
  z.object({
    event_type: z.literal('DEV_MODE_STATUS_UPDATE'),
    file_key: z.string().meta({ description: 'The key of the file that was updated' }),
    file_name: z.string().meta({ description: 'The name of the file that was updated' }),
    node_id: z
      .string()
      .meta({
        description: 'The id of the node where the Dev Mode status changed. For example, "43:2"',
      }),
    related_links: z
      .array(DevResourceSchema)
      .meta({
        description: 'An array of related links that have been applied to the layer in the file',
      }),
    status: z
      .string()
      .meta({ description: 'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"' }),
    triggered_by: UserSchema.meta({
      description: 'The user that made the status change and triggered the event',
    }),
  }),
)

export type WebhookDevModeStatusUpdatePayload = z.infer<
  typeof WebhookDevModeStatusUpdatePayloadSchema
>

export const ActivityLogUserEntitySchema = z
  .object({
    type: z.literal('user').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique stable id of the user.' }),
    name: z.string().meta({ description: 'Name of the user.' }),
    email: z.string().meta({ description: "Email associated with the user's account." }),
  })
  .meta({ description: 'A Figma user' })

export type ActivityLogUserEntity = z.infer<typeof ActivityLogUserEntitySchema>

export const LinkAccessSchema = z
  .enum(['view', 'edit', 'org_view', 'org_edit', 'inherit'])
  .meta({ description: 'Access policy for users who have the link to the resource.' })

export type LinkAccess = z.infer<typeof LinkAccessSchema>

export const ActivityLogFileEntitySchema = z
  .object({
    type: z.literal('file').meta({ description: 'The type of entity.' }),
    key: z.string().meta({ description: 'Unique identifier of the file.' }),
    name: z.string().meta({ description: 'Name of the file.' }),
    editor_type: z
      .enum(['figma', 'figjam'])
      .meta({ description: 'Indicates if the object is a file on Figma Design or FigJam.' }),
    link_access: LinkAccessSchema.meta({
      description: 'Access policy for users who have the link to the file.',
    }),
    proto_link_access: z
      .enum(['view', 'org_view', 'inherit'])
      .meta({ description: "Access policy for users who have the link to the file's prototype." }),
  })
  .meta({ description: 'A Figma Design or FigJam file' })

export type ActivityLogFileEntity = z.infer<typeof ActivityLogFileEntitySchema>

export const ActivityLogFileRepoEntitySchema = z
  .object({
    type: z.literal('file_repo').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the file branch.' }),
    name: z.string().meta({ description: 'Name of the file.' }),
    main_file_key: z.string().meta({ description: 'Key of the main file.' }),
  })
  .meta({
    description: 'A file branch that diverges from and can be merged back into the main file',
  })

export type ActivityLogFileRepoEntity = z.infer<typeof ActivityLogFileRepoEntitySchema>

export const ActivityLogProjectEntitySchema = z
  .object({
    type: z.literal('project').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the project.' }),
    name: z.string().meta({ description: 'Name of the project.' }),
  })
  .meta({ description: 'A project that a collection of Figma files are grouped under' })

export type ActivityLogProjectEntity = z.infer<typeof ActivityLogProjectEntitySchema>

export const ActivityLogTeamEntitySchema = z
  .object({
    type: z.literal('team').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the team.' }),
    name: z.string().meta({ description: 'Name of the team.' }),
  })
  .meta({ description: 'A Figma team that contains multiple users and projects' })

export type ActivityLogTeamEntity = z.infer<typeof ActivityLogTeamEntitySchema>

export const ActivityLogWorkspaceEntitySchema = z
  .object({
    type: z.literal('workspace').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the workspace.' }),
    name: z.string().meta({ description: 'Name of the workspace.' }),
  })
  .meta({
    description:
      'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
  })

export type ActivityLogWorkspaceEntity = z.infer<typeof ActivityLogWorkspaceEntitySchema>

export const ActivityLogOrgEntitySchema = z
  .object({
    type: z.literal('org').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the organization.' }),
    name: z.string().meta({ description: 'Name of the organization.' }),
  })
  .meta({ description: 'A Figma organization' })

export type ActivityLogOrgEntity = z.infer<typeof ActivityLogOrgEntitySchema>

export const ActivityLogPluginEntitySchema = z
  .object({
    type: z.literal('plugin').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the plugin.' }),
    name: z.string().meta({ description: 'Name of the plugin.' }),
    editor_type: z
      .enum(['figma', 'figjam'])
      .meta({
        description: 'Indicates if the object is a plugin is available on Figma Design or FigJam.',
      }),
  })
  .meta({ description: 'A Figma plugin' })

export type ActivityLogPluginEntity = z.infer<typeof ActivityLogPluginEntitySchema>

export const ActivityLogWidgetEntitySchema = z
  .object({
    type: z.literal('widget').meta({ description: 'The type of entity.' }),
    id: z.string().meta({ description: 'Unique identifier of the widget.' }),
    name: z.string().meta({ description: 'Name of the widget.' }),
    editor_type: z
      .enum(['figma', 'figjam'])
      .meta({
        description: 'Indicates if the object is a widget available on Figma Design or FigJam.',
      }),
  })
  .meta({ description: 'A Figma widget' })

export type ActivityLogWidgetEntity = z.infer<typeof ActivityLogWidgetEntitySchema>

export const ActivityLogSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the event.' }),
    timestamp: z
      .number()
      .meta({ description: 'The timestamp of the event in seconds since the Unix epoch.' }),
    actor: z
      .object({
        type: z.literal('user').meta({ description: 'The type of the user.' }).exactOptional(),
        id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
          }),
        email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'The user who performed the action.' }),
    action: z
      .object({
        type: z.string().meta({ description: 'The type of the action.' }),
        details: z
          .looseObject({})
          .nullable()
          .meta({
            description:
              'Metadata of the action. Each action type supports its own metadata attributes.',
          }),
      })
      .meta({ description: 'The task or activity the actor performed.' }),
    entity: z
      .xor([
        z.intersection(ActivityLogUserEntitySchema, z.object({ type: z.literal('user') })),
        z.intersection(ActivityLogFileEntitySchema, z.object({ type: z.literal('file') })),
        z.intersection(ActivityLogFileRepoEntitySchema, z.object({ type: z.literal('file_repo') })),
        z.intersection(ActivityLogProjectEntitySchema, z.object({ type: z.literal('project') })),
        z.intersection(ActivityLogTeamEntitySchema, z.object({ type: z.literal('team') })),
        z.intersection(
          ActivityLogWorkspaceEntitySchema,
          z.object({ type: z.literal('workspace') }),
        ),
        z.intersection(ActivityLogOrgEntitySchema, z.object({ type: z.literal('org') })),
        z.intersection(ActivityLogPluginEntitySchema, z.object({ type: z.literal('plugin') })),
        z.intersection(ActivityLogWidgetEntitySchema, z.object({ type: z.literal('widget') })),
      ])
      .meta({
        description:
          'The resource the actor took the action on. It can be a user, file, project or other resource types.',
      }),
    context: z
      .object({
        client_name: z
          .string()
          .nullable()
          .meta({
            description: 'The third-party application that triggered the event, if applicable.',
          }),
        ip_address: z
          .string()
          .meta({ description: 'The IP address from of the client that sent the event request.' }),
        is_figma_support_team_action: z
          .boolean()
          .meta({
            description:
              "If Figma's Support team triggered the event. This is either true or false.",
          }),
        org_id: z
          .string()
          .meta({ description: 'The id of the organization where the event took place.' }),
        team_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The id of the team where the event took place -- if this took place in a specific team.',
          }),
      })
      .meta({ description: 'Contextual information about the event.' }),
  })
  .meta({ description: 'An event returned by the Activity Logs API.' })

export type ActivityLog = z.infer<typeof ActivityLogSchema>

export const DeveloperLogActionSchema = z
  .object({
    event_name: z
      .string()
      .meta({
        description: 'The route path (for REST API requests) or tool name (for MCP server calls).',
      }),
    event_source: z
      .enum(['rest_api', 'mcp_server'])
      .meta({ description: 'The source of the event.' }),
  })
  .meta({ description: 'The API endpoint or tool that was called.' })

export type DeveloperLogAction = z.infer<typeof DeveloperLogActionSchema>

export const DeveloperLogActorSchema = z
  .object({
    user_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
      })
      .exactOptional(),
    user_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
      })
      .exactOptional(),
    user_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
      })
      .exactOptional(),
    token_name: z
      .string()
      .meta({ description: 'The name of the token, or the OAuth app name for OAuth tokens.' }),
    token_type: z
      .enum(['developer_token', 'plan_access_token', 'oauth_token'])
      .meta({ description: 'The type of token used for authentication.' }),
  })
  .meta({ description: 'The token used and associated user for the request.' })

export type DeveloperLogActor = z.infer<typeof DeveloperLogActorSchema>

export const DeveloperLogResourceSchema = z
  .object({
    id_or_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
      })
      .exactOptional(),
    type: z
      .enum(['file', 'team', 'project'])
      .nullable()
      .meta({
        description:
          'The type of resource; null for requests without an associated resource (e.g. activity logs).',
      })
      .exactOptional(),
    org_id: z
      .string()
      .meta({
        description:
          'The ID of the organization associated with the request (e.g. that owns the resource).',
      }),
  })
  .meta({ description: 'The resource accessed by the request.' })

export type DeveloperLogResource = z.infer<typeof DeveloperLogResourceSchema>

export const DeveloperLogContextSchema = z
  .object({
    ip_address: z
      .string()
      .meta({ description: 'The IP address of the client that made the request.' }),
    city: z
      .string()
      .nullable()
      .meta({ description: 'The city of the client, if available.' })
      .exactOptional(),
    country_region: z
      .string()
      .nullable()
      .meta({ description: 'The region of the client, if available.' })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The country of the client, if available.' })
      .exactOptional(),
  })
  .meta({ description: 'Context about the request.' })

export type DeveloperLogContext = z.infer<typeof DeveloperLogContextSchema>

export const DeveloperLogSchema = z
  .object({
    uuid: z.string().meta({ description: 'The unique identifier of the log entry.' }),
    timestamp: z
      .string()
      .meta({ description: 'The ISO 8601 timestamp of when the request was made.' }),
    action: DeveloperLogActionSchema,
    actor: DeveloperLogActorSchema,
    resource: DeveloperLogResourceSchema,
    context: DeveloperLogContextSchema,
  })
  .meta({
    description:
      'A log entry from the Developer Log, representing a REST API or MCP server request.',
  })

export type DeveloperLog = z.infer<typeof DeveloperLogSchema>

export const AiUsageDailyRowSchema = z
  .object({
    plan_id: z.string().meta({ description: 'The id of the plan the usage belongs to.' }),
    user_id: z
      .string()
      .meta({ description: 'The id of the Figma user that consumed the credits.' }),
    user_email: z
      .string()
      .nullable()
      .meta({
        description:
          "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
      })
      .exactOptional(),
    day: z
      .string()
      .meta({
        description: 'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
      }),
    editor_type: z
      .enum(['design', 'figjam', 'slides', 'sites', 'buzz', 'make', 'not_applicable'])
      .meta({
        description:
          'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
      }),
    seat_credits_sum: z
      .int()
      .meta({
        description:
          'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
      }),
    plan_credits_sum: z
      .int()
      .meta({
        description:
          'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
      }),
    workspace_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
      })
      .exactOptional(),
    workspace_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
      })
      .exactOptional(),
    team_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
      })
      .exactOptional(),
    license_group_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
      })
      .exactOptional(),
    license_group_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
      })
      .exactOptional(),
    metering_period_start: z
      .string()
      .meta({
        description:
          'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
      }),
    metering_period_end: z
      .string()
      .meta({
        description:
          'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
      }),
  })
  .meta({ description: 'A single per-user, per-day AI credit usage aggregate for the plan.' })

export type AiUsageDailyRow = z.infer<typeof AiUsageDailyRowSchema>

export const PaymentStatusSchema = z
  .object({
    type: z
      .enum(['UNPAID', 'PAID', 'TRIAL'])
      .meta({
        description:
          'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
      })
      .exactOptional(),
  })
  .meta({ description: "An object describing the user's payment status." })

export type PaymentStatus = z.infer<typeof PaymentStatusSchema>

export const PaymentInformationSchema = z
  .object({
    user_id: z
      .string()
      .meta({
        description:
          'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
      }),
    resource_id: z
      .string()
      .meta({
        description:
          'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
      }),
    resource_type: z
      .enum(['PLUGIN', 'WIDGET', 'COMMUNITY_FILE'])
      .meta({ description: 'The type of the resource.' }),
    payment_status: PaymentStatusSchema,
    date_of_purchase: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An object describing a user's payment information for a plugin, widget, or Community file.",
  })

export type PaymentInformation = z.infer<typeof PaymentInformationSchema>

export const VariableScopeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
  })

export type VariableScope = z.infer<typeof VariableScopeSchema>

export const VariableCodeSyntaxSchema = z
  .object({
    WEB: z.string().exactOptional(),
    ANDROID: z.string().exactOptional(),
    iOS: z.string().exactOptional(),
  })
  .meta({
    description:
      'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
  })

export type VariableCodeSyntax = z.infer<typeof VariableCodeSyntaxSchema>

export const VariableComposedColorSchema = z
  .xor([
    z.object({ color: z.xor([RGBSchema, RGBASchema]), opacity: VariableAliasSchema }),
    z.object({ color: VariableAliasSchema, opacity: z.xor([z.number(), VariableAliasSchema]) }),
  ])
  .meta({ description: 'A color with an independently authored opacity.' })

export type VariableComposedColor = z.infer<typeof VariableComposedColorSchema>

export const VariableValueSchema = z
  .xor([
    z.boolean(),
    z.number(),
    z.string(),
    RGBSchema,
    RGBASchema,
    VariableAliasSchema,
    VariableComposedColorSchema,
    z.null(),
  ])
  .meta({
    description:
      "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  })

export type VariableValue = z.infer<typeof VariableValueSchema>

export const LocalVariableCollectionSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of this variable collection.' }),
    name: z.string().meta({ description: 'The name of this variable collection.' }),
    key: z.string().meta({ description: 'The key of this variable collection.' }),
    modes: z
      .array(
        z.object({
          modeId: z.string().meta({ description: 'The unique identifier of this mode.' }),
          parentModeId: z
            .string()
            .meta({
              description:
                "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of this mode.' }),
        }),
      )
      .meta({ description: 'The modes of this variable collection.' }),
    defaultModeId: z.string().meta({ description: 'The id of the default mode.' }),
    remote: z.boolean().meta({ description: 'Whether this variable collection is remote.' }),
    isExtension: z
      .boolean()
      .meta({
        description:
          'Whether this variable collection is an extension of another variable collection.',
      })
      .exactOptional(),
    parentVariableCollectionId: z
      .string()
      .meta({
        description:
          'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
      })
      .exactOptional(),
    rootVariableCollectionId: z
      .string()
      .meta({
        description:
          "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
      })
      .exactOptional(),
    variableOverrides: z
      .record(z.string(), z.record(z.string(), VariableValueSchema))
      .meta({
        description:
          'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
      })
      .exactOptional(),
    hiddenFromPublishing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
      }),
    variableIds: z
      .array(z.string())
      .meta({
        description:
          'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
      }),
  })
  .meta({ description: 'A grouping of related Variable objects each with the same modes.' })

export type LocalVariableCollection = z.infer<typeof LocalVariableCollectionSchema>

export const LocalVariableSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of this variable.' }),
    name: z.string().meta({ description: 'The name of this variable.' }),
    key: z.string().meta({ description: 'The key of this variable.' }),
    variableCollectionId: z
      .string()
      .meta({ description: 'The id of the variable collection that contains this variable.' }),
    resolvedType: VariableResolvedDataTypeSchema.meta({
      description: 'The resolved type of the variable.',
    }),
    valuesByMode: z
      .record(
        z.string(),
        z.xor([
          z.boolean(),
          z.number(),
          z.string(),
          RGBASchema,
          VariableAliasSchema,
          VariableComposedColorSchema,
        ]),
      )
      .meta({ description: 'The values for each mode of this variable.' }),
    remote: z.boolean().meta({ description: 'Whether this variable is remote.' }),
    description: z.string().meta({ description: 'The description of this variable.' }),
    hiddenFromPublishing: z
      .boolean()
      .meta({
        description:
          'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
      }),
    scopes: z
      .array(VariableScopeSchema)
      .meta({
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
      }),
    codeSyntax: VariableCodeSyntaxSchema,
    deletedButReferenced: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  })

export type LocalVariable = z.infer<typeof LocalVariableSchema>

export const PublishedVariableCollectionSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of this variable collection.' }),
    subscribed_id: z
      .string()
      .meta({
        description:
          'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
      }),
    name: z.string().meta({ description: 'The name of this variable collection.' }),
    key: z.string().meta({ description: 'The key of this variable collection.' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
      }),
  })
  .meta({ description: 'A grouping of related Variable objects each with the same modes.' })

export type PublishedVariableCollection = z.infer<typeof PublishedVariableCollectionSchema>

export const PublishedVariableSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of this variable.' }),
    subscribed_id: z
      .string()
      .meta({
        description:
          'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
      }),
    name: z.string().meta({ description: 'The name of this variable.' }),
    key: z.string().meta({ description: 'The key of this variable.' }),
    variableCollectionId: z
      .string()
      .meta({ description: 'The id of the variable collection that contains this variable.' }),
    resolvedDataType: VariableResolvedDataTypeSchema.meta({
      description: 'The resolved type of the variable.',
    }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the variable was last updated.' }),
  })
  .meta({
    description:
      'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
  })

export type PublishedVariable = z.infer<typeof PublishedVariableSchema>

export const VariableCollectionCreateSchema = z
  .object({
    action: z
      .literal('CREATE')
      .meta({ description: 'The action to perform for the variable collection.' }),
    id: z
      .string()
      .meta({ description: 'A temporary id for this variable collection.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of this variable collection.' }),
    initialModeId: z
      .string()
      .meta({
        description:
          'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
      })
      .exactOptional(),
    hiddenFromPublishing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
      })
      .exactOptional(),
    parentVariableCollectionId: z
      .string()
      .meta({
        description:
          'The id of the parent variable collection that this variable collection is extending from.',
      })
      .exactOptional(),
    initialModeIdToParentModeIdMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An object that contains details about creating a `VariableCollection`.' })

export type VariableCollectionCreate = z.infer<typeof VariableCollectionCreateSchema>

export const VariableCollectionUpdateSchema = z
  .object({
    action: z
      .literal('UPDATE')
      .meta({ description: 'The action to perform for the variable collection.' }),
    id: z.string().meta({ description: 'The id of the variable collection to update.' }),
    name: z.string().meta({ description: 'The name of this variable collection.' }).exactOptional(),
    hiddenFromPublishing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this variable collection is hidden when publishing the current file as a library.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An object that contains details about updating a `VariableCollection`.' })

export type VariableCollectionUpdate = z.infer<typeof VariableCollectionUpdateSchema>

export const VariableCollectionDeleteSchema = z
  .object({
    action: z
      .literal('DELETE')
      .meta({ description: 'The action to perform for the variable collection.' }),
    id: z.string().meta({ description: 'The id of the variable collection to delete.' }),
  })
  .meta({ description: 'An object that contains details about deleting a `VariableCollection`.' })

export type VariableCollectionDelete = z.infer<typeof VariableCollectionDeleteSchema>

export const VariableCollectionChangeSchema = z.xor([
  z.intersection(VariableCollectionCreateSchema, z.object({ action: z.literal('CREATE') })),
  z.intersection(VariableCollectionUpdateSchema, z.object({ action: z.literal('UPDATE') })),
  z.intersection(VariableCollectionDeleteSchema, z.object({ action: z.literal('DELETE') })),
])

export type VariableCollectionChange = z.infer<typeof VariableCollectionChangeSchema>

export const VariableModeCreateSchema = z
  .object({
    action: z
      .literal('CREATE')
      .meta({ description: 'The action to perform for the variable mode.' }),
    id: z.string().meta({ description: 'A temporary id for this variable mode.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of this variable mode.' }),
    variableCollectionId: z
      .string()
      .meta({
        description:
          'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
      }),
  })
  .meta({ description: 'An object that contains details about creating a `VariableMode`.' })

export type VariableModeCreate = z.infer<typeof VariableModeCreateSchema>

export const VariableModeUpdateSchema = z
  .object({
    action: z
      .literal('UPDATE')
      .meta({ description: 'The action to perform for the variable mode.' }),
    id: z.string().meta({ description: 'The id of the variable mode to update.' }),
    name: z.string().meta({ description: 'The name of this variable mode.' }).exactOptional(),
    variableCollectionId: z
      .string()
      .meta({
        description:
          'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
      }),
  })
  .meta({ description: 'An object that contains details about updating a `VariableMode`.' })

export type VariableModeUpdate = z.infer<typeof VariableModeUpdateSchema>

export const VariableModeDeleteSchema = z
  .object({
    action: z
      .literal('DELETE')
      .meta({ description: 'The action to perform for the variable mode.' }),
    id: z
      .string()
      .meta({
        description:
          'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
      }),
  })
  .meta({ description: 'An object that contains details about deleting a `VariableMode`.' })

export type VariableModeDelete = z.infer<typeof VariableModeDeleteSchema>

export const VariableModeChangeSchema = z.xor([
  z.intersection(VariableModeCreateSchema, z.object({ action: z.literal('CREATE') })),
  z.intersection(VariableModeUpdateSchema, z.object({ action: z.literal('UPDATE') })),
  z.intersection(VariableModeDeleteSchema, z.object({ action: z.literal('DELETE') })),
])

export type VariableModeChange = z.infer<typeof VariableModeChangeSchema>

export const VariableCreateSchema = z
  .object({
    action: z.literal('CREATE').meta({ description: 'The action to perform for the variable.' }),
    id: z.string().meta({ description: 'A temporary id for this variable.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of this variable.' }),
    variableCollectionId: z
      .string()
      .meta({
        description:
          'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
      }),
    resolvedType: VariableResolvedDataTypeSchema.meta({
      description: 'The resolved type of the variable.',
    }),
    description: z
      .string()
      .meta({ description: 'The description of this variable.' })
      .exactOptional(),
    hiddenFromPublishing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
      })
      .exactOptional(),
    scopes: z
      .array(VariableScopeSchema)
      .meta({
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      })
      .exactOptional(),
    codeSyntax: VariableCodeSyntaxSchema.exactOptional(),
  })
  .meta({ description: 'An object that contains details about creating a `Variable`.' })

export type VariableCreate = z.infer<typeof VariableCreateSchema>

export const VariableUpdateSchema = z
  .object({
    action: z.literal('UPDATE').meta({ description: 'The action to perform for the variable.' }),
    id: z.string().meta({ description: 'The id of the variable to update.' }),
    name: z.string().meta({ description: 'The name of this variable.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of this variable.' })
      .exactOptional(),
    hiddenFromPublishing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this variable is hidden when publishing the current file as a library.',
      })
      .exactOptional(),
    scopes: z
      .array(VariableScopeSchema)
      .meta({
        description:
          'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
      })
      .exactOptional(),
    codeSyntax: VariableCodeSyntaxSchema.exactOptional(),
  })
  .meta({ description: 'An object that contains details about updating a `Variable`.' })

export type VariableUpdate = z.infer<typeof VariableUpdateSchema>

export const VariableDeleteSchema = z
  .object({
    action: z.literal('DELETE').meta({ description: 'The action to perform for the variable.' }),
    id: z.string().meta({ description: 'The id of the variable to delete.' }),
  })
  .meta({ description: 'An object that contains details about deleting a `Variable`.' })

export type VariableDelete = z.infer<typeof VariableDeleteSchema>

export const VariableChangeSchema = z.xor([
  z.intersection(VariableCreateSchema, z.object({ action: z.literal('CREATE') })),
  z.intersection(VariableUpdateSchema, z.object({ action: z.literal('UPDATE') })),
  z.intersection(VariableDeleteSchema, z.object({ action: z.literal('DELETE') })),
])

export type VariableChange = z.infer<typeof VariableChangeSchema>

export const VariableModeValueSchema = z
  .object({
    variableId: z
      .string()
      .meta({ description: 'The target variable. You can use the temporary id of a variable.' }),
    modeId: z
      .string()
      .meta({
        description:
          'Must correspond to a mode in the variable collection that contains the target variable.',
      }),
    value: VariableValueSchema,
  })
  .meta({
    description:
      'An object that represents a value for a given mode of a variable. All properties are required.',
  })

export type VariableModeValue = z.infer<typeof VariableModeValueSchema>

export const LibraryAnalyticsComponentActionsByAssetSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    component_key: z.string().meta({ description: 'Unique, stable id of the component.' }),
    component_name: z.string().meta({ description: 'Name of the component.' }),
    component_set_key: z
      .string()
      .meta({
        description: 'Unique, stable id of the component set that this component belongs to.',
      })
      .exactOptional(),
    component_set_name: z
      .string()
      .meta({ description: 'Name of the component set that this component belongs to.' })
      .exactOptional(),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics component actions data broken down by asset.' })

export type LibraryAnalyticsComponentActionsByAsset = z.infer<
  typeof LibraryAnalyticsComponentActionsByAssetSchema
>

export const LibraryAnalyticsComponentActionsByTeamSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: z.string().meta({ description: 'The name of the team using the library.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the team belongs to.' })
      .exactOptional(),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics action data broken down by team.' })

export type LibraryAnalyticsComponentActionsByTeam = z.infer<
  typeof LibraryAnalyticsComponentActionsByTeamSchema
>

export const LibraryAnalyticsComponentUsagesByAssetSchema = z
  .object({
    component_key: z.string().meta({ description: 'Unique, stable id of the component.' }),
    component_name: z.string().meta({ description: 'Name of the component.' }),
    component_set_key: z
      .string()
      .meta({
        description: 'Unique, stable id of the component set that this component belongs to.',
      })
      .exactOptional(),
    component_set_name: z
      .string()
      .meta({ description: 'Name of the component set that this component belongs to.' })
      .exactOptional(),
    usages: z
      .number()
      .meta({ description: 'The number of instances of the component within the organization.' }),
    teams_using: z
      .number()
      .meta({ description: 'The number of teams using the component within the organization.' }),
    files_using: z
      .number()
      .meta({ description: 'The number of files using the component within the organization.' }),
  })
  .meta({ description: 'Library analytics component usage data broken down by component.' })

export type LibraryAnalyticsComponentUsagesByAsset = z.infer<
  typeof LibraryAnalyticsComponentUsagesByAssetSchema
>

export const LibraryAnalyticsComponentUsagesByFileSchema = z
  .object({
    file_name: z.string().meta({ description: 'The name of the file using the library.' }),
    team_name: z.string().meta({ description: 'The name of the team the file belongs to.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the file belongs to.' })
      .exactOptional(),
    usages: z
      .number()
      .meta({
        description: 'The number of component instances from the library used within the file.',
      }),
  })
  .meta({ description: 'Library analytics component usage data broken down by file.' })

export type LibraryAnalyticsComponentUsagesByFile = z.infer<
  typeof LibraryAnalyticsComponentUsagesByFileSchema
>

export const LibraryAnalyticsStyleActionsByAssetSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    style_key: z.string().meta({ description: 'Unique, stable id of the style.' }),
    style_name: z.string().meta({ description: 'The name of the style.' }),
    style_type: z.string().meta({ description: 'The type of the style.' }),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics style actions data broken down by asset.' })

export type LibraryAnalyticsStyleActionsByAsset = z.infer<
  typeof LibraryAnalyticsStyleActionsByAssetSchema
>

export const LibraryAnalyticsStyleActionsByTeamSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: z.string().meta({ description: 'The name of the team using the library.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the team belongs to.' })
      .exactOptional(),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics style action data broken down by team.' })

export type LibraryAnalyticsStyleActionsByTeam = z.infer<
  typeof LibraryAnalyticsStyleActionsByTeamSchema
>

export const LibraryAnalyticsStyleUsagesByAssetSchema = z
  .object({
    style_key: z.string().meta({ description: 'Unique, stable id of the style.' }),
    style_name: z.string().meta({ description: 'The name of the style.' }),
    style_type: z.string().meta({ description: 'The type of the style.' }),
    usages: z
      .number()
      .meta({ description: 'The number of usages of the style within the organization.' }),
    teams_using: z
      .number()
      .meta({ description: 'The number of teams using the style within the organization.' }),
    files_using: z
      .number()
      .meta({ description: 'The number of files using the style within the organization.' }),
  })
  .meta({ description: 'Library analytics style usage data broken down by component.' })

export type LibraryAnalyticsStyleUsagesByAsset = z.infer<
  typeof LibraryAnalyticsStyleUsagesByAssetSchema
>

export const LibraryAnalyticsStyleUsagesByFileSchema = z
  .object({
    file_name: z.string().meta({ description: 'The name of the file using the library.' }),
    team_name: z.string().meta({ description: 'The name of the team the file belongs to.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the file belongs to.' })
      .exactOptional(),
    usages: z
      .number()
      .meta({
        description: 'The number of times styles from this library are used within the file.',
      }),
  })
  .meta({ description: 'Library analytics style usage data broken down by file.' })

export type LibraryAnalyticsStyleUsagesByFile = z.infer<
  typeof LibraryAnalyticsStyleUsagesByFileSchema
>

export const LibraryAnalyticsVariableActionsByAssetSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    variable_key: z.string().meta({ description: 'Unique, stable id of the variable.' }),
    variable_name: z.string().meta({ description: 'The name of the variable.' }),
    variable_type: z.string().meta({ description: 'The type of the variable.' }),
    collection_key: z
      .string()
      .meta({ description: 'Unique, stable id of the collection the variable belongs to.' }),
    collection_name: z
      .string()
      .meta({ description: 'The name of the collection the variable belongs to.' }),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics variable actions data broken down by asset.' })

export type LibraryAnalyticsVariableActionsByAsset = z.infer<
  typeof LibraryAnalyticsVariableActionsByAssetSchema
>

export const LibraryAnalyticsVariableActionsByTeamSchema = z
  .object({
    week: z.string().meta({ description: 'The date in ISO 8601 format. e.g. 2023-12-13' }),
    team_name: z.string().meta({ description: 'The name of the team using the library.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the team belongs to.' })
      .exactOptional(),
    detachments: z.number().meta({ description: 'The number of detach events for this period.' }),
    insertions: z.number().meta({ description: 'The number of insertion events for this period.' }),
  })
  .meta({ description: 'Library analytics variable action data broken down by team.' })

export type LibraryAnalyticsVariableActionsByTeam = z.infer<
  typeof LibraryAnalyticsVariableActionsByTeamSchema
>

export const LibraryAnalyticsVariableUsagesByAssetSchema = z
  .object({
    variable_key: z.string().meta({ description: 'Unique, stable id of the variable.' }),
    variable_name: z.string().meta({ description: 'The name of the variable.' }),
    variable_type: z.string().meta({ description: 'The type of the variable.' }),
    collection_key: z
      .string()
      .meta({ description: 'Unique, stable id of the collection the variable belongs to.' }),
    collection_name: z
      .string()
      .meta({ description: 'The name of the collection the variable belongs to.' }),
    usages: z
      .number()
      .meta({ description: 'The number of usages of the variable within the organization.' }),
    teams_using: z
      .number()
      .meta({ description: 'The number of teams using the variable within the organization.' }),
    files_using: z
      .number()
      .meta({ description: 'The number of files using the variable within the organization.' }),
  })
  .meta({ description: 'Library analytics variable usage data broken down by component.' })

export type LibraryAnalyticsVariableUsagesByAsset = z.infer<
  typeof LibraryAnalyticsVariableUsagesByAssetSchema
>

export const LibraryAnalyticsVariableUsagesByFileSchema = z
  .object({
    file_name: z.string().meta({ description: 'The name of the file using the library.' }),
    team_name: z.string().meta({ description: 'The name of the team the file belongs to.' }),
    workspace_name: z
      .string()
      .meta({ description: 'The name of the workspace that the file belongs to.' })
      .exactOptional(),
    usages: z
      .number()
      .meta({
        description: 'The number of times variables from this library are used within the file.',
      }),
  })
  .meta({ description: 'Library analytics variable usage data broken down by file.' })

export type LibraryAnalyticsVariableUsagesByFile = z.infer<
  typeof LibraryAnalyticsVariableUsagesByFileSchema
>

export const ResponsePaginationSchema = z
  .object({
    prev_page: z
      .string()
      .meta({ description: 'A URL that calls the previous page of the response.' })
      .exactOptional(),
    next_page: z
      .string()
      .meta({ description: 'A URL that calls the next page of the response.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If pagination is needed due to the length of the response, identifies the next and previous pages.',
  })

export type ResponsePagination = z.infer<typeof ResponsePaginationSchema>

export const ResponseCursorSchema = z
  .object({ before: z.number().exactOptional(), after: z.number().exactOptional() })
  .meta({ description: 'Pagination cursor' })

export type ResponseCursor = z.infer<typeof ResponseCursorSchema>

export const ErrorResponsePayloadWithErrMessageSchema = z
  .object({
    status: z.number().meta({ description: 'Status code' }),
    err: z.string().meta({ description: 'A string describing the error' }),
  })
  .meta({ description: 'A response indicating an error occurred.' })

export type ErrorResponsePayloadWithErrMessage = z.infer<
  typeof ErrorResponsePayloadWithErrMessageSchema
>

export const ErrorResponsePayloadWithErrorBooleanSchema = z
  .object({
    error: z
      .literal(true)
      .meta({ description: 'For erroneous requests, this value is always `true`.' }),
    status: z.number().meta({ description: 'Status code' }),
    message: z.string().meta({ description: 'A string describing the error' }),
  })
  .meta({ description: 'A response indicating an error occurred.' })

export type ErrorResponsePayloadWithErrorBoolean = z.infer<
  typeof ErrorResponsePayloadWithErrorBooleanSchema
>

export const RoleSchema = z
  .enum(['owner', 'editor', 'viewer'])
  .meta({ description: 'The role of the user making the API request in relation to the resource.' })

export type Role = z.infer<typeof RoleSchema>

export const CreateTeamRequestSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the team.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the team.' })
      .exactOptional(),
    sharing_audience_control: z
      .enum(['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
      .meta({
        description:
          'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
      }),
    org_discoverability: z
      .enum(['hidden', 'discoverable'])
      .nullable()
      .meta({
        description:
          'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .nullable()
      .meta({
        description: 'The workspace in which to create the team. Required for workspace audiences.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Properties for the team to create.' })

export type CreateTeamRequest = z.infer<typeof CreateTeamRequestSchema>

export const InviteTeamMembersRequestSchema = z
  .strictObject({
    emails: z
      .array(z.email())
      .min(1)
      .max(99)
      .meta({ description: 'The email addresses to invite.' }),
    role: z
      .enum(['viewer', 'editor', 'admin'])
      .meta({
        description: 'The role to grant each invited member. Existing roles are never downgraded.',
      }),
  })
  .meta({ description: 'Members to invite to a team and the role to assign them.' })

export type InviteTeamMembersRequest = z.infer<typeof InviteTeamMembersRequestSchema>

export const TeamSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the team.' }),
    name: z.string().meta({ description: 'The name of the team.' }),
    description: z.string().nullable().meta({ description: 'A description of the team.' }),
    sharing_audience_control: z
      .enum(['org_view', 'org_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
      .meta({ description: 'The audience that can discover and join the team.' }),
    org_discoverability: z
      .enum(['hidden', 'discoverable'])
      .nullable()
      .meta({ description: 'Whether organization members can discover an invite-only team.' }),
    workspace_id: z.string().nullable().meta({ description: 'The workspace containing the team.' }),
    owner_user_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the user who owns the team.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the team was created.' }),
  })
  .meta({ description: 'A Figma team.' })

export type Team = z.infer<typeof TeamSchema>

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
      schema: z.object({
        name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
        role: RoleSchema.meta({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: z
          .enum(['figma', 'figjam'])
          .meta({ description: 'The type of editor associated with this file.' }),
        thumbnailUrl: z
          .string()
          .meta({ description: 'A URL to a thumbnail image of the file.' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
        document: DocumentNodeSchema,
        components: z
          .record(z.string(), ComponentSchema)
          .meta({ description: 'A mapping from component IDs to component metadata.' }),
        componentSets: z
          .record(z.string(), ComponentSetSchema)
          .meta({ description: 'A mapping from component set IDs to component set metadata.' }),
        schemaVersion: z
          .number()
          .default(0)
          .meta({ description: 'The version of the file schema that this file uses.' }),
        styles: z
          .record(z.string(), StyleSchema)
          .meta({ description: 'A mapping from style IDs to style metadata.' }),
        linkAccess: z
          .string()
          .meta({ description: 'The share permission level of the file link.' })
          .exactOptional(),
        mainFileKey: z
          .string()
          .meta({
            description:
              'The key of the main file for this file. If present, this file is a component or component set.',
          })
          .exactOptional(),
        branches: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The key of the branch.' }),
              name: z.string().meta({ description: 'The name of the branch.' }),
              thumbnail_url: z
                .string()
                .meta({ description: 'A URL to a thumbnail image of the branch.' }),
              last_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The UTC ISO 8601 time at which the branch was last modified.',
                }),
            }),
          )
          .meta({ description: 'A list of branches for this file.' })
          .exactOptional(),
      }),
    },
  },
}
export const GetFileNodesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
        role: RoleSchema.meta({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: z
          .enum(['figma', 'figjam'])
          .meta({ description: 'The type of editor associated with this file.' }),
        thumbnailUrl: z.string().meta({ description: 'A URL to a thumbnail image of the file.' }),
        version: z
          .string()
          .meta({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
        nodes: z
          .record(
            z.string(),
            z.object({
              document: NodeSchema,
              components: z
                .record(z.string(), ComponentSchema)
                .meta({ description: 'A mapping from component IDs to component metadata.' }),
              componentSets: z
                .record(z.string(), ComponentSetSchema)
                .meta({
                  description: 'A mapping from component set IDs to component set metadata.',
                }),
              schemaVersion: z
                .number()
                .default(0)
                .meta({ description: 'The version of the file schema that this file uses.' }),
              styles: z
                .record(z.string(), StyleSchema)
                .meta({ description: 'A mapping from style IDs to style metadata.' }),
            }),
          )
          .meta({ description: 'A mapping from node IDs to node metadata.' }),
      }),
    },
  },
}
export const GetImagesResponseResponse = {
  description: 'Response from the GET /v1/images/{file_key} endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        err: z
          .null()
          .meta({ description: 'For successful requests, this value is always `null`.' }),
        images: z
          .record(
            z.string(),
            z.url().nullable().meta({ description: 'A URL to the requested image.' }),
          )
          .meta({ description: 'A map from node IDs to URLs of the rendered images.' }),
      }),
    },
  },
}
export const GetImageFillsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        status: z.literal(200).meta({ description: 'Status code' }),
        meta: z.object({
          images: z
            .record(z.string(), z.url().meta({ description: 'A URL to the requested image fill.' }))
            .meta({ description: 'A map of image references to URLs of the image fills.' }),
        }),
      }),
    },
  },
}
export const GetFileMetaResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        file: z
          .object({
            name: z.string().meta({ description: 'The name of the file.' }),
            folder_name: z
              .string()
              .meta({ description: 'The name of the project containing the file.' })
              .exactOptional(),
            last_touched_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The UTC ISO 8601 time at which the file content was last modified.',
              }),
            creator: UserSchema.meta({ description: 'The user who created the file.' }),
            last_touched_by: UserSchema.meta({
              description: 'The user who last modified the file contents.',
            }).exactOptional(),
            thumbnail_url: z
              .string()
              .meta({ description: 'A URL to a thumbnail image of the file.' })
              .exactOptional(),
            editorType: z
              .enum(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make'])
              .meta({ description: 'The type of editor associated with this file.' }),
            role: RoleSchema.meta({
              description: 'The role of the user making the API request in relation to the file.',
            }).exactOptional(),
            link_access: LinkAccessSchema.meta({
              description: 'Access policy for users who have the link to the file.',
            }).exactOptional(),
            url: z.string().meta({ description: 'The URL of the file.' }).exactOptional(),
            version: z
              .string()
              .meta({
                description:
                  'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The file metadata.' }),
      }),
    },
  },
}
export const PostFileDuplicateResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        file_key: z.string().meta({ description: 'The key of the newly created standalone file.' }),
        name: z.string().meta({ description: 'The name of the duplicated file.' }),
        folder_id: z
          .string()
          .meta({ description: 'The ID of the folder containing the duplicated file.' }),
        editor_type: z
          .enum(['figma', 'figjam', 'slides', 'buzz', 'make'])
          .meta({ description: 'The type of editor associated with the duplicated file.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the duplicated file was created.' }),
      }),
    },
  },
}
export const PostFileDuplicateErrorResponseResponse = {
  description: 'The request failed. The error payload depends on where the request failed.',
  content: {
    'application/json': {
      schema: z.xor([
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
      schema: z.object({
        name: z.string().meta({ description: "The team's name." }),
        projects: z.array(ProjectSchema).meta({ description: 'An array of projects.' }),
      }),
    },
  },
}
export const GetProjectMetaResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        id: z.string().meta({ description: 'The unique identifier of the project.' }),
        name: z.string().meta({ description: 'The name of the project.' }),
        thumbnail_url: z
          .string()
          .nullable()
          .meta({
            description:
              'A URL to a thumbnail image of the project. May be null if the project has no files.',
          }),
        file_count: z.int().meta({ description: 'The number of files in the project.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the project was last updated.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the project was created.' }),
      }),
    },
  },
}
export const GetProjectFilesResponseResponse = {
  description: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        name: z.string().meta({ description: "The project's name." }),
        files: z
          .array(
            z.object({
              key: z.string().meta({ description: "The file's key." }),
              name: z.string().meta({ description: "The file's name." }),
              thumbnail_url: z
                .string()
                .meta({ description: "The file's thumbnail URL." })
                .exactOptional(),
              last_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
            }),
          )
          .meta({ description: 'An array of files.' }),
      }),
    },
  },
}
export const CreateFolderResponseResponse = {
  description: 'Response containing the created Folder resource.',
  content: {
    'application/json': {
      schema: z.intersection(
        FolderSchema,
        z.object({
          sharing_audience_control: z
            .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
            .meta({ description: 'The audience that can access the folder.' }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which the folder was created.' }),
        }),
      ),
    },
  },
}
export const GetTeamFoldersResponseResponse = {
  description: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        name: z.string().meta({ description: "The team's name." }),
        folders: z
          .array(FolderSchema)
          .meta({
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
      schema: z.object({
        name: z.string().meta({ description: "The parent folder's name." }),
        folders: z
          .array(FolderSchema)
          .meta({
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
      schema: z.object({
        id: z.string().meta({ description: 'The ID of the folder.' }),
        name: z.string().meta({ description: 'The name of the folder.' }),
        thumbnail_url: z
          .string()
          .nullable()
          .meta({
            description:
              'A URL to a thumbnail image of the folder. Null if the folder has no files.',
          }),
        file_count: z.int().meta({ description: 'The number of files in the folder.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the folder was last updated.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
      }),
    },
  },
}
export const GetFolderFilesResponseResponse = {
  description: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        name: z.string().meta({ description: "The folder's name." }),
        files: z
          .array(
            z.object({
              key: z.string().meta({ description: "The file's key." }),
              name: z.string().meta({ description: "The file's name." }),
              thumbnail_url: z
                .string()
                .meta({ description: "The file's thumbnail URL." })
                .exactOptional(),
              last_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
              branches: z
                .array(
                  z.object({
                    key: z.string().meta({ description: "The branch's file key." }),
                    name: z.string().meta({ description: "The branch's name." }),
                    thumbnail_url: z
                      .string()
                      .meta({ description: "The branch's thumbnail URL." })
                      .exactOptional(),
                    last_modified: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'The UTC ISO 8601 time at which the branch was last modified.',
                      }),
                  }),
                )
                .meta({
                  description:
                    "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of the files directly in the folder.' }),
      }),
    },
  },
}
export const GetFileVersionsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        versions: z.array(VersionSchema).meta({ description: 'An array of versions.' }),
        pagination: ResponsePaginationSchema,
      }),
    },
  },
}
export const GetCommentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        comments: z.array(CommentSchema).meta({ description: 'An array of comments.' }),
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
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    },
  },
}
export const GetCommentReactionsResponseResponse = {
  description:
    'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        reactions: z.array(ReactionSchema).meta({ description: 'An array of reactions.' }),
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
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    },
  },
}
export const DeleteCommentReactionResponseResponse = {
  description:
    'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    },
  },
}
export const GetMeResponseResponse = {
  description: 'Response from the GET /v1/me endpoint.',
  content: {
    'application/json': {
      schema: z.intersection(
        UserSchema,
        z.object({
          email: z
            .string()
            .meta({
              description:
                "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
            }),
        }),
      ),
    },
  },
}
export const GetTeamComponentsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          components: z.array(PublishedComponentSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    },
  },
}
export const GetFileComponentsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ components: z.array(PublishedComponentSchema) }),
      }),
    },
  },
}
export const GetComponentResponseResponse = {
  description: 'Response from the GET /v1/components/{key} endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PublishedComponentSchema,
      }),
    },
  },
}
export const GetTeamComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          component_sets: z.array(PublishedComponentSetSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    },
  },
}
export const GetFileComponentSetsResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ component_sets: z.array(PublishedComponentSetSchema) }),
      }),
    },
  },
}
export const GetComponentSetResponseResponse = {
  description: 'Response from the GET /v1/component_sets/{key} endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PublishedComponentSetSchema,
      }),
    },
  },
}
export const GetTeamStylesResponseResponse = {
  description: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          styles: z.array(PublishedStyleSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    },
  },
}
export const GetFileStylesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ styles: z.array(PublishedStyleSchema) }),
      }),
    },
  },
}
export const GetStyleResponseResponse = {
  description: 'Response from the GET /v1/styles/{key} endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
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
      schema: z.object({
        webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
        pagination: ResponsePaginationSchema.exactOptional(),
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
      schema: z.object({
        webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
      }),
    },
  },
}
export const GetWebhookRequestsResponseResponse = {
  description: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        requests: z
          .array(WebhookV2RequestSchema)
          .meta({ description: 'An array of webhook requests.' }),
      }),
    },
  },
}
export const GetActivityLogsResponseResponse = {
  description: 'Response from the GET /v1/activity_logs endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }).exactOptional(),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' })
          .exactOptional(),
        meta: z
          .object({
            activity_logs: z
              .array(ActivityLogSchema)
              .meta({
                description:
                  'An array of activity logs sorted by timestamp in ascending order by default.',
              })
              .exactOptional(),
            cursor: z
              .string()
              .meta({ description: 'Encodes the last event (the most recent event)' })
              .exactOptional(),
            next_page: z
              .boolean()
              .meta({ description: 'Whether there is a next page of events' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}
export const PostDeveloperLogsResponseResponse = {
  description: 'Response from the POST /v1/developer_logs endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          items: z
            .array(DeveloperLogSchema)
            .meta({
              description:
                'An array of developer log entries sorted by timestamp in descending order.',
            }),
          cursor: z
            .string()
            .nullable()
            .meta({
              description:
                'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
            })
            .exactOptional(),
          has_more: z
            .boolean()
            .meta({ description: 'Whether there are more results available after this page.' }),
        }),
      }),
    },
  },
}
export const GetAiUsageDailyResponseResponse = {
  description: 'Response from the GET /v1/ai_usage/daily endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .array(AiUsageDailyRowSchema)
          .meta({
            description:
              'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          }),
        next_cursor: z
          .string()
          .meta({
            description:
              'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
          }),
        has_next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of results to fetch.' }),
      }),
    },
  },
}
export const GetPaymentsResponseResponse = {
  description: 'Response from the GET /v1/payments endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PaymentInformationSchema,
      }),
    },
  },
}
export const GetLocalVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          variables: z
            .record(z.string(), LocalVariableSchema)
            .meta({ description: 'A map of variable ids to variables' }),
          variableCollections: z
            .record(z.string(), LocalVariableCollectionSchema)
            .meta({ description: 'A map of variable collection ids to variable collections' }),
        }),
      }),
    },
  },
}
export const GetPublishedVariablesResponseResponse = {
  description: 'Response from the GET /v1/files/{file_key}/variables/published endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          variables: z
            .record(z.string(), PublishedVariableSchema)
            .meta({ description: 'A map of variable ids to variables' }),
          variableCollections: z
            .record(z.string(), PublishedVariableCollectionSchema)
            .meta({ description: 'A map of variable collection ids to variable collections' }),
        }),
      }),
    },
  },
}
export const PostVariablesResponseResponse = {
  description: 'Response from the POST /v1/files/{file_key}/variables endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          tempIdToRealId: z
            .record(z.string(), z.string())
            .meta({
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
      schema: z.object({
        dev_resources: z
          .array(DevResourceSchema)
          .meta({ description: 'An array of dev resources.' }),
      }),
    },
  },
}
export const PostDevResourcesResponseResponse = {
  description: 'Response from the POST /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        links_created: z
          .array(DevResourceSchema)
          .meta({ description: 'An array of links created.' }),
        errors: z
          .array(
            z.object({
              file_key: z
                .string()
                .nullable()
                .meta({ description: 'The file key.' })
                .exactOptional(),
              node_id: z.string().nullable().meta({ description: 'The node id.' }).exactOptional(),
              error: z.string().meta({ description: 'The error message.' }),
            }),
          )
          .meta({ description: 'An array of errors.' })
          .exactOptional(),
      }),
    },
  },
}
export const PutDevResourcesResponseResponse = {
  description: 'Response from the PUT /v1/dev_resources endpoint.',
  content: {
    'application/json': {
      schema: z
        .looseObject({
          links_updated: z
            .array(DevResourceSchema)
            .meta({ description: 'An array of links updated.' })
            .exactOptional(),
          errors: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The id of the dev resource.' }).exactOptional(),
                error: z.string().meta({ description: 'The error message.' }),
              }),
            )
            .meta({ description: 'An array of errors.' })
            .exactOptional(),
        })
        .refine((val) => ['links_created'].every((key) => Object.hasOwn(val, key))),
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
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsComponentActionsByAssetSchema),
            z.array(LibraryAnalyticsComponentActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetLibraryAnalyticsComponentUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsComponentUsagesByAssetSchema),
            z.array(LibraryAnalyticsComponentUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsStyleActionsByAssetSchema),
            z.array(LibraryAnalyticsStyleActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetLibraryAnalyticsStyleUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsStyleUsagesByAssetSchema),
            z.array(LibraryAnalyticsStyleUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableActionsResponseResponse = {
  description: 'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsVariableActionsByAssetSchema),
            z.array(LibraryAnalyticsVariableActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetLibraryAnalyticsVariableUsagesResponseResponse = {
  description: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  content: {
    'application/json': {
      schema: z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsVariableUsagesByAssetSchema),
            z.array(LibraryAnalyticsVariableUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const GetOEmbedResponseResponse = {
  description: 'Response from the GET /v1/oembed endpoint.',
  content: {
    'application/json': {
      schema: z.object({
        version: z
          .string()
          .meta({ description: 'The oEmbed specification version. Always "1.0".' }),
        type: z.string().meta({ description: 'The oEmbed response type. Always "rich".' }),
        title: z
          .string()
          .meta({ description: 'The title of the Figma file or published Make site.' }),
        key: z
          .string()
          .meta({ description: 'The key of the Figma file. Not present for published Makes' })
          .exactOptional(),
        url: z.string().meta({ description: 'The canonical URL of the resource.' }),
        provider_name: z
          .string()
          .meta({ description: 'The name of the content provider. Always "Figma" or "Make".' }),
        provider_url: z
          .string()
          .meta({
            description:
              'The URL of the content provider\'s website. Always "https://www.figma.com".',
          }),
        cache_age: z
          .int()
          .meta({
            description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
          }),
        width: z.int().meta({ description: 'Width of the embed in pixels.' }),
        height: z.int().meta({ description: 'Height of the embed in pixels.' }),
        html: z
          .string()
          .meta({
            description:
              'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
          }),
        is_published_site: z
          .boolean()
          .meta({ description: 'Only present and "true" when the resource is a published Make.' })
          .exactOptional(),
        folder_name: z
          .string()
          .meta({
            description:
              'The name of the folder containing the file, if the file resides in a folder.',
          })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({ description: 'URL of a thumbnail image for the file.' })
          .exactOptional(),
        thumbnail_width: z
          .int()
          .meta({ description: 'Width of the thumbnail image in pixels.' })
          .exactOptional(),
        thumbnail_height: z
          .int()
          .meta({ description: 'Height of the thumbnail image in pixels.' })
          .exactOptional(),
      }),
    },
  },
}
export const BadRequestErrorResponseWithErrMessageResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(400).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const BadRequestErrorResponseWithErrorBooleanResponse = {
  description:
    'Bad request. Parameters are invalid or malformed. Please check the input formats. This error can also happen if the requested resources are too large to complete the request, which results in a timeout. Please reduce the number and size of objects requested.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(400).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrorBooleanResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(401).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const UnauthorizedErrorResponseWithErrMessageResponse = {
  description: 'Token is missing or incorrect.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(401).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrMessageResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(403).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const ForbiddenErrorResponseWithErrorBooleanResponse = {
  description:
    'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource, or may need an account of some sort.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(403).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrMessageResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(404).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const NotFoundErrorResponseWithErrorBooleanResponse = {
  description: 'The requested file or resource was not found.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(404).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrMessageResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(429).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const TooManyRequestsErrorResponseWithErrorBooleanResponse = {
  description:
    'In some cases API requests may be throttled or rate limited. Please wait a while before attempting the request again (typically a minute).',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(429).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const NotImplementedErrorResponseWithErrMessageResponse = {
  description: 'The server does not support the functionality required to fulfill the request.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(501).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrMessageResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrMessageSchema,
        z.object({ status: z.literal(500).meta({ description: 'Status code' }) }),
      ),
    },
  },
}
export const InternalServerErrorResponseWithErrorBooleanResponse = {
  description: 'An internal server error occurred.',
  content: {
    'application/json': {
      schema: z.intersection(
        ErrorResponsePayloadWithErrorBooleanSchema,
        z.object({ status: z.literal(500).meta({ description: 'Status code' }) }),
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
      schema: z.object({
        invites: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'The normalized email address that was invited.' }),
              role: z
                .enum(['viewer', 'editor', 'admin'])
                .meta({
                  description:
                    'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
                }),
            }),
          )
          .meta({
            description:
              'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          }),
        errors: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'The normalized email address that could not be invited.' }),
              error: z
                .string()
                .meta({ description: 'A human-readable explanation of the failure.' }),
            }),
          )
          .meta({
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
      schema: z.xor([
        ErrorResponsePayloadWithErrMessageSchema,
        ErrorResponsePayloadWithErrorBooleanSchema,
      ]),
    },
  },
}

export const getV1FilesFileKeyHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    version: z.string().exactOptional(),
    ids: z.string().exactOptional(),
    depth: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    geometry: z.string().exactOptional(),
    plugin_data: z.string().exactOptional(),
    branch_data: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
    role: RoleSchema.meta({
      description: 'The role of the user making the API request in relation to the file.',
    }),
    lastModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
    editorType: z
      .enum(['figma', 'figjam'])
      .meta({ description: 'The type of editor associated with this file.' }),
    thumbnailUrl: z
      .string()
      .meta({ description: 'A URL to a thumbnail image of the file.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      }),
    document: DocumentNodeSchema,
    components: z
      .record(z.string(), ComponentSchema)
      .meta({ description: 'A mapping from component IDs to component metadata.' }),
    componentSets: z
      .record(z.string(), ComponentSetSchema)
      .meta({ description: 'A mapping from component set IDs to component set metadata.' }),
    schemaVersion: z
      .number()
      .default(0)
      .meta({ description: 'The version of the file schema that this file uses.' }),
    styles: z
      .record(z.string(), StyleSchema)
      .meta({ description: 'A mapping from style IDs to style metadata.' }),
    linkAccess: z
      .string()
      .meta({ description: 'The share permission level of the file link.' })
      .exactOptional(),
    mainFileKey: z
      .string()
      .meta({
        description:
          'The key of the main file for this file. If present, this file is a component or component set.',
      })
      .exactOptional(),
    branches: z
      .array(
        z.object({
          key: z.string().meta({ description: 'The key of the branch.' }),
          name: z.string().meta({ description: 'The name of the branch.' }),
          thumbnail_url: z
            .string()
            .meta({ description: 'A URL to a thumbnail image of the branch.' }),
          last_modified: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC ISO 8601 time at which the branch was last modified.' }),
        }),
      )
      .meta({ description: 'A list of branches for this file.' })
      .exactOptional(),
  }),
})

export const getV1FilesFileKeyNodesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    ids: z.string(),
    version: z.string().exactOptional(),
    depth: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    geometry: z.string().exactOptional(),
    plugin_data: z.string().exactOptional(),
  }),
  response: z.object({
    name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
    role: RoleSchema.meta({
      description: 'The role of the user making the API request in relation to the file.',
    }),
    lastModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
    editorType: z
      .enum(['figma', 'figjam'])
      .meta({ description: 'The type of editor associated with this file.' }),
    thumbnailUrl: z.string().meta({ description: 'A URL to a thumbnail image of the file.' }),
    version: z
      .string()
      .meta({
        description:
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
      }),
    nodes: z
      .record(
        z.string(),
        z.object({
          document: NodeSchema,
          components: z
            .record(z.string(), ComponentSchema)
            .meta({ description: 'A mapping from component IDs to component metadata.' }),
          componentSets: z
            .record(z.string(), ComponentSetSchema)
            .meta({ description: 'A mapping from component set IDs to component set metadata.' }),
          schemaVersion: z
            .number()
            .default(0)
            .meta({ description: 'The version of the file schema that this file uses.' }),
          styles: z
            .record(z.string(), StyleSchema)
            .meta({ description: 'A mapping from style IDs to style metadata.' }),
        }),
      )
      .meta({ description: 'A mapping from node IDs to node metadata.' }),
  }),
})

export const getV1ImagesFileKeyHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    ids: z.string(),
    version: z.string().exactOptional(),
    scale: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0.01).max(4),
      )
      .exactOptional(),
    format: z.enum(['jpg', 'png', 'svg', 'pdf']).default('png').exactOptional(),
    svg_outline_text: z.stringbool().default(true).exactOptional(),
    svg_include_id: z.stringbool().default(false).exactOptional(),
    svg_include_node_id: z.stringbool().default(false).exactOptional(),
    svg_simplify_stroke: z.stringbool().default(true).exactOptional(),
    contents_only: z.stringbool().default(true).exactOptional(),
    use_absolute_bounds: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    err: z.null().meta({ description: 'For successful requests, this value is always `null`.' }),
    images: z
      .record(z.string(), z.url().nullable().meta({ description: 'A URL to the requested image.' }))
      .meta({ description: 'A map from node IDs to URLs of the rendered images.' }),
  }),
})

export const getV1FilesFileKeyImagesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    status: z.literal(200).meta({ description: 'Status code' }),
    meta: z.object({
      images: z
        .record(z.string(), z.url().meta({ description: 'A URL to the requested image fill.' }))
        .meta({ description: 'A map of image references to URLs of the image fills.' }),
    }),
  }),
})

export const getV1FilesFileKeyMetaHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    file: z
      .object({
        name: z.string().meta({ description: 'The name of the file.' }),
        folder_name: z
          .string()
          .meta({ description: 'The name of the project containing the file.' })
          .exactOptional(),
        last_touched_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC ISO 8601 time at which the file content was last modified.',
          }),
        creator: UserSchema.meta({ description: 'The user who created the file.' }),
        last_touched_by: UserSchema.meta({
          description: 'The user who last modified the file contents.',
        }).exactOptional(),
        thumbnail_url: z
          .string()
          .meta({ description: 'A URL to a thumbnail image of the file.' })
          .exactOptional(),
        editorType: z
          .enum(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make'])
          .meta({ description: 'The type of editor associated with this file.' }),
        role: RoleSchema.meta({
          description: 'The role of the user making the API request in relation to the file.',
        }).exactOptional(),
        link_access: LinkAccessSchema.meta({
          description: 'Access policy for users who have the link to the file.',
        }).exactOptional(),
        url: z.string().meta({ description: 'The URL of the file.' }).exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The file metadata.' }),
  }),
})

export const postV1FilesFileKeyDuplicateHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  json: z.object({
    folder_id: z
      .string()
      .meta({ description: 'The ID of the folder to create the duplicated file in.' }),
  }),
  response: z.object({
    file_key: z.string().meta({ description: 'The key of the newly created standalone file.' }),
    name: z.string().meta({ description: 'The name of the duplicated file.' }),
    folder_id: z
      .string()
      .meta({ description: 'The ID of the folder containing the duplicated file.' }),
    editor_type: z
      .enum(['figma', 'figjam', 'slides', 'buzz', 'make'])
      .meta({ description: 'The type of editor associated with the duplicated file.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the duplicated file was created.' }),
  }),
})

export const postV1TeamsHandler = defineHandler({
  json: CreateTeamRequestSchema,
  response: TeamSchema,
})

export const getV1TeamsTeamIdHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  response: TeamSchema,
})

export const postV1TeamsTeamIdInvitesHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  json: InviteTeamMembersRequestSchema,
  response: z.object({
    invites: z
      .array(
        z.object({
          email: z.email().meta({ description: 'The normalized email address that was invited.' }),
          role: z
            .enum(['viewer', 'editor', 'admin'])
            .meta({
              description:
                'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
            }),
        }),
      )
      .meta({
        description:
          'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
      }),
    errors: z
      .array(
        z.object({
          email: z
            .email()
            .meta({ description: 'The normalized email address that could not be invited.' }),
          error: z.string().meta({ description: 'A human-readable explanation of the failure.' }),
        }),
      )
      .meta({
        description:
          'The email addresses that could not be invited. The other addresses in the request are still processed.',
      }),
  }),
})

export const getV1TeamsTeamIdProjectsHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  response: z.object({
    name: z.string().meta({ description: "The team's name." }),
    projects: z.array(ProjectSchema).meta({ description: 'An array of projects.' }),
  }),
})

export const getV1ProjectsProjectIdMetaHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  response: z.object({
    id: z.string().meta({ description: 'The unique identifier of the project.' }),
    name: z.string().meta({ description: 'The name of the project.' }),
    thumbnail_url: z
      .string()
      .nullable()
      .meta({
        description:
          'A URL to a thumbnail image of the project. May be null if the project has no files.',
      }),
    file_count: z.int().meta({ description: 'The number of files in the project.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the project was last updated.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the project was created.' }),
  }),
})

export const getV1ProjectsProjectIdFilesHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  query: z.object({ branch_data: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    name: z.string().meta({ description: "The project's name." }),
    files: z
      .array(
        z.object({
          key: z.string().meta({ description: "The file's key." }),
          name: z.string().meta({ description: "The file's name." }),
          thumbnail_url: z
            .string()
            .meta({ description: "The file's thumbnail URL." })
            .exactOptional(),
          last_modified: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        }),
      )
      .meta({ description: 'An array of files.' }),
  }),
})

export const postV1TeamsTeamIdFoldersHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  json: CreateFolderRequestSchema,
  response: z.intersection(
    FolderSchema,
    z.object({
      sharing_audience_control: z
        .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
        .meta({ description: 'The audience that can access the folder.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time at which the folder was created.' }),
    }),
  ),
})

export const getV1FilesFileKeyVersionsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().max(50),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    versions: z.array(VersionSchema).meta({ description: 'An array of versions.' }),
    pagination: ResponsePaginationSchema,
  }),
})

export const getV1FilesFileKeyCommentsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({ as_md: z.stringbool().exactOptional() }),
  response: z.object({
    comments: z.array(CommentSchema).meta({ description: 'An array of comments.' }),
  }),
})

export const postV1FilesFileKeyCommentsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  json: z.object({
    message: z.string().meta({ description: 'The text contents of the comment to post.' }),
    comment_id: z
      .string()
      .meta({
        description:
          'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
      })
      .exactOptional(),
    client_meta: z
      .xor([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema])
      .meta({ description: 'The position where to place the comment.' })
      .exactOptional(),
  }),
  response: CommentSchema,
})

export const deleteV1FilesFileKeyCommentsCommentIdHandler = defineHandler({
  param: z.object({ file_key: z.string(), comment_id: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
  }),
})

export const getV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: z.object({ file_key: z.string(), comment_id: z.string() }),
  query: z.object({ cursor: z.string().exactOptional() }),
  response: z.object({
    reactions: z.array(ReactionSchema).meta({ description: 'An array of reactions.' }),
    pagination: ResponsePaginationSchema,
  }),
})

export const postV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: z.object({ file_key: z.string(), comment_id: z.string() }),
  json: z.object({ emoji: EmojiSchema }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
  }),
})

export const deleteV1FilesFileKeyCommentsCommentIdReactionsHandler = defineHandler({
  param: z.object({ file_key: z.string(), comment_id: z.string() }),
  query: z.object({ emoji: EmojiSchema }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
  }),
})

export const getV1MeHandler = defineHandler({
  response: z.intersection(
    UserSchema,
    z.object({
      email: z
        .string()
        .meta({
          description:
            "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
        }),
    }),
  ),
})

export const getV1TeamsTeamIdComponentsHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(30)
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      components: z.array(PublishedComponentSchema),
      cursor: ResponseCursorSchema.exactOptional(),
    }),
  }),
})

export const getV1FilesFileKeyComponentsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({ components: z.array(PublishedComponentSchema) }),
  }),
})

export const getV1ComponentsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: PublishedComponentSchema,
  }),
})

export const getV1TeamsTeamIdComponentSetsHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(30)
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      component_sets: z.array(PublishedComponentSetSchema),
      cursor: ResponseCursorSchema.exactOptional(),
    }),
  }),
})

export const getV1FilesFileKeyComponentSetsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({ component_sets: z.array(PublishedComponentSetSchema) }),
  }),
})

export const getV1ComponentSetsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: PublishedComponentSetSchema,
  }),
})

export const getV1TeamsTeamIdStylesHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(30)
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      styles: z.array(PublishedStyleSchema),
      cursor: ResponseCursorSchema.exactOptional(),
    }),
  }),
})

export const getV1FilesFileKeyStylesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({ styles: z.array(PublishedStyleSchema) }),
  }),
})

export const getV1StylesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The status of the request.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: PublishedStyleSchema,
  }),
})

export const getV1ActivityLogsHandler = defineHandler({
  query: z.object({
    events: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }).exactOptional(),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' })
      .exactOptional(),
    meta: z
      .object({
        activity_logs: z
          .array(ActivityLogSchema)
          .meta({
            description:
              'An array of activity logs sorted by timestamp in ascending order by default.',
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Encodes the last event (the most recent event)' })
          .exactOptional(),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of events' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postV1DeveloperLogsHandler = defineHandler({
  json: z.object({
    token_type: z
      .enum(['plan_access_token', 'developer_token', 'oauth_token'])
      .meta({ description: 'Filter by the type of token used for authentication.' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'Filter by token value(s). Multiple values can be separated by commas.',
      })
      .exactOptional(),
    token_name: z
      .string()
      .meta({
        description: 'Filter by token name prefix(es). Multiple values can be separated by commas.',
      })
      .exactOptional(),
    user_email: z
      .string()
      .meta({
        description: 'Filter by user email prefix(es). Multiple values can be separated by commas.',
      })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({
        description: 'Filter by IP address prefix(es). Multiple values can be separated by commas.',
      })
      .exactOptional(),
    event_source: z
      .enum(['rest_api', 'mcp_server'])
      .meta({ description: 'Filter by event source.' })
      .exactOptional(),
    date_range: z
      .enum(['last_24h', 'last_7d', 'last_30d'])
      .default('last_30d')
      .meta({ description: 'Filter by date range.' })
      .exactOptional(),
    limit: z
      .int()
      .min(1)
      .max(100)
      .default(25)
      .meta({ description: 'Maximum number of entries to return.' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({ description: 'A cursor returned from a previous request, used for pagination.' })
      .exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      items: z
        .array(DeveloperLogSchema)
        .meta({
          description: 'An array of developer log entries sorted by timestamp in descending order.',
        }),
      cursor: z
        .string()
        .nullable()
        .meta({
          description:
            'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
        })
        .exactOptional(),
      has_more: z
        .boolean()
        .meta({ description: 'Whether there are more results available after this page.' }),
    }),
  }),
})

export const getV1AiUsageDailyHandler = defineHandler({
  query: z.object({
    start_date: z.string(),
    end_date: z.string(),
    user_email: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(1000)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    rows: z
      .array(AiUsageDailyRowSchema)
      .meta({
        description:
          'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
      }),
    next_cursor: z
      .string()
      .meta({
        description:
          'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
      }),
    has_next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of results to fetch.' }),
  }),
})

export const getV1PaymentsHandler = defineHandler({
  query: z.object({
    plugin_payment_token: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    community_file_id: z.string().exactOptional(),
    plugin_id: z.string().exactOptional(),
    widget_id: z.string().exactOptional(),
  }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: PaymentInformationSchema,
  }),
})

export const getV1FilesFileKeyVariablesLocalHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      variables: z
        .record(z.string(), LocalVariableSchema)
        .meta({ description: 'A map of variable ids to variables' }),
      variableCollections: z
        .record(z.string(), LocalVariableCollectionSchema)
        .meta({ description: 'A map of variable collection ids to variable collections' }),
    }),
  }),
})

export const getV1FilesFileKeyVariablesPublishedHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      variables: z
        .record(z.string(), PublishedVariableSchema)
        .meta({ description: 'A map of variable ids to variables' }),
      variableCollections: z
        .record(z.string(), PublishedVariableCollectionSchema)
        .meta({ description: 'A map of variable collection ids to variable collections' }),
    }),
  }),
})

export const postV1FilesFileKeyVariablesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  json: z
    .looseObject({
      variableCollections: z
        .array(VariableCollectionChangeSchema)
        .meta({ description: 'For creating, updating, and deleting variable collections.' })
        .exactOptional(),
      variableModes: z
        .array(VariableModeChangeSchema)
        .meta({
          description: 'For creating, updating, and deleting modes within variable collections.',
        })
        .exactOptional(),
      variables: z
        .array(VariableChangeSchema)
        .meta({ description: 'For creating, updating, and deleting variables.' })
        .exactOptional(),
      variableModeValues: z
        .array(VariableModeValueSchema)
        .meta({ description: 'For setting a specific value, given a variable and a mode.' })
        .exactOptional(),
    })
    .refine((val) => Object.keys(val).length >= 1),
  response: z.object({
    status: z.literal(200).meta({ description: 'The response status code.' }),
    error: z
      .literal(false)
      .meta({ description: 'For successful requests, this value is always `false`.' }),
    meta: z.object({
      tempIdToRealId: z
        .record(z.string(), z.string())
        .meta({
          description:
            'A map of temporary ids in the request to the real ids of the newly created objects',
        }),
    }),
  }),
})

export const getV1FilesFileKeyDevResourcesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({ node_ids: z.string().exactOptional() }),
  response: z.object({
    dev_resources: z.array(DevResourceSchema).meta({ description: 'An array of dev resources.' }),
  }),
})

export const putV1DevResourcesHandler = defineHandler({
  json: z.object({
    dev_resources: z
      .array(
        z.object({
          id: z.string().meta({ description: 'Unique identifier of the dev resource' }),
          name: z.string().meta({ description: 'The name of the dev resource.' }).exactOptional(),
          url: z.string().meta({ description: 'The URL of the dev resource.' }).exactOptional(),
        }),
      )
      .meta({ description: 'An array of dev resources.' }),
  }),
  response: z
    .looseObject({
      links_updated: z
        .array(DevResourceSchema)
        .meta({ description: 'An array of links updated.' })
        .exactOptional(),
      errors: z
        .array(
          z.object({
            id: z.string().meta({ description: 'The id of the dev resource.' }).exactOptional(),
            error: z.string().meta({ description: 'The error message.' }),
          }),
        )
        .meta({ description: 'An array of errors.' })
        .exactOptional(),
    })
    .refine((val) => ['links_created'].every((key) => Object.hasOwn(val, key))),
})

export const postV1DevResourcesHandler = defineHandler({
  json: z.object({
    dev_resources: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The name of the dev resource.' }),
          url: z.string().meta({ description: 'The URL of the dev resource.' }),
          file_key: z
            .string()
            .meta({ description: 'The file key where the dev resource belongs.' }),
          node_id: z
            .string()
            .meta({ description: 'The target node to attach the dev resource to.' }),
        }),
      )
      .meta({ description: 'An array of dev resources.' }),
  }),
  response: z.object({
    links_created: z.array(DevResourceSchema).meta({ description: 'An array of links created.' }),
    errors: z
      .array(
        z.object({
          file_key: z.string().nullable().meta({ description: 'The file key.' }).exactOptional(),
          node_id: z.string().nullable().meta({ description: 'The node id.' }).exactOptional(),
          error: z.string().meta({ description: 'The error message.' }),
        }),
      )
      .meta({ description: 'An array of errors.' })
      .exactOptional(),
  }),
})

export const deleteV1FilesFileKeyDevResourcesDevResourceIdHandler = defineHandler({
  param: z.object({ file_key: z.string(), dev_resource_id: z.string() }),
})

export const getV1AnalyticsLibrariesFileKeyComponentActionsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    group_by: z.enum(['component', 'team']),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsComponentActionsByAssetSchema),
        z.array(LibraryAnalyticsComponentActionsByTeamSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1AnalyticsLibrariesFileKeyComponentUsagesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['component', 'file']) }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsComponentUsagesByAssetSchema),
        z.array(LibraryAnalyticsComponentUsagesByFileSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1AnalyticsLibrariesFileKeyStyleActionsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    group_by: z.enum(['style', 'team']),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsStyleActionsByAssetSchema),
        z.array(LibraryAnalyticsStyleActionsByTeamSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1AnalyticsLibrariesFileKeyStyleUsagesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['style', 'file']) }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsStyleUsagesByAssetSchema),
        z.array(LibraryAnalyticsStyleUsagesByFileSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1AnalyticsLibrariesFileKeyVariableActionsHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    group_by: z.enum(['variable', 'team']),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsVariableActionsByAssetSchema),
        z.array(LibraryAnalyticsVariableActionsByTeamSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1AnalyticsLibrariesFileKeyVariableUsagesHandler = defineHandler({
  param: z.object({ file_key: z.string() }),
  query: z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['variable', 'file']) }),
  response: z.object({
    rows: z
      .xor([
        z.array(LibraryAnalyticsVariableUsagesByAssetSchema),
        z.array(LibraryAnalyticsVariableUsagesByFileSchema),
      ])
      .meta({ description: 'An array of analytics data.' }),
    next_page: z
      .boolean()
      .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
      })
      .exactOptional(),
  }),
})

export const getV1OembedHandler = defineHandler({
  query: z.object({
    url: z.string(),
    maxwidth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(800)
      .exactOptional(),
    maxheight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(450)
      .exactOptional(),
  }),
  response: z.object({
    version: z.string().meta({ description: 'The oEmbed specification version. Always "1.0".' }),
    type: z.string().meta({ description: 'The oEmbed response type. Always "rich".' }),
    title: z.string().meta({ description: 'The title of the Figma file or published Make site.' }),
    key: z
      .string()
      .meta({ description: 'The key of the Figma file. Not present for published Makes' })
      .exactOptional(),
    url: z.string().meta({ description: 'The canonical URL of the resource.' }),
    provider_name: z
      .string()
      .meta({ description: 'The name of the content provider. Always "Figma" or "Make".' }),
    provider_url: z
      .string()
      .meta({
        description: 'The URL of the content provider\'s website. Always "https://www.figma.com".',
      }),
    cache_age: z
      .int()
      .meta({ description: 'Suggested cache lifetime for this response in seconds. Always 3600.' }),
    width: z.int().meta({ description: 'Width of the embed in pixels.' }),
    height: z.int().meta({ description: 'Height of the embed in pixels.' }),
    html: z
      .string()
      .meta({
        description:
          'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
      }),
    is_published_site: z
      .boolean()
      .meta({ description: 'Only present and "true" when the resource is a published Make.' })
      .exactOptional(),
    folder_name: z
      .string()
      .meta({
        description: 'The name of the folder containing the file, if the file resides in a folder.',
      })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({ description: 'URL of a thumbnail image for the file.' })
      .exactOptional(),
    thumbnail_width: z
      .int()
      .meta({ description: 'Width of the thumbnail image in pixels.' })
      .exactOptional(),
    thumbnail_height: z
      .int()
      .meta({ description: 'Height of the thumbnail image in pixels.' })
      .exactOptional(),
  }),
})

export const getV2TeamsTeamIdFoldersHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  response: z.object({
    name: z.string().meta({ description: "The team's name." }),
    folders: z
      .array(FolderSchema)
      .meta({
        description:
          "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
      }),
  }),
})

export const getV2FoldersFolderIdFoldersHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  response: z.object({
    name: z.string().meta({ description: "The parent folder's name." }),
    folders: z
      .array(FolderSchema)
      .meta({
        description:
          "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
      }),
  }),
})

export const getV2FoldersFolderIdFilesHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ branch_data: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    name: z.string().meta({ description: "The folder's name." }),
    files: z
      .array(
        z.object({
          key: z.string().meta({ description: "The file's key." }),
          name: z.string().meta({ description: "The file's name." }),
          thumbnail_url: z
            .string()
            .meta({ description: "The file's thumbnail URL." })
            .exactOptional(),
          last_modified: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
          branches: z
            .array(
              z.object({
                key: z.string().meta({ description: "The branch's file key." }),
                name: z.string().meta({ description: "The branch's name." }),
                thumbnail_url: z
                  .string()
                  .meta({ description: "The branch's thumbnail URL." })
                  .exactOptional(),
                last_modified: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The UTC ISO 8601 time at which the branch was last modified.',
                  }),
              }),
            )
            .meta({
              description:
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of the files directly in the folder.' }),
  }),
})

export const getV2FoldersFolderIdMetaHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  response: z.object({
    id: z.string().meta({ description: 'The ID of the folder.' }),
    name: z.string().meta({ description: 'The name of the folder.' }),
    thumbnail_url: z
      .string()
      .nullable()
      .meta({
        description: 'A URL to a thumbnail image of the folder. Null if the folder has no files.',
      }),
    file_count: z.int().meta({ description: 'The number of files in the folder.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the folder was last updated.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
  }),
})

export const getV2WebhooksHandler = defineHandler({
  query: z.object({
    context: z.string().exactOptional(),
    context_id: z.string().exactOptional(),
    plan_api_id: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
    pagination: ResponsePaginationSchema.exactOptional(),
  }),
})

export const postV2WebhooksHandler = defineHandler({
  json: z.object({
    event_type: WebhookV2EventSchema,
    team_id: z
      .string()
      .meta({
        description:
          "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
        deprecated: true,
      })
      .exactOptional(),
    context: z
      .string()
      .meta({
        description: 'Context to create the webhook for. Must be "team", "project", or "file".',
      }),
    context_id: z
      .string()
      .meta({ description: 'The id of the context you want to receive updates about.' }),
    endpoint: z
      .string()
      .meta({
        description:
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
      }),
    passcode: z
      .string()
      .meta({
        description:
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
      }),
    status: WebhookV2StatusSchema.meta({
      description: 'State of the webhook, including any error state it may be in',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User provided description or name for the webhook. Max length 150 characters.',
      })
      .exactOptional(),
  }),
  response: WebhookV2Schema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: WebhookV2Schema,
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  json: z
    .looseObject({
      event_type: WebhookV2EventSchema,
      endpoint: z
        .string()
        .meta({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
      passcode: z
        .string()
        .meta({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
      status: WebhookV2StatusSchema.meta({
        description: 'State of the webhook, including any error state it may be in',
      }).exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'User provided description or name for the webhook. Max length 150 characters.',
        })
        .exactOptional(),
    })
    .refine((val) => ['team_id'].every((key) => Object.hasOwn(val, key))),
  response: WebhookV2Schema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: WebhookV2Schema,
})

export const getV2TeamsTeamIdWebhooksHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  response: z.object({
    webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
  }),
})

export const getV2WebhooksWebhookIdRequestsHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: z.object({
    requests: z
      .array(WebhookV2RequestSchema)
      .meta({ description: 'An array of webhook requests.' }),
  }),
})
