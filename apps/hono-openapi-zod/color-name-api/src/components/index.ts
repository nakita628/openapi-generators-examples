import * as z from 'zod'

export const ListDescriptionSchema = z
  .object({
    title: z.string().meta({ description: 'The title of the color name list' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the color name list' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'API endpoint to get the colors of the list' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'URL to the source of the color name list' })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Reference key of the color name list in the API' })
      .exactOptional(),
    license: z
      .string()
      .meta({ description: 'License of the given color name list' })
      .exactOptional(),
    colorCount: z.int().meta({ description: 'Amount of colors in the list' }).exactOptional(),
  })
  .meta({ ref: 'listDescription' })

export type ListDescription = z.infer<typeof ListDescriptionSchema>

export const ColorBasicSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({ description: 'Name of the closest color relative to the hex value provided' }),
    hex: z
      .string()
      .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
      .meta({ description: 'Hex value of the color (can differ from the requested hex value)' }),
    rgb: z
      .object({
        r: z.int().min(0).max(255),
        g: z.int().min(0).max(255),
        b: z.int().min(0).max(255),
      })
      .meta({ description: 'RGB values' }),
    hsl: z
      .object({
        h: z.number().min(0).max(360),
        s: z.number().min(0).max(100),
        l: z.number().min(0).max(100),
      })
      .meta({
        description:
          'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
      }),
    lab: z
      .object({
        l: z.number().min(0).max(100),
        a: z.number().min(-128).max(127),
        b: z.number().min(-128).max(127),
      })
      .meta({ description: 'LAB values' }),
    luminance: z.number().min(0).meta({ description: 'Luminance value' }),
    luminanceWCAG: z.number().min(0).meta({ description: 'Luminance value according to WCAG' }),
    bestContrast: z
      .enum(['black', 'white'])
      .meta({
        description: "The best contrasting color ('black' or 'white') for text on this color",
      })
      .exactOptional(),
    tagline: z
      .string()
      .meta({
        description:
          'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
        examples: ['Dark ocean depths where the siren songs are all minor keys.'],
      })
      .exactOptional(),
    swatchImg: z
      .object({
        svgNamed: z
          .url()
          .meta({ description: 'URL to SVG representation of the color with the name' }),
        svg: z
          .url()
          .meta({ description: 'URL to SVG representation of the color without the name' }),
      })
      .meta({ description: 'SVG representation of the color' }),
  })
  .meta({ ref: 'colorBasic' })

export type ColorBasic = z.infer<typeof ColorBasicSchema>

export const ColorDescriptionSchema = z
  .object({
    nouns: z
      .array(z.string())
      .meta({ description: 'Color names, best fit first', examples: [['blue', 'navy']] }),
    adjectives: z
      .array(z.string())
      .meta({
        description: 'Adjectives, the best fit first; the rest are not ranked',
        examples: [['deep', 'rich', 'dark', 'dim', 'somber']],
      }),
    meanings: z
      .array(z.string())
      .meta({
        description: 'Symbolic associations',
        examples: [['trust', 'responsibility', 'honesty']],
      }),
    effects: z
      .array(z.string())
      .meta({
        description: 'Perceptual or behavioral effects',
        examples: [['calm', 'reassure', 'signal authority']],
      }),
    usage: z
      .array(z.string())
      .meta({
        description: 'Contexts, industries and themes the color fits',
        examples: [['security', 'finance', 'technology']],
      }),
    temperature: z
      .object({
        value: z.number().meta({ description: 'Temperature in Kelvin', examples: [10000] }),
        descriptive: z.array(z.string()).meta({ examples: [['very cool']] }),
      })
      .meta({ description: 'The closest correlated color temperature' }),
  })
  .meta({
    description:
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
  })
  .meta({ ref: 'colorDescription' })

export type ColorDescription = z.infer<typeof ColorDescriptionSchema>

export const ColorExtensionSchema = z
  .object({
    requestedHex: z.string().meta({ description: 'The hex value that was requested by the user' }),
    distance: z
      .number()
      .meta({
        description:
          'The distance between the requested hex value and the closest color (0 = exact match)',
      }),
    description: ColorDescriptionSchema.exactOptional(),
  })
  .meta({ ref: 'colorExtension' })

export type ColorExtension = z.infer<typeof ColorExtensionSchema>

export const ColorSchema = z
  .intersection(ColorBasicSchema, ColorExtensionSchema)
  .meta({ ref: 'color' })

export type Color = z.infer<typeof ColorSchema>

export const PossibleListsSchema = z
  .enum([
    'default',
    'bestOf',
    'short',
    'wikipedia',
    'french',
    'spanish',
    'german',
    'ridgway',
    'risograph',
    'basic',
    'chineseTraditional',
    'html',
    'japaneseTraditional',
    'leCorbusier',
    'nbsIscc',
    'ntc',
    'osxcrayons',
    'ral',
    'sanzoWadaI',
    'thesaurus',
    'werner',
    'windows',
    'x11',
    'xkcd',
  ])
  .meta({ description: 'Predefined color lists. Names are case-sensitive.' })
  .meta({ ref: 'possibleLists' })

export type PossibleLists = z.infer<typeof PossibleListsSchema>

export const SocketColorResponseSchema = z
  .object({
    paletteTitle: z.string().exactOptional(),
    list: PossibleListsSchema.exactOptional(),
    colors: z.array(ColorBasicSchema).exactOptional(),
  })
  .meta({ ref: 'socketColorResponse' })

export type SocketColorResponse = z.infer<typeof SocketColorResponseSchema>

export const ErrorSchema = z
  .object({
    error: z
      .object({ status: z.number().exactOptional(), message: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ examples: [{ error: { status: 404, message: 'Not Found' } }] })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>
