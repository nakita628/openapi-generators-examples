import { Schema } from 'effect'

export const CaseTypeSchema = Schema.Literals([
  'LowerCase',
  'UpperCase',
  'SentenceCase',
  'TitleCase',
]).annotate({ identifier: 'CaseType' })

export type CaseType = Schema.Schema.Type<typeof CaseTypeSchema>

export const IdTypeSchema = Schema.Literals(['VAT', 'SSN']).annotate({ identifier: 'IdType' })

export type IdType = Schema.Schema.Type<typeof IdTypeSchema>

export const LoremTypeSchema = Schema.Literals(['normal', 'business']).annotate({
  identifier: 'LoremType',
})

export type LoremType = Schema.Schema.Type<typeof LoremTypeSchema>

export const NameTypeSchema = Schema.Literals(['firstname', 'surname', 'fullname']).annotate({
  identifier: 'NameType',
})

export type NameType = Schema.Schema.Type<typeof NameTypeSchema>

export const NumberValidationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['country', 'number'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NumberValidation' })

export type NumberValidation = Schema.Schema.Type<typeof NumberValidationSchema>

export const TextActionTypeSchema = Schema.Literals(['Transform', 'Replace']).annotate({
  identifier: 'TextActionType',
})

export type TextActionType = Schema.Schema.Type<typeof TextActionTypeSchema>

export const TextDtoSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))
  .annotate({ identifier: 'TextDto' })

export type TextDto = Schema.Schema.Type<typeof TextDtoSchema>

export const TextTypeSchema = Schema.Literals(['paragraphs', 'words']).annotate({
  identifier: 'TextType',
})

export type TextType = Schema.Schema.Type<typeof TextTypeSchema>
