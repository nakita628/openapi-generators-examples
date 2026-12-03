import { Type, type Static } from 'typebox'

export const AudioElementSchema = Type.Object(
  {
    muted: Type.Optional(Type.Boolean({ description: 'Mutes the audio', default: false })),
    volume: Type.Optional(Type.Number({ minimum: 0, maximum: 10, default: 5 })),
  },
  { ref: 'AudioElement', additionalProperties: false },
)

export type AudioElement = Static<typeof AudioElementSchema>

export const BaseElementSchema = Type.Object(
  {
    cache: Type.Optional(
      Type.Boolean({
        description:
          "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
        examples: [false],
        default: true,
      }),
    ),
    comment: Type.Optional(Type.String({ description: 'Used for adding your comments' })),
    duration: Type.Optional(
      Type.Number({
        description:
          "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
        examples: [7.3],
        default: -1,
      }),
    ),
    'extra-time': Type.Optional(
      Type.Number({
        description: "Element's time span added after the playback.",
        examples: [0.5],
        default: 0,
      }),
    ),
    'fade-in': Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'Adds a fade in effect to the element. Value in seconds.',
      }),
    ),
    'fade-out': Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'Adds a fade out effect to the element. Value in seconds.',
      }),
    ),
    start: Type.Optional(
      Type.Number({
        description:
          "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
        default: 0,
      }),
    ),
    'z-index': Type.Optional(
      Type.Number({
        description:
          "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
        examples: [3],
        default: 0,
      }),
    ),
  },
  { ref: 'BaseElement', additionalProperties: false },
)

export type BaseElement = Static<typeof BaseElementSchema>

export const CapturePropertySchema = Type.Object(
  {
    capture: Type.Optional(
      Type.Object(
        {
          duration: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 10,
              description: 'Screen recording duration in seconds. Use 0 to take a screenshot',
              default: 0,
            }),
          ),
          height: Type.Optional(
            Type.Integer({
              minimum: 50,
              maximum: 1080,
              description: 'Viewport height',
              default: 360,
            }),
          ),
          width: Type.Optional(
            Type.Integer({
              minimum: 50,
              maximum: 1920,
              description: 'Viewport width',
              default: 640,
            }),
          ),
        },
        { additionalProperties: false, description: 'Browser capture settings' },
      ),
    ),
  },
  { ref: 'CaptureProperty', additionalProperties: false },
)

export type CaptureProperty = Static<typeof CapturePropertySchema>

export const VisualElementSchema = Type.Object(
  {
    'chroma-key': Type.Optional(
      Type.Object(
        {
          color: Type.String({
            description: 'Set the color for which alpha will be set to 0 (full transparency)',
            examples: ['#00b140'],
          }),
          tolerance: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description:
                'Makes the selection more or less sensitive to changes in color. A value of 1 will select only the provided color. A value of 100 will select all colors, so the full canvas',
              default: 25,
            }),
          ),
        },
        {
          description:
            'Allows to define a color (or a range of colors) that will be converted to transparent',
        },
      ),
    ),
    crop: Type.Optional(
      Type.Object(
        {
          height: Type.Integer({ description: 'Sets the height of the croping' }),
          width: Type.Integer({ description: 'Sets the width of the croping' }),
          x: Type.Optional(
            Type.Integer({ description: 'Sets the left point of croping', default: 0 }),
          ),
          y: Type.Optional(
            Type.Integer({ description: 'Sets the top point of croping', default: 0 }),
          ),
        },
        { additionalProperties: false, description: 'Crops the element' },
      ),
    ),
    pan: Type.Optional(
      Type.Union(
        [
          Type.Literal('left'),
          Type.Literal('top'),
          Type.Literal('right'),
          Type.Literal('bottom'),
          Type.Literal('top-left'),
          Type.Literal('top-right'),
          Type.Literal('bottom-left'),
          Type.Literal('bottom-right'),
        ],
        {
          description:
            'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
        },
      ),
    ),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('top-left'),
          Type.Literal('top-right'),
          Type.Literal('bottom-right'),
          Type.Literal('bottom-left'),
          Type.Literal('center-center'),
          Type.Literal('custom'),
        ],
        {
          description:
            "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
          default: 'custom',
        },
      ),
    ),
    rotate: Type.Optional(
      Type.Object(
        {
          angle: Type.Optional(
            Type.Number({
              minimum: -360,
              maximum: 360,
              description: 'Sets the angle of rotation',
              default: 0,
            }),
          ),
          speed: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'Sets the time it takes to rotate the provided angle. A zero value means no movement',
              default: 0,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    scale: Type.Optional(
      Type.Object(
        {
          height: Type.Optional(
            Type.Integer({
              minimum: -1,
              description: 'Sets the height for scaling the element',
              default: -1,
            }),
          ),
          width: Type.Optional(
            Type.Integer({
              minimum: -1,
              description: 'Sets the width for scaling the element',
              default: -1,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    x: Type.Optional(
      Type.Number({
        description:
          'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
        default: 0,
      }),
    ),
    y: Type.Optional(
      Type.Number({
        description:
          'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
        default: 0,
      }),
    ),
    zoom: Type.Optional(
      Type.Integer({
        minimum: -100,
        maximum: 100,
        description:
          'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
      }),
    ),
  },
  { ref: 'VisualElement', additionalProperties: false },
)

export type VisualElement = Static<typeof VisualElementSchema>

export const AudioSchema = Type.Intersect(
  [
    Type.Object(
      {
        src: Type.Optional(Type.String({ format: 'uri' })),
        type: Type.Optional(Type.Literal('audio')),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    AudioElementSchema,
  ],
  { ref: 'audio' },
)

export type Audio = Static<typeof AudioSchema>

export const ComponentSchema = Type.Intersect(
  [
    Type.Object(
      {
        component: Type.String({
          description:
            "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
          examples: ['basic/001'],
        }),
        height: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: Type.Optional(
          Type.Object({}, { description: 'Settings to be passed to the component' }),
        ),
        type: Type.Literal('component'),
        width: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1920,
            description:
              'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
            default: -1,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
  ],
  { ref: 'component', description: 'Creates an element based on the specified feature' },
)

export type Component = Static<typeof ComponentSchema>

export const HtmlSchema = Type.Intersect(
  [
    Type.Object(
      {
        height: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        html: Type.String({
          description: 'HTML snippet to render. Compatible with HTML5, CSS3 and Javascript',
          examples: ['&lt;h1&gt;Hello world&lt;/h1&gt;'],
        }),
        tailwindcss: Type.Optional(
          Type.Boolean({
            description: 'Enables usage of TailwindCSS for the HTML snippet',
            examples: [true],
            default: false,
          }),
        ),
        type: Type.Literal('html'),
        width: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1920,
            description:
              'Desired text element width. A value of <code>-1</code> means inherits scenes or movie width',
            default: -1,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
  ],
  {
    ref: 'html',
    description: 'Creates a video recording or a screenshot of the provided HTML snippet',
  },
)

export type Html = Static<typeof HtmlSchema>

export const ImageSchema = Type.Intersect(
  [
    Type.Object(
      {
        src: Type.Optional(Type.String({ format: 'uri' })),
        type: Type.Optional(Type.Literal('image')),
      },
      { additionalProperties: false },
    ),
    VisualElementSchema,
  ],
  { ref: 'image' },
)

export type Image = Static<typeof ImageSchema>

export const VideoSchema = Type.Intersect(
  [
    Type.Object(
      {
        src: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
          }),
        ),
        type: Type.Literal('video'),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
    Type.Object(
      {
        loop: Type.Optional(
          Type.Integer({
            minimum: -1,
            description:
              'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
            examples: [-1],
          }),
        ),
      },
      { additionalProperties: false },
    ),
    AudioElementSchema,
  ],
  { ref: 'video' },
)

export type Video = Static<typeof VideoSchema>

export const TextSchema = Type.Intersect(
  [
    Type.Object(
      {
        height: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
              examples: [{ color: '#FF0000', 'font-size': '60px' }],
              default: {},
            },
          ),
        ),
        style: Type.Optional(
          Type.String({
            description:
              "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
            examples: ['003'],
            default: '001',
          }),
        ),
        text: Type.String({
          description: 'Text to be printed. The text string does not accept HTML formatting.',
          examples: ['Lorem ipsum dolor sit amet'],
        }),
        type: Type.Literal('text'),
        width: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1920,
            description:
              'Desired text element width, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie width',
            default: -1,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
  ],
  { ref: 'text', description: 'Creates a text element of a given style' },
)

export type Text = Static<typeof TextSchema>

export const TemplateSchema = Type.Intersect(
  [
    Type.Object(
      {
        height: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: Type.Optional(
          Type.Object({}, { description: 'Settings to be passed to the component' }),
        ),
        template: Type.String({
          description:
            "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
          examples: ['basic/001'],
        }),
        type: Type.Literal('template'),
        width: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 1920,
            description:
              'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
            default: -1,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
  ],
  { ref: 'template', description: 'Creates an element based on the specified feature' },
)

export type Template = Static<typeof TemplateSchema>

export const VoiceSchema = Type.Intersect(
  [
    Type.Object(
      {
        text: Type.String({
          description: 'The sentence or sentences to be converted to voice audio',
        }),
        type: Type.Literal('voice'),
        voice: Type.Optional(
          Type.String({
            description:
              'The voice name to be used. Check <a href="/docs/tutorial/voice-elements/">available voices</a>.',
            default: 'en-GB-LibbyNeural',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    AudioElementSchema,
  ],
  { ref: 'voice', description: 'Creates a voice audio element from the provided text' },
)

export type Voice = Static<typeof VoiceSchema>

export const SceneSchema = Type.Object(
  {
    'background-color': Type.Optional(
      Type.String({
        description: "A hexadecimal representation of a color or 'transparent'",
        examples: ['#FF0000'],
        default: '#000000',
      }),
    ),
    cache: Type.Optional(Type.Boolean({ default: true })),
    comment: Type.Optional(Type.String({ description: 'Used for adding your comments' })),
    duration: Type.Optional(Type.Number({ default: -1 })),
    elements: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([VideoSchema, Type.Object({ type: Type.Literal('video') })]),
          Type.Intersect([ImageSchema, Type.Object({ type: Type.Literal('image') })]),
          Type.Intersect([TextSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([HtmlSchema, Type.Object({ type: Type.Literal('html') })]),
          Type.Intersect([ComponentSchema, Type.Object({ type: Type.Literal('component') })]),
          Type.Intersect([AudioSchema, Type.Object({ type: Type.Literal('audio') })]),
          Type.Intersect([VoiceSchema, Type.Object({ type: Type.Literal('voice') })]),
        ]),
      ),
    ),
    transition: Type.Optional(
      Type.Object(
        {
          duration: Type.Optional(
            Type.Number({ description: 'Duration of the transition in seconds', examples: [1.5] }),
          ),
          style: Type.Optional(
            Type.Union(
              [
                Type.Literal('fade'),
                Type.Literal('wipeleft'),
                Type.Literal('wiperight'),
                Type.Literal('wipeup'),
                Type.Literal('wipedown'),
                Type.Literal('slideleft'),
                Type.Literal('slideright'),
                Type.Literal('slideup'),
                Type.Literal('slidedown'),
                Type.Literal('circlecrop'),
                Type.Literal('rectcrop'),
                Type.Literal('distance'),
                Type.Literal('fadeblack'),
                Type.Literal('fadewhite'),
                Type.Literal('radial'),
                Type.Literal('smoothleft'),
                Type.Literal('smoothright'),
                Type.Literal('smoothup'),
                Type.Literal('smoothdown'),
                Type.Literal('circleopen'),
                Type.Literal('circleclose'),
                Type.Literal('vertopen'),
                Type.Literal('vertclose'),
                Type.Literal('horzopen'),
                Type.Literal('horzclose'),
                Type.Literal('dissolve'),
                Type.Literal('pixelize'),
                Type.Literal('diagtl'),
                Type.Literal('diagtr'),
                Type.Literal('diagbl'),
                Type.Literal('diagbr'),
                Type.Literal('hlslice'),
                Type.Literal('hrslice'),
                Type.Literal('vuslice'),
                Type.Literal('vdslice'),
                Type.Literal('hblur'),
                Type.Literal('fadegrays'),
                Type.Literal('wipetl'),
                Type.Literal('wipetr'),
                Type.Literal('wipebl'),
                Type.Literal('wipebr'),
                Type.Literal('squeezeh'),
                Type.Literal('squeezev'),
                Type.Literal('zoomin'),
              ],
              { examples: ['circleopen'], default: 'fade' },
            ),
          ),
          type: Type.Optional(Type.Literal('xfade', { default: 'xfade' })),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'scene', additionalProperties: false },
)

export type Scene = Static<typeof SceneSchema>

export const MovieSchema = Type.Object(
  {
    cache: Type.Optional(Type.Boolean({ default: true })),
    comment: Type.Optional(Type.String({ description: 'Used for adding your comments' })),
    draft: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'Draft movies include a watermark. Check your plan how many draft and final movies you have',
        default: true,
      }),
    ),
    elements: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([VideoSchema, Type.Object({ type: Type.Literal('video') })]),
          Type.Intersect([ImageSchema, Type.Object({ type: Type.Literal('image') })]),
          Type.Intersect([TextSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([HtmlSchema, Type.Object({ type: Type.Literal('html') })]),
          Type.Intersect([ComponentSchema, Type.Object({ type: Type.Literal('component') })]),
          Type.Intersect([TemplateSchema, Type.Object({ type: Type.Literal('template') })]),
          Type.Intersect([AudioSchema, Type.Object({ type: Type.Literal('audio') })]),
          Type.Intersect([VoiceSchema, Type.Object({ type: Type.Literal('voice') })]),
        ]),
      ),
    ),
    fps: Type.Optional(Type.Integer({ description: 'Frames per second', default: 25 })),
    height: Type.Optional(
      Type.Integer({ minimum: 50, maximum: 1080, examples: [360], default: 360 }),
    ),
    quality: Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
        default: 'high',
      }),
    ),
    resolution: Type.Optional(
      Type.Union([
        Type.Literal('sd'),
        Type.Literal('hd'),
        Type.Literal('full-hd'),
        Type.Literal('squared'),
        Type.Literal('instagram-story'),
        Type.Literal('instagram-feed'),
        Type.Literal('twitter-landscape'),
        Type.Literal('twitter-portrait'),
      ]),
    ),
    scenes: Type.Array(SceneSchema),
    settings: Type.Optional(
      Type.Object({}, { description: 'Movie advanced settings', default: {} }),
    ),
    width: Type.Optional(
      Type.Integer({ minimum: 50, maximum: 1920, examples: [640], default: 640 }),
    ),
  },
  {
    ref: 'movie',
    additionalProperties: false,
    description: 'Object defining the movie to be rendered',
    examples: [
      {
        comment: 'MyProject',
        resolution: '640x360',
        scenes: [
          { elements: [{ src: 'https://example.com/path/to/my/video.mp4', type: 'video' }] },
        ],
      },
    ],
  },
)

export type Movie = Static<typeof MovieSchema>
