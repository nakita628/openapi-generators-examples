import * as v from 'valibot'

export const CaseTypeSchema = v.picklist(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'])

export type CaseType = v.InferOutput<typeof CaseTypeSchema>

export const IdTypeSchema = v.picklist(['VAT', 'SSN'])

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const LoremTypeSchema = v.picklist(['normal', 'business'])

export type LoremType = v.InferOutput<typeof LoremTypeSchema>

export const NameTypeSchema = v.picklist(['firstname', 'surname', 'fullname'])

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const NumberValidationSchema = v.strictObject({
  country: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
  number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
})

export type NumberValidation = v.InferOutput<typeof NumberValidationSchema>

export const TextActionTypeSchema = v.picklist(['Transform', 'Replace'])

export type TextActionType = v.InferOutput<typeof TextActionTypeSchema>

export const TextDtoSchema = v.partial(v.strictObject({ text: v.nullable(v.string()) }))

export type TextDto = v.InferOutput<typeof TextDtoSchema>

export const TextTypeSchema = v.picklist(['paragraphs', 'words'])

export type TextType = v.InferOutput<typeof TextTypeSchema>
