import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ColorSchema = v.partial(
  v.object({
    distance: v.number(),
    hex: v.string(),
    hsl: v.partial(v.object({ h: v.number(), l: v.number(), s: v.number() })),
    lab: v.partial(v.object({ a: v.number(), b: v.number(), l: v.number() })),
    luminance: v.number(),
    luminanceWCAG: v.number(),
    name: v.string(),
    requestedHex: v.string(),
    rgb: v.partial(
      v.object({
        b: v.pipe(v.number(), v.integer()),
        g: v.pipe(v.number(), v.integer()),
        r: v.pipe(v.number(), v.integer()),
      }),
    ),
    svg: v.string(),
    svgNamed: v.string(),
    swatchImg: v.object({}),
  }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const ColorBaseSchema = v.partial(
  v.object({
    hex: v.string(),
    hsl: v.partial(v.object({ h: v.number(), l: v.number(), s: v.number() })),
    lab: v.partial(v.object({ a: v.number(), b: v.number(), l: v.number() })),
    luminance: v.number(),
    luminanceWCAG: v.number(),
    name: v.string(),
    rgb: v.partial(
      v.object({
        b: v.pipe(v.number(), v.integer()),
        g: v.pipe(v.number(), v.integer()),
        r: v.pipe(v.number(), v.integer()),
      }),
    ),
    swatchImg: v.partial(v.object({ svg: v.string(), svgNamed: v.string() })),
  }),
)

export type ColorBase = v.InferOutput<typeof ColorBaseSchema>

export const ErrorSchema = v.partial(v.object({ message: v.string(), status: v.string() }))

export type Error = v.InferOutput<typeof ErrorSchema>

export const ListDescriptionSchema = v.partial(
  v.object({
    colorCount: v.pipe(v.number(), v.integer()),
    description: v.string(),
    key: v.string(),
    license: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type ListDescription = v.InferOutput<typeof ListDescriptionSchema>

export const PossibleListsSchema = v.picklist([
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

export type PossibleLists = v.InferOutput<typeof PossibleListsSchema>

export const getHandler = defineHandler({
  query: v.partial(
    v.object({
      list: PossibleListsSchema,
      values: v.string(),
      noduplicates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })),
})

export const getListsIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      listDescriptions: v.partial(
        v.object({
          basic: ListDescriptionSchema,
          bestOf: ListDescriptionSchema,
          chineseTraditional: ListDescriptionSchema,
          default: ListDescriptionSchema,
          french: ListDescriptionSchema,
          html: ListDescriptionSchema,
          japaneseTraditional: ListDescriptionSchema,
          leCorbusier: ListDescriptionSchema,
          nbsIscc: ListDescriptionSchema,
          ntc: ListDescriptionSchema,
          osxcrayons: ListDescriptionSchema,
          ral: ListDescriptionSchema,
          ridgway: ListDescriptionSchema,
          risograph: ListDescriptionSchema,
          sanzoWadaI: ListDescriptionSchema,
          thesaurus: ListDescriptionSchema,
          werner: ListDescriptionSchema,
          wikipedia: ListDescriptionSchema,
          windows: ListDescriptionSchema,
          x11: ListDescriptionSchema,
          xkcd: ListDescriptionSchema,
        }),
      ),
      localAvailableColorNameLists: v.array(v.string()),
    }),
  ),
})

export const getNamesIndexHandler = defineHandler({
  query: v.object({ name: v.string(), list: v.optional(PossibleListsSchema) }),
  response: v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })),
})

export const getSwatchIndexHandler = defineHandler({
  query: v.object({ color: v.string(), name: v.optional(v.string()) }),
})
