import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ColorSchema = type({
  'distance?': 'number',
  'hex?': 'string',
  'hsl?': type({ 'h?': 'number', 'l?': 'number', 's?': 'number' }),
  'lab?': type({ 'a?': 'number', 'b?': 'number', 'l?': 'number' }),
  'luminance?': 'number',
  'luminanceWCAG?': 'number',
  'name?': 'string',
  'requestedHex?': 'string',
  'rgb?': type({ 'b?': 'number.integer', 'g?': 'number.integer', 'r?': 'number.integer' }),
  'svg?': 'string',
  'svgNamed?': 'string',
  'swatchImg?': type({}),
})

export type Color = typeof ColorSchema.infer

export const ColorBaseSchema = type({
  'hex?': 'string',
  'hsl?': type({ 'h?': 'number', 'l?': 'number', 's?': 'number' }),
  'lab?': type({ 'a?': 'number', 'b?': 'number', 'l?': 'number' }),
  'luminance?': 'number',
  'luminanceWCAG?': 'number',
  'name?': 'string',
  'rgb?': type({ 'b?': 'number.integer', 'g?': 'number.integer', 'r?': 'number.integer' }),
  'swatchImg?': type({ 'svg?': 'string', 'svgNamed?': 'string' }),
})

export type ColorBase = typeof ColorBaseSchema.infer

export const ErrorSchema = type({ 'message?': 'string', 'status?': 'string' })

export type Error = typeof ErrorSchema.infer

export const ListDescriptionSchema = type({
  'colorCount?': 'number.integer',
  'description?': 'string',
  'key?': 'string',
  'license?': 'string',
  'source?': 'string',
  'title?': 'string',
  'url?': 'string',
})

export type ListDescription = typeof ListDescriptionSchema.infer

export const PossibleListsSchema = type.enumerated(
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
)

export type PossibleLists = typeof PossibleListsSchema.infer

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      'list?': PossibleListsSchema,
      'values?': 'string',
      'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' })[
      '~standard'
    ],
  },
})

export const getListsIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'listDescriptions?': type({
        'basic?': ListDescriptionSchema,
        'bestOf?': ListDescriptionSchema,
        'chineseTraditional?': ListDescriptionSchema,
        'default?': ListDescriptionSchema,
        'french?': ListDescriptionSchema,
        'html?': ListDescriptionSchema,
        'japaneseTraditional?': ListDescriptionSchema,
        'leCorbusier?': ListDescriptionSchema,
        'nbsIscc?': ListDescriptionSchema,
        'ntc?': ListDescriptionSchema,
        'osxcrayons?': ListDescriptionSchema,
        'ral?': ListDescriptionSchema,
        'ridgway?': ListDescriptionSchema,
        'risograph?': ListDescriptionSchema,
        'sanzoWadaI?': ListDescriptionSchema,
        'thesaurus?': ListDescriptionSchema,
        'werner?': ListDescriptionSchema,
        'wikipedia?': ListDescriptionSchema,
        'windows?': ListDescriptionSchema,
        'x11?': ListDescriptionSchema,
        'xkcd?': ListDescriptionSchema,
      }),
      'localAvailableColorNameLists?': 'string[]',
    })['~standard'],
  },
})

export const getNamesIndexHandler = defineHandler({
  query: { '~standard': type({ name: 'string', 'list?': PossibleListsSchema })['~standard'] },
  response: {
    '~standard': type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' })[
      '~standard'
    ],
  },
})

export const getSwatchIndexHandler = defineHandler({
  query: { '~standard': type({ color: 'string', 'name?': 'string' })['~standard'] },
})
