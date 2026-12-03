import * as z from 'zod'

export const ColorSchema = z
  .object({
    distance: z.number().exactOptional(),
    hex: z.string().exactOptional(),
    hsl: z
      .object({
        h: z.number().exactOptional(),
        l: z.number().exactOptional(),
        s: z.number().exactOptional(),
      })
      .exactOptional(),
    lab: z
      .object({
        a: z.number().exactOptional(),
        b: z.number().exactOptional(),
        l: z.number().exactOptional(),
      })
      .exactOptional(),
    luminance: z.number().exactOptional(),
    luminanceWCAG: z.number().exactOptional(),
    name: z.string().exactOptional(),
    requestedHex: z.string().exactOptional(),
    rgb: z
      .object({
        b: z.int().exactOptional(),
        g: z.int().exactOptional(),
        r: z.int().exactOptional(),
      })
      .exactOptional(),
    svg: z.string().exactOptional(),
    svgNamed: z.string().exactOptional(),
    swatchImg: z.object({}).exactOptional(),
  })
  .meta({ ref: 'color' })

export type Color = z.infer<typeof ColorSchema>

export const ColorBaseSchema = z
  .object({
    hex: z.string().exactOptional(),
    hsl: z
      .object({
        h: z.number().exactOptional(),
        l: z.number().exactOptional(),
        s: z.number().exactOptional(),
      })
      .exactOptional(),
    lab: z
      .object({
        a: z.number().exactOptional(),
        b: z.number().exactOptional(),
        l: z.number().exactOptional(),
      })
      .exactOptional(),
    luminance: z.number().exactOptional(),
    luminanceWCAG: z.number().exactOptional(),
    name: z.string().exactOptional(),
    rgb: z
      .object({
        b: z.int().exactOptional(),
        g: z.int().exactOptional(),
        r: z.int().exactOptional(),
      })
      .exactOptional(),
    swatchImg: z
      .object({ svg: z.string().exactOptional(), svgNamed: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'colorBase' })

export type ColorBase = z.infer<typeof ColorBaseSchema>

export const ErrorSchema = z
  .object({ message: z.string().exactOptional(), status: z.string().exactOptional() })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ListDescriptionSchema = z
  .object({
    colorCount: z.int().exactOptional(),
    description: z.string().exactOptional(),
    key: z.string().exactOptional(),
    license: z.string().exactOptional(),
    source: z.string().exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'listDescription' })

export type ListDescription = z.infer<typeof ListDescriptionSchema>

export const PossibleListsSchema = z
  .enum([
    'default',
    'bestOf',
    'wikipedia',
    'french',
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
  .meta({ ref: 'possibleLists' })

export type PossibleLists = z.infer<typeof PossibleListsSchema>
