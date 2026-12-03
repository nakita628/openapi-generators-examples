import * as v from 'valibot'

export const CaseTypeSchema = v.pipe(
  v.picklist(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase']),
  v.metadata({ ref: 'CaseType' }),
)

export type CaseType = v.InferOutput<typeof CaseTypeSchema>

export const IdTypeSchema = v.pipe(v.picklist(['VAT', 'SSN']), v.metadata({ ref: 'IdType' }))

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const LoremTypeSchema = v.pipe(
  v.picklist(['normal', 'business']),
  v.metadata({ ref: 'LoremType' }),
)

export type LoremType = v.InferOutput<typeof LoremTypeSchema>

export const NameTypeSchema = v.pipe(
  v.picklist(['firstname', 'surname', 'fullname']),
  v.metadata({ ref: 'NameType' }),
)

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const NumberValidationSchema = v.pipe(
  v.strictObject({
    country: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
    number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'NumberValidation' }),
)

export type NumberValidation = v.InferOutput<typeof NumberValidationSchema>

export const TextActionTypeSchema = v.pipe(
  v.picklist(['Transform', 'Replace']),
  v.metadata({ ref: 'TextActionType' }),
)

export type TextActionType = v.InferOutput<typeof TextActionTypeSchema>

export const TextDtoSchema = v.pipe(
  v.partial(v.strictObject({ text: v.nullable(v.string()) })),
  v.metadata({ ref: 'TextDto' }),
)

export type TextDto = v.InferOutput<typeof TextDtoSchema>

export const TextTypeSchema = v.pipe(
  v.picklist(['paragraphs', 'words']),
  v.metadata({ ref: 'TextType' }),
)

export type TextType = v.InferOutput<typeof TextTypeSchema>
