import * as v from 'valibot'

export const AudioElementSchema = v.pipe(
  v.strictObject({
    muted: v.pipe(v.optional(v.boolean(), false), v.description('Mutes the audio')),
    volume: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(10)), 5),
  }),
  v.metadata({ ref: 'AudioElement' }),
)

export type AudioElement = v.InferOutput<typeof AudioElementSchema>

export const BaseElementSchema = v.pipe(
  v.strictObject({
    cache: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
      ),
      v.metadata({ examples: [false] }),
    ),
    comment: v.optional(v.pipe(v.string(), v.description('Used for adding your comments'))),
    duration: v.pipe(
      v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        -1,
      ),
      v.description(
        "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
      ),
      v.metadata({ examples: [7.3] }),
    ),
    'extra-time': v.pipe(
      v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        0,
      ),
      v.description("Element's time span added after the playback."),
      v.metadata({ examples: [0.5] }),
    ),
    'fade-in': v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
        ),
        v.description('Adds a fade in effect to the element. Value in seconds.'),
      ),
    ),
    'fade-out': v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
        ),
        v.description('Adds a fade out effect to the element. Value in seconds.'),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        0,
      ),
      v.description(
        "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
      ),
    ),
    'z-index': v.pipe(
      v.optional(v.number(), 0),
      v.description(
        "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
      ),
      v.metadata({ examples: [3] }),
    ),
  }),
  v.metadata({ ref: 'BaseElement' }),
)

export type BaseElement = v.InferOutput<typeof BaseElementSchema>

export const CapturePropertySchema = v.pipe(
  v.partial(
    v.strictObject({
      capture: v.pipe(
        v.strictObject({
          duration: v.pipe(
            v.optional(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.minValue(0),
                v.maxValue(10),
              ),
              0,
            ),
            v.description('Screen recording duration in seconds. Use 0 to take a screenshot'),
          ),
          height: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(1080)), 360),
            v.description('Viewport height'),
          ),
          width: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(1920)), 640),
            v.description('Viewport width'),
          ),
        }),
        v.description('Browser capture settings'),
      ),
    }),
  ),
  v.metadata({ ref: 'CaptureProperty' }),
)

export type CaptureProperty = v.InferOutput<typeof CapturePropertySchema>

export const VisualElementSchema = v.pipe(
  v.strictObject({
    'chroma-key': v.optional(
      v.pipe(
        v.object({
          color: v.pipe(
            v.string(),
            v.description('Set the color for which alpha will be set to 0 (full transparency)'),
            v.metadata({ examples: ['#00b140'] }),
          ),
          tolerance: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
            v.description(
              'Makes the selection more or less sensitive to changes in color. A value of 1 will select only the provided color. A value of 100 will select all colors, so the full canvas',
            ),
          ),
        }),
        v.description(
          'Allows to define a color (or a range of colors) that will be converted to transparent',
        ),
      ),
    ),
    crop: v.optional(
      v.pipe(
        v.strictObject({
          height: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Sets the height of the croping'),
          ),
          width: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Sets the width of the croping'),
          ),
          x: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 0),
            v.description('Sets the left point of croping'),
          ),
          y: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 0),
            v.description('Sets the top point of croping'),
          ),
        }),
        v.description('Crops the element'),
      ),
    ),
    pan: v.optional(
      v.pipe(
        v.picklist([
          'left',
          'top',
          'right',
          'bottom',
          'top-left',
          'top-right',
          'bottom-left',
          'bottom-right',
        ]),
        v.description(
          'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
        ),
      ),
    ),
    position: v.pipe(
      v.optional(
        v.picklist([
          'top-left',
          'top-right',
          'bottom-right',
          'bottom-left',
          'center-center',
          'custom',
        ]),
        'custom',
      ),
      v.description(
        "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
      ),
    ),
    rotate: v.optional(
      v.strictObject({
        angle: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(-360), v.maxValue(360)), 0),
          v.description('Sets the angle of rotation'),
        ),
        speed: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.description(
            'Sets the time it takes to rotate the provided angle. A zero value means no movement',
          ),
        ),
      }),
    ),
    scale: v.optional(
      v.strictObject({
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1)), -1),
          v.description('Sets the height for scaling the element'),
        ),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1)), -1),
          v.description('Sets the width for scaling the element'),
        ),
      }),
    ),
    x: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
      ),
    ),
    y: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
      ),
    ),
    zoom: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-100), v.maxValue(100)),
        v.description(
          'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'VisualElement' }),
)

export type VisualElement = v.InferOutput<typeof VisualElementSchema>

export const AudioSchema = v.pipe(
  v.intersect([
    v.partial(v.strictObject({ src: v.pipe(v.string(), v.url()), type: v.literal('audio') })),
    BaseElementSchema,
    AudioElementSchema,
  ]),
  v.metadata({ ref: 'audio' }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const ComponentSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.strictObject({
        component: v.pipe(
          v.string(),
          v.description(
            "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
          ),
          v.metadata({ examples: ['basic/001'] }),
        ),
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1080)), -1),
          v.description(
            'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
          ),
        ),
        settings: v.optional(
          v.pipe(v.object({}), v.description('Settings to be passed to the component')),
        ),
        type: v.literal('component'),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1920)), -1),
          v.description(
            'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
          ),
        ),
      }),
      BaseElementSchema,
      VisualElementSchema,
    ]),
    v.description('Creates an element based on the specified feature'),
  ),
  v.metadata({ ref: 'component' }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const HtmlSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.strictObject({
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1080)), -1),
          v.description(
            'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
          ),
        ),
        html: v.pipe(
          v.string(),
          v.description('HTML snippet to render. Compatible with HTML5, CSS3 and Javascript'),
          v.metadata({ examples: ['&lt;h1&gt;Hello world&lt;/h1&gt;'] }),
        ),
        tailwindcss: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enables usage of TailwindCSS for the HTML snippet'),
          v.metadata({ examples: [true] }),
        ),
        type: v.literal('html'),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1920)), -1),
          v.description(
            'Desired text element width. A value of <code>-1</code> means inherits scenes or movie width',
          ),
        ),
      }),
      BaseElementSchema,
      VisualElementSchema,
    ]),
    v.description('Creates a video recording or a screenshot of the provided HTML snippet'),
  ),
  v.metadata({ ref: 'html' }),
)

export type Html = v.InferOutput<typeof HtmlSchema>

export const ImageSchema = v.pipe(
  v.intersect([
    v.partial(v.strictObject({ src: v.pipe(v.string(), v.url()), type: v.literal('image') })),
    VisualElementSchema,
  ]),
  v.metadata({ ref: 'image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const VideoSchema = v.pipe(
  v.intersect([
    v.strictObject({
      src: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
          ),
        ),
      ),
      type: v.literal('video'),
    }),
    BaseElementSchema,
    VisualElementSchema,
    v.partial(
      v.strictObject({
        loop: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1)),
          v.description(
            'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
          ),
          v.metadata({ examples: [-1] }),
        ),
      }),
    ),
    AudioElementSchema,
  ]),
  v.metadata({ ref: 'video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const TextSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.strictObject({
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1080)), -1),
          v.description(
            'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
          ),
        ),
        settings: v.pipe(
          v.optional(v.object({}), {}),
          v.description(
            'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
          ),
          v.metadata({ examples: [{ color: '#FF0000', 'font-size': '60px' }] }),
        ),
        style: v.pipe(
          v.optional(v.string(), '001'),
          v.description(
            "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
          ),
          v.metadata({ examples: ['003'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description('Text to be printed. The text string does not accept HTML formatting.'),
          v.metadata({ examples: ['Lorem ipsum dolor sit amet'] }),
        ),
        type: v.literal('text'),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1920)), -1),
          v.description(
            'Desired text element width, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie width',
          ),
        ),
      }),
      BaseElementSchema,
      VisualElementSchema,
    ]),
    v.description('Creates a text element of a given style'),
  ),
  v.metadata({ ref: 'text' }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const TemplateSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.strictObject({
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1080)), -1),
          v.description(
            'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
          ),
        ),
        settings: v.optional(
          v.pipe(v.object({}), v.description('Settings to be passed to the component')),
        ),
        template: v.pipe(
          v.string(),
          v.description(
            "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
          ),
          v.metadata({ examples: ['basic/001'] }),
        ),
        type: v.literal('template'),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1920)), -1),
          v.description(
            'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
          ),
        ),
      }),
      BaseElementSchema,
      VisualElementSchema,
    ]),
    v.description('Creates an element based on the specified feature'),
  ),
  v.metadata({ ref: 'template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const VoiceSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.strictObject({
        text: v.pipe(
          v.string(),
          v.description('The sentence or sentences to be converted to voice audio'),
        ),
        type: v.literal('voice'),
        voice: v.pipe(
          v.optional(v.string(), 'en-GB-LibbyNeural'),
          v.description(
            'The voice name to be used. Check <a href="/docs/tutorial/voice-elements/">available voices</a>.',
          ),
        ),
      }),
      BaseElementSchema,
      AudioElementSchema,
    ]),
    v.description('Creates a voice audio element from the provided text'),
  ),
  v.metadata({ ref: 'voice' }),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

export const SceneSchema = v.pipe(
  v.strictObject({
    'background-color': v.pipe(
      v.optional(v.string(), '#000000'),
      v.description("A hexadecimal representation of a color or 'transparent'"),
      v.metadata({ examples: ['#FF0000'] }),
    ),
    cache: v.optional(v.boolean(), true),
    comment: v.optional(v.pipe(v.string(), v.description('Used for adding your comments'))),
    duration: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      -1,
    ),
    elements: v.optional(
      v.array(
        v.union([
          v.intersect([VideoSchema, v.object({ type: v.literal('video') })]),
          v.intersect([ImageSchema, v.object({ type: v.literal('image') })]),
          v.intersect([TextSchema, v.object({ type: v.literal('text') })]),
          v.intersect([HtmlSchema, v.object({ type: v.literal('html') })]),
          v.intersect([ComponentSchema, v.object({ type: v.literal('component') })]),
          v.intersect([AudioSchema, v.object({ type: v.literal('audio') })]),
          v.intersect([VoiceSchema, v.object({ type: v.literal('voice') })]),
        ]),
      ),
    ),
    transition: v.optional(
      v.strictObject({
        duration: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Duration of the transition in seconds'),
            v.metadata({ examples: [1.5] }),
          ),
        ),
        style: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'fade',
          ),
          v.metadata({ examples: ['circleopen'] }),
        ),
        type: v.optional(v.literal('xfade'), 'xfade'),
      }),
    ),
  }),
  v.metadata({ ref: 'scene' }),
)

export type Scene = v.InferOutput<typeof SceneSchema>

export const MovieSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cache: v.optional(v.boolean(), true),
      comment: v.optional(v.pipe(v.string(), v.description('Used for adding your comments'))),
      draft: v.pipe(
        v.optional(v.union([v.literal(true), v.literal(false)]), true),
        v.description(
          'Draft movies include a watermark. Check your plan how many draft and final movies you have',
        ),
      ),
      elements: v.optional(
        v.array(
          v.union([
            v.intersect([VideoSchema, v.object({ type: v.literal('video') })]),
            v.intersect([ImageSchema, v.object({ type: v.literal('image') })]),
            v.intersect([TextSchema, v.object({ type: v.literal('text') })]),
            v.intersect([HtmlSchema, v.object({ type: v.literal('html') })]),
            v.intersect([ComponentSchema, v.object({ type: v.literal('component') })]),
            v.intersect([TemplateSchema, v.object({ type: v.literal('template') })]),
            v.intersect([AudioSchema, v.object({ type: v.literal('audio') })]),
            v.intersect([VoiceSchema, v.object({ type: v.literal('voice') })]),
          ]),
        ),
      ),
      fps: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 25),
        v.description('Frames per second'),
      ),
      height: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(1080)), 360),
        v.metadata({ examples: [360] }),
      ),
      quality: v.optional(v.picklist(['low', 'medium', 'high']), 'high'),
      resolution: v.optional(
        v.picklist([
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
      scenes: v.array(SceneSchema),
      settings: v.pipe(v.optional(v.object({}), {}), v.description('Movie advanced settings')),
      width: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(1920)), 640),
        v.metadata({ examples: [640] }),
      ),
    }),
    v.description('Object defining the movie to be rendered'),
    v.metadata({
      examples: [
        {
          comment: 'MyProject',
          resolution: '640x360',
          scenes: [
            { elements: [{ src: 'https://example.com/path/to/my/video.mp4', type: 'video' }] },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'movie' }),
)

export type Movie = v.InferOutput<typeof MovieSchema>
