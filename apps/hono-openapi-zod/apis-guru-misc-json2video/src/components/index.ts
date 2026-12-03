import * as z from 'zod'

export const AudioElementSchema = z
  .strictObject({
    muted: z.boolean().default(false).meta({ description: 'Mutes the audio' }).exactOptional(),
    volume: z.number().min(0).max(10).default(5).exactOptional(),
  })
  .meta({ ref: 'AudioElement' })

export type AudioElement = z.infer<typeof AudioElementSchema>

export const BaseElementSchema = z
  .strictObject({
    cache: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Element's cache policy. When true, the cached version (if exists) is used. When false, the assets is downloaded.",
        examples: [false],
      })
      .exactOptional(),
    comment: z.string().meta({ description: 'Used for adding your comments' }).exactOptional(),
    duration: z
      .float32()
      .default(-1)
      .meta({
        description:
          "Element's duration in seconds. A value of -1 auto calculates the duration based on the asset intrinsic length or the scene duration.",
        examples: [7.3],
      })
      .exactOptional(),
    'extra-time': z
      .float32()
      .default(0)
      .meta({ description: "Element's time span added after the playback.", examples: [0.5] })
      .exactOptional(),
    'fade-in': z
      .float32()
      .min(0)
      .meta({ description: 'Adds a fade in effect to the element. Value in seconds.' })
      .exactOptional(),
    'fade-out': z
      .float32()
      .min(0)
      .meta({ description: 'Adds a fade out effect to the element. Value in seconds.' })
      .exactOptional(),
    start: z
      .float32()
      .default(0)
      .meta({
        description:
          "Element's starting time in seconds relative to the container scene or the movie if the element is in the Movie's elements array.",
      })
      .exactOptional(),
    'z-index': z
      .number()
      .default(0)
      .meta({
        description:
          "Element's z-index. Use this property to reorganize the layering of the elements like in HTML",
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ ref: 'BaseElement' })

export type BaseElement = z.infer<typeof BaseElementSchema>

export const CapturePropertySchema = z
  .strictObject({
    capture: z
      .strictObject({
        duration: z
          .float32()
          .min(0)
          .max(10)
          .default(0)
          .meta({ description: 'Screen recording duration in seconds. Use 0 to take a screenshot' })
          .exactOptional(),
        height: z.int().min(50).max(1080).default(360).meta({ description: 'Viewport height' }),
        width: z.int().min(50).max(1920).default(640).meta({ description: 'Viewport width' }),
      })
      .meta({ description: 'Browser capture settings' })
      .exactOptional(),
  })
  .meta({ ref: 'CaptureProperty' })

export type CaptureProperty = z.infer<typeof CapturePropertySchema>

export const VisualElementSchema = z
  .strictObject({
    'chroma-key': z
      .object({
        color: z
          .string()
          .meta({
            description: 'Set the color for which alpha will be set to 0 (full transparency)',
            examples: ['#00b140'],
          }),
        tolerance: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({
            description:
              'Makes the selection more or less sensitive to changes in color. A value of 1 will select only the provided color. A value of 100 will select all colors, so the full canvas',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Allows to define a color (or a range of colors) that will be converted to transparent',
      })
      .exactOptional(),
    crop: z
      .strictObject({
        height: z.int().meta({ description: 'Sets the height of the croping' }),
        width: z.int().meta({ description: 'Sets the width of the croping' }),
        x: z
          .int()
          .default(0)
          .meta({ description: 'Sets the left point of croping' })
          .exactOptional(),
        y: z
          .int()
          .default(0)
          .meta({ description: 'Sets the top point of croping' })
          .exactOptional(),
      })
      .meta({ description: 'Crops the element' })
      .exactOptional(),
    pan: z
      .enum([
        'left',
        'top',
        'right',
        'bottom',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ])
      .meta({
        description:
          'Pans the element to the specified direction. If <code>zoom</code> property is not specified, the effect is a non-zooming pan',
      })
      .exactOptional(),
    position: z
      .enum(['top-left', 'top-right', 'bottom-right', 'bottom-left', 'center-center', 'custom'])
      .default('custom')
      .meta({
        description:
          "Sets the element position in the scene. A value of 'custom' sets a custom position based on the provided 'x' and 'y' properties",
      })
      .exactOptional(),
    rotate: z
      .strictObject({
        angle: z
          .number()
          .min(-360)
          .max(360)
          .default(0)
          .meta({ description: 'Sets the angle of rotation' }),
        speed: z
          .number()
          .min(0)
          .default(0)
          .meta({
            description:
              'Sets the time it takes to rotate the provided angle. A zero value means no movement',
          })
          .exactOptional(),
      })
      .exactOptional(),
    scale: z
      .strictObject({
        height: z
          .int()
          .min(-1)
          .default(-1)
          .meta({ description: 'Sets the height for scaling the element' })
          .exactOptional(),
        width: z
          .int()
          .min(-1)
          .default(-1)
          .meta({ description: 'Sets the width for scaling the element' })
          .exactOptional(),
      })
      .exactOptional(),
    x: z
      .number()
      .default(0)
      .meta({
        description:
          'Sets the horizontal position of the element in the scene. The value <code>0</code> is on the left side',
      })
      .exactOptional(),
    y: z
      .number()
      .default(0)
      .meta({
        description:
          'Sets the vertical position of the element in the scene. The value <code>0</code> is on the top side',
      })
      .exactOptional(),
    zoom: z
      .int()
      .min(-100)
      .max(100)
      .meta({
        description:
          'Zooms the element with the specified level percentage. Positive values zoom in, negative values zoom out, zero does not zoom. Zoom can be combined with the <code>pan</code> property to set the focus point of the zooming',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VisualElement' })

export type VisualElement = z.infer<typeof VisualElementSchema>

export const AudioSchema = z
  .intersection(
    z.intersection(
      z.strictObject({ src: z.url().exactOptional(), type: z.literal('audio').exactOptional() }),
      BaseElementSchema,
    ),
    AudioElementSchema,
  )
  .meta({ ref: 'audio' })

export type Audio = z.infer<typeof AudioSchema>

export const ComponentSchema = z
  .intersection(
    z.intersection(
      z.strictObject({
        component: z
          .string()
          .meta({
            description:
              "ID of the Component element. Check all available components in the <a href='https://json2video.com/docs/resources/basic/'>library</a>",
            examples: ['basic/001'],
          }),
        height: z
          .int()
          .min(-1)
          .max(1080)
          .default(-1)
          .meta({
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
          })
          .exactOptional(),
        settings: z
          .object({})
          .meta({ description: 'Settings to be passed to the component' })
          .exactOptional(),
        type: z.literal('component'),
        width: z
          .int()
          .min(-1)
          .max(1920)
          .default(-1)
          .meta({
            description:
              'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
          })
          .exactOptional(),
      }),
      BaseElementSchema,
    ),
    VisualElementSchema,
  )
  .meta({ description: 'Creates an element based on the specified feature' })
  .meta({ ref: 'component' })

export type Component = z.infer<typeof ComponentSchema>

export const HtmlSchema = z
  .intersection(
    z.intersection(
      z.strictObject({
        height: z
          .int()
          .min(-1)
          .max(1080)
          .default(-1)
          .meta({
            description:
              'Desired text element height. A value of <code>-1</code> means inherits scenes or movie height',
          })
          .exactOptional(),
        html: z
          .string()
          .meta({
            description: 'HTML snippet to render. Compatible with HTML5, CSS3 and Javascript',
            examples: ['&lt;h1&gt;Hello world&lt;/h1&gt;'],
          }),
        tailwindcss: z
          .boolean()
          .default(false)
          .meta({
            description: 'Enables usage of TailwindCSS for the HTML snippet',
            examples: [true],
          })
          .exactOptional(),
        type: z.literal('html'),
        width: z
          .int()
          .min(-1)
          .max(1920)
          .default(-1)
          .meta({
            description:
              'Desired text element width. A value of <code>-1</code> means inherits scenes or movie width',
          })
          .exactOptional(),
      }),
      BaseElementSchema,
    ),
    VisualElementSchema,
  )
  .meta({ description: 'Creates a video recording or a screenshot of the provided HTML snippet' })
  .meta({ ref: 'html' })

export type Html = z.infer<typeof HtmlSchema>

export const ImageSchema = z
  .intersection(
    z.strictObject({ src: z.url().exactOptional(), type: z.literal('image').exactOptional() }),
    VisualElementSchema,
  )
  .meta({ ref: 'image' })

export type Image = z.infer<typeof ImageSchema>

export const VideoSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.strictObject({
            src: z
              .url()
              .meta({
                description:
                  'URL to the asset file. Videos can be in MP4, MKV, MOV but MP4 is recommended.',
              })
              .exactOptional(),
            type: z.literal('video'),
          }),
          BaseElementSchema,
        ),
        VisualElementSchema,
      ),
      z.strictObject({
        loop: z
          .int()
          .min(-1)
          .meta({
            description:
              'Sets the number of loops the video to play. Use -1 for an infinite loop. The default value of 1 plays the video just once.',
            examples: [-1],
          })
          .exactOptional(),
      }),
    ),
    AudioElementSchema,
  )
  .meta({ ref: 'video' })

export type Video = z.infer<typeof VideoSchema>

export const TextSchema = z
  .intersection(
    z.intersection(
      z.strictObject({
        height: z
          .int()
          .min(-1)
          .max(1080)
          .default(-1)
          .meta({
            description:
              'Desired text element height, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie height',
          })
          .exactOptional(),
        settings: z
          .object({})
          .default({})
          .meta({
            description:
              'Text formatting settings. In general, these are CSS properties such as <code>font-size</code>, <code>colour</code> or <code>font-weight</code>. See the styles to confirm which properties are available.',
            examples: [{ color: '#FF0000', 'font-size': '60px' }],
          })
          .exactOptional(),
        style: z
          .string()
          .default('001')
          .meta({
            description:
              "Style of the text element. Check all available text style at <a href='https://json2video.com/docs/resources/text/'>https://json2video.com/resources/text/</a>",
            examples: ['003'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'Text to be printed. The text string does not accept HTML formatting.',
            examples: ['Lorem ipsum dolor sit amet'],
          }),
        type: z.literal('text'),
        width: z
          .int()
          .min(-1)
          .max(1920)
          .default(-1)
          .meta({
            description:
              'Desired text element width, but can be overriden by the style defaults. A value of <code>-1</code> means inherits scenes or movie width',
          })
          .exactOptional(),
      }),
      BaseElementSchema,
    ),
    VisualElementSchema,
  )
  .meta({ description: 'Creates a text element of a given style' })
  .meta({ ref: 'text' })

export type Text = z.infer<typeof TextSchema>

export const TemplateSchema = z
  .intersection(
    z.intersection(
      z.strictObject({
        height: z
          .int()
          .min(-1)
          .max(1080)
          .default(-1)
          .meta({
            description:
              'Desired text element height, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie height',
          })
          .exactOptional(),
        settings: z
          .object({})
          .meta({ description: 'Settings to be passed to the component' })
          .exactOptional(),
        template: z
          .string()
          .meta({
            description:
              "ID of the Component element. Check all available components at <a href='https://json2video.com/docs/resources/basic/'>https://json2video.com/docs/resources/basic/</a>",
            examples: ['basic/001'],
          }),
        type: z.literal('template'),
        width: z
          .int()
          .min(-1)
          .max(1920)
          .default(-1)
          .meta({
            description:
              'Desired text element width, but can be overriden by the component defaults. A value of <code>-1</code> means inherits scenes or movie width',
          })
          .exactOptional(),
      }),
      BaseElementSchema,
    ),
    VisualElementSchema,
  )
  .meta({ description: 'Creates an element based on the specified feature' })
  .meta({ ref: 'template' })

export type Template = z.infer<typeof TemplateSchema>

export const VoiceSchema = z
  .intersection(
    z.intersection(
      z.strictObject({
        text: z
          .string()
          .meta({ description: 'The sentence or sentences to be converted to voice audio' }),
        type: z.literal('voice'),
        voice: z
          .string()
          .default('en-GB-LibbyNeural')
          .meta({
            description:
              'The voice name to be used. Check <a href="/docs/tutorial/voice-elements/">available voices</a>.',
          })
          .exactOptional(),
      }),
      BaseElementSchema,
    ),
    AudioElementSchema,
  )
  .meta({ description: 'Creates a voice audio element from the provided text' })
  .meta({ ref: 'voice' })

export type Voice = z.infer<typeof VoiceSchema>

export const SceneSchema = z
  .strictObject({
    'background-color': z
      .string()
      .default('#000000')
      .meta({
        description: "A hexadecimal representation of a color or 'transparent'",
        examples: ['#FF0000'],
      })
      .exactOptional(),
    cache: z.boolean().default(true).exactOptional(),
    comment: z.string().meta({ description: 'Used for adding your comments' }).exactOptional(),
    duration: z.float32().default(-1).exactOptional(),
    elements: z
      .array(
        z.xor([
          z.intersection(VideoSchema, z.object({ type: z.literal('video') })),
          z.intersection(ImageSchema, z.object({ type: z.literal('image') })),
          z.intersection(TextSchema, z.object({ type: z.literal('text') })),
          z.intersection(HtmlSchema, z.object({ type: z.literal('html') })),
          z.intersection(ComponentSchema, z.object({ type: z.literal('component') })),
          z.intersection(AudioSchema, z.object({ type: z.literal('audio') })),
          z.intersection(VoiceSchema, z.object({ type: z.literal('voice') })),
        ]),
      )
      .exactOptional(),
    transition: z
      .strictObject({
        duration: z
          .float32()
          .meta({ description: 'Duration of the transition in seconds', examples: [1.5] })
          .exactOptional(),
        style: z
          .enum([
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
          ])
          .default('fade')
          .meta({ examples: ['circleopen'] })
          .exactOptional(),
        type: z.literal('xfade').default('xfade').exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'scene' })

export type Scene = z.infer<typeof SceneSchema>

export const MovieSchema = z
  .strictObject({
    cache: z.boolean().default(true).exactOptional(),
    comment: z.string().meta({ description: 'Used for adding your comments' }).exactOptional(),
    draft: z
      .union([z.literal(true), z.literal(false)])
      .default(true)
      .meta({
        description:
          'Draft movies include a watermark. Check your plan how many draft and final movies you have',
      })
      .exactOptional(),
    elements: z
      .array(
        z.xor([
          z.intersection(VideoSchema, z.object({ type: z.literal('video') })),
          z.intersection(ImageSchema, z.object({ type: z.literal('image') })),
          z.intersection(TextSchema, z.object({ type: z.literal('text') })),
          z.intersection(HtmlSchema, z.object({ type: z.literal('html') })),
          z.intersection(ComponentSchema, z.object({ type: z.literal('component') })),
          z.intersection(TemplateSchema, z.object({ type: z.literal('template') })),
          z.intersection(AudioSchema, z.object({ type: z.literal('audio') })),
          z.intersection(VoiceSchema, z.object({ type: z.literal('voice') })),
        ]),
      )
      .exactOptional(),
    fps: z.int().default(25).meta({ description: 'Frames per second' }).exactOptional(),
    height: z
      .int()
      .min(50)
      .max(1080)
      .default(360)
      .meta({ examples: [360] })
      .exactOptional(),
    quality: z.enum(['low', 'medium', 'high']).default('high').exactOptional(),
    resolution: z
      .enum([
        'sd',
        'hd',
        'full-hd',
        'squared',
        'instagram-story',
        'instagram-feed',
        'twitter-landscape',
        'twitter-portrait',
      ])
      .exactOptional(),
    scenes: z.array(SceneSchema),
    settings: z
      .object({})
      .default({})
      .meta({ description: 'Movie advanced settings' })
      .exactOptional(),
    width: z
      .int()
      .min(50)
      .max(1920)
      .default(640)
      .meta({ examples: [640] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'movie' })

export type Movie = z.infer<typeof MovieSchema>
