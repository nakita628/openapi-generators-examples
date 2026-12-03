import * as z from 'zod'

export const CaseTypeSchema = z.enum(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'])

export type CaseType = z.infer<typeof CaseTypeSchema>

export const IdTypeSchema = z.enum(['VAT', 'SSN'])

export type IdType = z.infer<typeof IdTypeSchema>

export const LoremTypeSchema = z.enum(['normal', 'business'])

export type LoremType = z.infer<typeof LoremTypeSchema>

export const NameTypeSchema = z.enum(['firstname', 'surname', 'fullname'])

export type NameType = z.infer<typeof NameTypeSchema>

export const NumberValidationSchema = z.strictObject({
  country: z.string().min(1).max(2),
  number: z.string().min(1).max(100),
})

export type NumberValidation = z.infer<typeof NumberValidationSchema>

export const TextActionTypeSchema = z.enum(['Transform', 'Replace'])

export type TextActionType = z.infer<typeof TextActionTypeSchema>

export const TextDtoSchema = z.strictObject({ text: z.string().nullable().exactOptional() })

export type TextDto = z.infer<typeof TextDtoSchema>

export const TextTypeSchema = z.enum(['paragraphs', 'words'])

export type TextType = z.infer<typeof TextTypeSchema>
