import { Type, type Static } from 'typebox'

export const CaseTypeSchema = Type.Union(
  [
    Type.Literal('LowerCase'),
    Type.Literal('UpperCase'),
    Type.Literal('SentenceCase'),
    Type.Literal('TitleCase'),
  ],
  { ref: 'CaseType' },
)

export type CaseType = Static<typeof CaseTypeSchema>

export const IdTypeSchema = Type.Union([Type.Literal('VAT'), Type.Literal('SSN')], {
  ref: 'IdType',
})

export type IdType = Static<typeof IdTypeSchema>

export const LoremTypeSchema = Type.Union([Type.Literal('normal'), Type.Literal('business')], {
  ref: 'LoremType',
})

export type LoremType = Static<typeof LoremTypeSchema>

export const NameTypeSchema = Type.Union(
  [Type.Literal('firstname'), Type.Literal('surname'), Type.Literal('fullname')],
  { ref: 'NameType' },
)

export type NameType = Static<typeof NameTypeSchema>

export const NumberValidationSchema = Type.Object(
  {
    country: Type.String({ minLength: 1, maxLength: 2 }),
    number: Type.String({ minLength: 1, maxLength: 100 }),
  },
  { ref: 'NumberValidation', additionalProperties: false },
)

export type NumberValidation = Static<typeof NumberValidationSchema>

export const TextActionTypeSchema = Type.Union(
  [Type.Literal('Transform'), Type.Literal('Replace')],
  { ref: 'TextActionType' },
)

export type TextActionType = Static<typeof TextActionTypeSchema>

export const TextDtoSchema = Type.Object(
  { text: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'TextDto', additionalProperties: false },
)

export type TextDto = Static<typeof TextDtoSchema>

export const TextTypeSchema = Type.Union([Type.Literal('paragraphs'), Type.Literal('words')], {
  ref: 'TextType',
})

export type TextType = Static<typeof TextTypeSchema>
