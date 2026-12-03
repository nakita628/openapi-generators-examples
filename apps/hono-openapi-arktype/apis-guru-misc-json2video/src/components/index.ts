import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AudioElementSchema = type({
  'muted?': type('boolean').describe('Mutes the audio'),
  'volume?': 'number >= 0 & number <= 10',
  '+': 'reject',
}).configure({ ref: 'AudioElement' })

export type AudioElement = typeof AudioElementSchema.infer

export const BaseElementSchema = type({
  'cache?': type('boolean').describe(
    "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
  ),
  'comment?': type('string').describe('Used for adding your comments'),
  'duration?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
    ),
  'extra-time?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Element's time span added after the playback."),
  'fade-in?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .describe('Adds a fade in effect to the element. Value in seconds.'),
  'fade-out?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .describe('Adds a fade out effect to the element. Value in seconds.'),
  'start?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
    ),
  'z-index?': type('number').describe(
    "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
  ),
  '+': 'reject',
}).configure({ ref: 'BaseElement' })

export type BaseElement = typeof BaseElementSchema.infer

export const CapturePropertySchema = type({
  'capture?': type({
    'duration?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(10)
      .describe('Screen recording duration in seconds. Use 0 to take a screenshot'),
    height: type('number.integer >= 50 & number.integer <= 1080').describe('Viewport height'),
    width: type('number.integer >= 50 & number.integer <= 1920').describe('Viewport width'),
    '+': 'reject',
  }).describe('Browser capture settings'),
  '+': 'reject',
}).configure({ ref: 'CaptureProperty' })

export type CaptureProperty = typeof CapturePropertySchema.infer

export const VisualElementSchema = type({
  'chroma-key?': type({
    color: type('string').describe(
      'Set the color for which alpha will be set to 0 (full transparency)',
    ),
    'tolerance?': type('number.integer >= 1 & number.integer <= 100').describe(
      'Makes the selection more or less sensitive to changes in color. A value of 1 will select only the provided color. A value of 100 will select all colors, so the full canvas',
    ),
  }).describe(
    'Allows to define a color (or a range of colors) that will be converted to transparent',
  ),
  'crop?': type({
    height: type('number.integer').describe('Sets the height of the croping'),
    width: type('number.integer').describe('Sets the width of the croping'),
    'x?': type('number.integer').describe('Sets the left point of croping'),
    'y?': type('number.integer').describe('Sets the top point of croping'),
    '+': 'reject',
  }).describe('Crops the element'),
  'pan?': type(
    "'left' | 'top' | 'right' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
  ).describe(
    'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
  ),
  'position?': type(
    "'top-left' | 'top-right' | 'bottom-right' | 'bottom-left' | 'center-center' | 'custom'",
  ).describe(
    "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
  ),
  'rotate?': type({
    angle: type('number >= -360 & number <= 360').describe('Sets the angle of rotation'),
    'speed?': type('number >= 0').describe(
      'Sets the time it takes to rotate the provided angle. A zero value means no movement',
    ),
    '+': 'reject',
  }),
  'scale?': type({
    'height?': type('number.integer >= -1').describe('Sets the height for scaling the element'),
    'width?': type('number.integer >= -1').describe('Sets the width for scaling the element'),
    '+': 'reject',
  }),
  'x?': type('number').describe(
    'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
  ),
  'y?': type('number').describe(
    'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
  ),
  'zoom?': type('number.integer >= -100 & number.integer <= 100').describe(
    'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
  ),
  '+': 'reject',
}).configure({ ref: 'VisualElement' })

export type VisualElement = typeof VisualElementSchema.infer

export const AudioSchema = type(
  type(type({ 'src?': 'string.url', 'type?': "'audio'", '+': 'reject' })).and(BaseElementSchema),
)
  .and(AudioElementSchema)
  .configure({ ref: 'audio' })

export type Audio = typeof AudioSchema.infer

export const ComponentSchema = type(
  type(
    type({
      component: type('string').describe(
        "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
      ),
      'height?': type('number.integer >= -1 & number.integer <= 1080').describe(
        'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
      ),
      'settings?': type({}).describe('Settings to be passed to the component'),
      type: "'component'",
      'width?': type('number.integer >= -1 & number.integer <= 1920').describe(
        'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
      ),
      '+': 'reject',
    }),
  ).and(BaseElementSchema),
)
  .and(VisualElementSchema)
  .describe('Creates an element based on the specified feature')
  .configure({ ref: 'component' })

export type Component = typeof ComponentSchema.infer

export const HtmlSchema = type(
  type(
    type({
      'height?': type('number.integer >= -1 & number.integer <= 1080').describe(
        'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
      ),
      html: type('string').describe(
        'HTML snippet to render. Compatible with HTML5, CSS3 and Javascript',
      ),
      'tailwindcss?': type('boolean').describe('Enables usage of TailwindCSS for the HTML snippet'),
      type: "'html'",
      'width?': type('number.integer >= -1 & number.integer <= 1920').describe(
        'Desired text element width. A value of <code>-1</code> means inherits scenes or movie width',
      ),
      '+': 'reject',
    }),
  ).and(BaseElementSchema),
)
  .and(VisualElementSchema)
  .describe('Creates a video recording or a screenshot of the provided HTML snippet')
  .configure({ ref: 'html' })

export type Html = typeof HtmlSchema.infer

export const ImageSchema = type(type({ 'src?': 'string.url', 'type?': "'image'", '+': 'reject' }))
  .and(VisualElementSchema)
  .configure({ ref: 'image' })

export type Image = typeof ImageSchema.infer

export const VideoSchema = type(
  type(
    type(
      type(
        type({
          'src?': type('string.url').describe(
            'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
          ),
          type: "'video'",
          '+': 'reject',
        }),
      ).and(BaseElementSchema),
    ).and(VisualElementSchema),
  ).and(
    type({
      'loop?': type('number.integer >= -1').describe(
        'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
      ),
      '+': 'reject',
    }),
  ),
)
  .and(AudioElementSchema)
  .configure({ ref: 'video' })

export type Video = typeof VideoSchema.infer

export const TextSchema = type(
  type(
    type({
      'height?': type('number.integer >= -1 & number.integer <= 1080').describe(
        'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
      ),
      'settings?': type({}).describe(
        'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
      ),
      'style?': type('string').describe(
        "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
      ),
      text: type('string').describe(
        'Text to be printed. The text string does not accept HTML formatting.',
      ),
      type: "'text'",
      'width?': type('number.integer >= -1 & number.integer <= 1920').describe(
        'Desired text element width, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie width',
      ),
      '+': 'reject',
    }),
  ).and(BaseElementSchema),
)
  .and(VisualElementSchema)
  .describe('Creates a text element of a given style')
  .configure({ ref: 'text' })

export type Text = typeof TextSchema.infer

export const TemplateSchema = type(
  type(
    type({
      'height?': type('number.integer >= -1 & number.integer <= 1080').describe(
        'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
      ),
      'settings?': type({}).describe('Settings to be passed to the component'),
      template: type('string').describe(
        "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
      ),
      type: "'template'",
      'width?': type('number.integer >= -1 & number.integer <= 1920').describe(
        'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
      ),
      '+': 'reject',
    }),
  ).and(BaseElementSchema),
)
  .and(VisualElementSchema)
  .describe('Creates an element based on the specified feature')
  .configure({ ref: 'template' })

export type Template = typeof TemplateSchema.infer

export const VoiceSchema = type(
  type(
    type({
      text: type('string').describe('The sentence or sentences to be converted to voice audio'),
      type: "'voice'",
      'voice?': type('string').describe(
        'The voice name to be used. Check <a href="/docs/tutorial/voice-elements/">available voices</a>.',
      ),
      '+': 'reject',
    }),
  ).and(BaseElementSchema),
)
  .and(AudioElementSchema)
  .describe('Creates a voice audio element from the provided text')
  .configure({ ref: 'voice' })

export type Voice = typeof VoiceSchema.infer

export const SceneSchema = type({
  'background-color?': type('string').describe(
    "A hexadecimal representation of a color or 'transparent'",
  ),
  'cache?': 'boolean',
  'comment?': type('string').describe('Used for adding your comments'),
  'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'elements?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(VideoSchema).and({ type: "'video'" })).or(
                type(ImageSchema).and({ type: "'image'" }),
              ),
            ).or(type(TextSchema).and({ type: "'text'" })),
          ).or(type(HtmlSchema).and({ type: "'html'" })),
        ).or(type(ComponentSchema).and({ type: "'component'" })),
      ).or(type(AudioSchema).and({ type: "'audio'" })),
    ).or(type(VoiceSchema).and({ type: "'voice'" })),
  ).array(),
  'transition?': type({
    'duration?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Duration of the transition in seconds'),
    'style?': type.enumerated(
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
    ),
    'type?': "'xfade'",
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'scene' })

export type Scene = typeof SceneSchema.infer

export const MovieSchema = type({
  'cache?': 'boolean',
  'comment?': type('string').describe('Used for adding your comments'),
  'draft?': type('true | false').describe(
    'Draft movies include a watermark. Check your plan how many draft and final movies you have',
  ),
  'elements?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(VideoSchema).and({ type: "'video'" })).or(
                  type(ImageSchema).and({ type: "'image'" }),
                ),
              ).or(type(TextSchema).and({ type: "'text'" })),
            ).or(type(HtmlSchema).and({ type: "'html'" })),
          ).or(type(ComponentSchema).and({ type: "'component'" })),
        ).or(type(TemplateSchema).and({ type: "'template'" })),
      ).or(type(AudioSchema).and({ type: "'audio'" })),
    ).or(type(VoiceSchema).and({ type: "'voice'" })),
  ).array(),
  'fps?': type('number.integer').describe('Frames per second'),
  'height?': 'number.integer >= 50 & number.integer <= 1080',
  'quality?': "'low' | 'medium' | 'high'",
  'resolution?':
    "'sd' | 'hd' | 'full-hd' | 'squared' | 'instagram-story' | 'instagram-feed' | 'twitter-landscape' | 'twitter-portrait'",
  scenes: type(SceneSchema).array(),
  'settings?': type({}).describe('Movie advanced settings'),
  'width?': 'number.integer >= 50 & number.integer <= 1920',
  '+': 'reject',
})
  .describe('Object defining the movie to be rendered')
  .configure({ ref: 'movie' })

export type Movie = typeof MovieSchema.infer
