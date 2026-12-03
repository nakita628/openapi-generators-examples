import { t } from 'elysia'

export const AudioElementSchema = t.Object(
  {
    muted: t.Optional(t.Boolean({ description: 'Mutes the audio', default: false })),
    volume: t.Optional(t.Number({ minimum: 0, maximum: 10, default: 5 })),
  },
  { additionalProperties: false, title: 'AudioElement' },
)

export const BaseElementSchema = t.Object(
  {
    cache: t.Optional(
      t.Boolean({
        format: 'boolean',
        example: false,
        description:
          "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
        default: true,
      }),
    ),
    comment: t.Optional(t.String({ description: 'Used for adding your comments' })),
    duration: t.Optional(
      t.Number({
        format: 'float',
        example: 7.3,
        description:
          "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
        default: -1,
      }),
    ),
    'extra-time': t.Optional(
      t.Number({
        format: 'float',
        example: 0.5,
        description: "Element's time span added after the playback.",
        default: 0,
      }),
    ),
    'fade-in': t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        description: 'Adds a fade in effect to the element. Value in seconds.',
      }),
    ),
    'fade-out': t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        description: 'Adds a fade out effect to the element. Value in seconds.',
      }),
    ),
    start: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
        default: 0,
      }),
    ),
    'z-index': t.Optional(
      t.Number({
        format: 'integer',
        example: 3,
        description:
          "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
        default: 0,
      }),
    ),
  },
  { additionalProperties: false, title: 'BaseElement' },
)

export const CapturePropertySchema = t.Object(
  {
    capture: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.Number({
              format: 'float',
              minimum: 0,
              maximum: 10,
              description: 'Screen recording duration in seconds. Use 0 to take a screenshot',
              default: 0,
            }),
          ),
          height: t.Integer({
            minimum: 50,
            maximum: 1080,
            description: 'Viewport height',
            default: 360,
          }),
          width: t.Integer({
            minimum: 50,
            maximum: 1920,
            description: 'Viewport width',
            default: 640,
          }),
        },
        { additionalProperties: false, description: 'Browser capture settings' },
      ),
    ),
  },
  { additionalProperties: false, title: 'CaptureProperty' },
)

export const VisualElementSchema = t.Object(
  {
    'chroma-key': t.Optional(
      t.Object(
        {
          color: t.String({
            example: '#00b140',
            description: 'Set the color for which alpha will be set to 0 (full transparency)',
          }),
          tolerance: t.Optional(
            t.Integer({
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
    crop: t.Optional(
      t.Object(
        {
          height: t.Integer({
            maximum: 9007199254740991,
            description: 'Sets the height of the croping',
          }),
          width: t.Integer({
            maximum: 9007199254740991,
            description: 'Sets the width of the croping',
          }),
          x: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Sets the left point of croping',
              default: 0,
            }),
          ),
          y: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Sets the top point of croping',
              default: 0,
            }),
          ),
        },
        { additionalProperties: false, description: 'Crops the element' },
      ),
    ),
    pan: t.Optional(
      t.UnionEnum(
        ['left', 'top', 'right', 'bottom', 'top-left', 'top-right', 'bottom-left', 'bottom-right'],
        {
          description:
            'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
          default: undefined,
        },
      ),
    ),
    position: t.Optional(
      t.UnionEnum(
        ['top-left', 'top-right', 'bottom-right', 'bottom-left', 'center-center', 'custom'],
        {
          description:
            "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
          default: 'custom',
        },
      ),
    ),
    rotate: t.Optional(
      t.Object(
        {
          angle: t.Number({
            minimum: -360,
            maximum: 360,
            description: 'Sets the angle of rotation',
            default: 0,
          }),
          speed: t.Optional(
            t.Number({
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
    scale: t.Optional(
      t.Object(
        {
          height: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 9007199254740991,
              description: 'Sets the height for scaling the element',
              default: -1,
            }),
          ),
          width: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 9007199254740991,
              description: 'Sets the width for scaling the element',
              default: -1,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    x: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
        default: 0,
      }),
    ),
    y: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
        default: 0,
      }),
    ),
    zoom: t.Optional(
      t.Integer({
        minimum: -100,
        maximum: 100,
        description:
          'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
      }),
    ),
  },
  { additionalProperties: false, title: 'VisualElement' },
)

export const AudioSchema = t.Intersect(
  [
    t.Object(
      { src: t.Optional(t.String({ format: 'uri' })), type: t.Optional(t.Literal('audio')) },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    AudioElementSchema,
  ],
  { title: 'Audio' },
)

export const ComponentSchema = t.Intersect(
  [
    t.Object(
      {
        component: t.String({
          example: 'basic/001',
          description:
            "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
        }),
        height: t.Optional(
          t.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: t.Optional(
          t.Object({}, { description: 'Settings to be passed to the component' }),
        ),
        type: t.Literal('component'),
        width: t.Optional(
          t.Integer({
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
  { title: 'Component', description: 'Creates an element based on the specified feature' },
)

export const HtmlSchema = t.Intersect(
  [
    t.Object(
      {
        height: t.Optional(
          t.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        html: t.String({
          example: '&lt;h1&gt;Hello world&lt;/h1&gt;',
          description: 'HTML snippet to render. Compatible with HTML5, CSS3 and Javascript',
        }),
        tailwindcss: t.Optional(
          t.Boolean({
            example: true,
            description: 'Enables usage of TailwindCSS for the HTML snippet',
            default: false,
          }),
        ),
        type: t.Literal('html'),
        width: t.Optional(
          t.Integer({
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
    title: 'HTML',
    description: 'Creates a video recording or a screenshot of the provided HTML snippet',
  },
)

export const ImageSchema = t.Intersect(
  [
    t.Object(
      { src: t.Optional(t.String({ format: 'uri' })), type: t.Optional(t.Literal('image')) },
      { additionalProperties: false },
    ),
    VisualElementSchema,
  ],
  { title: 'Image' },
)

export const VideoSchema = t.Intersect(
  [
    t.Object(
      {
        src: t.Optional(
          t.String({
            format: 'uri',
            description:
              'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
          }),
        ),
        type: t.Literal('video'),
      },
      { additionalProperties: false },
    ),
    BaseElementSchema,
    VisualElementSchema,
    t.Object(
      {
        loop: t.Optional(
          t.Integer({
            minimum: -1,
            maximum: 9007199254740991,
            example: -1,
            description:
              'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    AudioElementSchema,
  ],
  { title: 'Video' },
)

export const TextSchema = t.Intersect(
  [
    t.Object(
      {
        height: t.Optional(
          t.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: t.Optional(
          t.Object(
            {},
            {
              example: { color: '#FF0000', 'font-size': '60px' },
              description:
                'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
              default: {},
            },
          ),
        ),
        style: t.Optional(
          t.String({
            example: '003',
            description:
              "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
            default: '001',
          }),
        ),
        text: t.String({
          example: 'Lorem ipsum dolor sit amet',
          description: 'Text to be printed. The text string does not accept HTML formatting.',
        }),
        type: t.Literal('text'),
        width: t.Optional(
          t.Integer({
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
  { title: 'Text', description: 'Creates a text element of a given style' },
)

export const TemplateSchema = t.Intersect(
  [
    t.Object(
      {
        height: t.Optional(
          t.Integer({
            minimum: -1,
            maximum: 1080,
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
            default: -1,
          }),
        ),
        settings: t.Optional(
          t.Object({}, { description: 'Settings to be passed to the component' }),
        ),
        template: t.String({
          example: 'basic/001',
          description:
            "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
        }),
        type: t.Literal('template'),
        width: t.Optional(
          t.Integer({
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
  { title: 'Template', description: 'Creates an element based on the specified feature' },
)

export const VoiceSchema = t.Intersect(
  [
    t.Object(
      {
        text: t.String({ description: 'The sentence or sentences to be converted to voice audio' }),
        type: t.Literal('voice'),
        voice: t.Optional(
          t.String({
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
  { title: 'Voice', description: 'Creates a voice audio element from the provided text' },
)

export const SceneSchema = t.Object(
  {
    'background-color': t.Optional(
      t.String({
        example: '#FF0000',
        description: "A hexadecimal representation of a color or 'transparent'",
        default: '#000000',
      }),
    ),
    cache: t.Optional(t.Boolean({ default: true })),
    comment: t.Optional(t.String({ description: 'Used for adding your comments' })),
    duration: t.Optional(t.Number({ format: 'float', default: -1 })),
    elements: t.Optional(
      t.Array(
        t.Union([
          VideoSchema,
          ImageSchema,
          TextSchema,
          HtmlSchema,
          ComponentSchema,
          AudioSchema,
          VoiceSchema,
        ]),
      ),
    ),
    transition: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.Number({
              format: 'float',
              example: 1.5,
              description: 'Duration of the transition in seconds',
            }),
          ),
          style: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { example: 'circleopen', default: 'fade' },
            ),
          ),
          type: t.Optional(t.Literal('xfade', { default: 'xfade' })),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'Scene' },
)

export const MovieSchema = t.Object(
  {
    cache: t.Optional(t.Boolean({ default: true })),
    comment: t.Optional(t.String({ description: 'Used for adding your comments' })),
    draft: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description:
          'Draft movies include a watermark. Check your plan how many draft and final movies you have',
        default: true,
      }),
    ),
    elements: t.Optional(
      t.Array(
        t.Union([
          VideoSchema,
          ImageSchema,
          TextSchema,
          HtmlSchema,
          ComponentSchema,
          TemplateSchema,
          AudioSchema,
          VoiceSchema,
        ]),
      ),
    ),
    fps: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Frames per second', default: 25 }),
    ),
    height: t.Optional(t.Integer({ minimum: 50, maximum: 1080, example: 360, default: 360 })),
    quality: t.Optional(t.UnionEnum(['low', 'medium', 'high'], { default: 'high' })),
    resolution: t.Optional(
      t.UnionEnum(
        [
          'sd',
          'hd',
          'full-hd',
          'squared',
          'instagram-story',
          'instagram-feed',
          'twitter-landscape',
          'twitter-portrait',
        ],
        { default: undefined },
      ),
    ),
    scenes: t.Array(SceneSchema),
    settings: t.Optional(t.Object({}, { description: 'Movie advanced settings', default: {} })),
    width: t.Optional(t.Integer({ minimum: 50, maximum: 1920, example: 640, default: 640 })),
  },
  {
    additionalProperties: false,
    example: {
      comment: 'MyProject',
      resolution: '640x360',
      scenes: [{ elements: [{ src: 'https://example.com/path/to/my/video.mp4', type: 'video' }] }],
    },
    title: 'Movie',
    description: 'Object defining the movie to be rendered',
  },
)
