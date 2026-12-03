import { Type, type Static } from 'typebox'

export const ColorSchema = Type.Object(
  {
    distance: Type.Optional(Type.Number()),
    hex: Type.Optional(Type.String()),
    hsl: Type.Optional(
      Type.Object({
        h: Type.Optional(Type.Number()),
        l: Type.Optional(Type.Number()),
        s: Type.Optional(Type.Number()),
      }),
    ),
    lab: Type.Optional(
      Type.Object({
        a: Type.Optional(Type.Number()),
        b: Type.Optional(Type.Number()),
        l: Type.Optional(Type.Number()),
      }),
    ),
    luminance: Type.Optional(Type.Number()),
    luminanceWCAG: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    requestedHex: Type.Optional(Type.String()),
    rgb: Type.Optional(
      Type.Object({
        b: Type.Optional(Type.Integer()),
        g: Type.Optional(Type.Integer()),
        r: Type.Optional(Type.Integer()),
      }),
    ),
    svg: Type.Optional(Type.String()),
    svgNamed: Type.Optional(Type.String()),
    swatchImg: Type.Optional(Type.Object({})),
  },
  { ref: 'color' },
)

export type Color = Static<typeof ColorSchema>

export const ColorBaseSchema = Type.Object(
  {
    hex: Type.Optional(Type.String()),
    hsl: Type.Optional(
      Type.Object({
        h: Type.Optional(Type.Number()),
        l: Type.Optional(Type.Number()),
        s: Type.Optional(Type.Number()),
      }),
    ),
    lab: Type.Optional(
      Type.Object({
        a: Type.Optional(Type.Number()),
        b: Type.Optional(Type.Number()),
        l: Type.Optional(Type.Number()),
      }),
    ),
    luminance: Type.Optional(Type.Number()),
    luminanceWCAG: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    rgb: Type.Optional(
      Type.Object({
        b: Type.Optional(Type.Integer()),
        g: Type.Optional(Type.Integer()),
        r: Type.Optional(Type.Integer()),
      }),
    ),
    swatchImg: Type.Optional(
      Type.Object({ svg: Type.Optional(Type.String()), svgNamed: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'colorBase' },
)

export type ColorBase = Static<typeof ColorBaseSchema>

export const ErrorSchema = Type.Object(
  { message: Type.Optional(Type.String()), status: Type.Optional(Type.String()) },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ListDescriptionSchema = Type.Object(
  {
    colorCount: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    license: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'listDescription' },
)

export type ListDescription = Static<typeof ListDescriptionSchema>

export const PossibleListsSchema = Type.Union(
  [
    Type.Literal('default'),
    Type.Literal('bestOf'),
    Type.Literal('wikipedia'),
    Type.Literal('french'),
    Type.Literal('ridgway'),
    Type.Literal('risograph'),
    Type.Literal('basic'),
    Type.Literal('chineseTraditional'),
    Type.Literal('html'),
    Type.Literal('japaneseTraditional'),
    Type.Literal('leCorbusier'),
    Type.Literal('nbsIscc'),
    Type.Literal('ntc'),
    Type.Literal('osxcrayons'),
    Type.Literal('ral'),
    Type.Literal('sanzoWadaI'),
    Type.Literal('thesaurus'),
    Type.Literal('werner'),
    Type.Literal('windows'),
    Type.Literal('x11'),
    Type.Literal('xkcd'),
  ],
  { ref: 'possibleLists' },
)

export type PossibleLists = Static<typeof PossibleListsSchema>
