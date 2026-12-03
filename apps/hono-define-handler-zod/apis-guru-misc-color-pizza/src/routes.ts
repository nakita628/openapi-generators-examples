import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ColorSchema = z.object({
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
    .object({ b: z.int().exactOptional(), g: z.int().exactOptional(), r: z.int().exactOptional() })
    .exactOptional(),
  svg: z.string().exactOptional(),
  svgNamed: z.string().exactOptional(),
  swatchImg: z.object({}).exactOptional(),
})

export type Color = z.infer<typeof ColorSchema>

export const ColorBaseSchema = z.object({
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
    .object({ b: z.int().exactOptional(), g: z.int().exactOptional(), r: z.int().exactOptional() })
    .exactOptional(),
  swatchImg: z
    .object({ svg: z.string().exactOptional(), svgNamed: z.string().exactOptional() })
    .exactOptional(),
})

export type ColorBase = z.infer<typeof ColorBaseSchema>

export const ErrorSchema = z.object({
  message: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ListDescriptionSchema = z.object({
  colorCount: z.int().exactOptional(),
  description: z.string().exactOptional(),
  key: z.string().exactOptional(),
  license: z.string().exactOptional(),
  source: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ListDescription = z.infer<typeof ListDescriptionSchema>

export const PossibleListsSchema = z.enum([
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

export type PossibleLists = z.infer<typeof PossibleListsSchema>

export const getHandler = defineHandler({
  query: z.object({
    list: PossibleListsSchema.exactOptional(),
    values: z.string().exactOptional(),
    noduplicates: z.stringbool().exactOptional(),
  }),
  response: z.object({
    colors: z.array(ColorSchema).exactOptional(),
    paletteTitle: z.string().exactOptional(),
  }),
})

export const getListsIndexHandler = defineHandler({
  response: z.object({
    listDescriptions: z
      .object({
        basic: ListDescriptionSchema.exactOptional(),
        bestOf: ListDescriptionSchema.exactOptional(),
        chineseTraditional: ListDescriptionSchema.exactOptional(),
        default: ListDescriptionSchema.exactOptional(),
        french: ListDescriptionSchema.exactOptional(),
        html: ListDescriptionSchema.exactOptional(),
        japaneseTraditional: ListDescriptionSchema.exactOptional(),
        leCorbusier: ListDescriptionSchema.exactOptional(),
        nbsIscc: ListDescriptionSchema.exactOptional(),
        ntc: ListDescriptionSchema.exactOptional(),
        osxcrayons: ListDescriptionSchema.exactOptional(),
        ral: ListDescriptionSchema.exactOptional(),
        ridgway: ListDescriptionSchema.exactOptional(),
        risograph: ListDescriptionSchema.exactOptional(),
        sanzoWadaI: ListDescriptionSchema.exactOptional(),
        thesaurus: ListDescriptionSchema.exactOptional(),
        werner: ListDescriptionSchema.exactOptional(),
        wikipedia: ListDescriptionSchema.exactOptional(),
        windows: ListDescriptionSchema.exactOptional(),
        x11: ListDescriptionSchema.exactOptional(),
        xkcd: ListDescriptionSchema.exactOptional(),
      })
      .exactOptional(),
    localAvailableColorNameLists: z.array(z.string()).exactOptional(),
  }),
})

export const getNamesIndexHandler = defineHandler({
  query: z.object({ name: z.string(), list: PossibleListsSchema.exactOptional() }),
  response: z.object({
    colors: z.array(ColorSchema).exactOptional(),
    paletteTitle: z.string().exactOptional(),
  }),
})

export const getSwatchIndexHandler = defineHandler({
  query: z.object({ color: z.string(), name: z.string().exactOptional() }),
})
