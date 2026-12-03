import { type } from 'arktype'

export const CaseTypeSchema = type("'LowerCase' | 'UpperCase' | 'SentenceCase' | 'TitleCase'")

export type CaseType = typeof CaseTypeSchema.infer

export const IdTypeSchema = type("'VAT' | 'SSN'")

export type IdType = typeof IdTypeSchema.infer

export const LoremTypeSchema = type("'normal' | 'business'")

export type LoremType = typeof LoremTypeSchema.infer

export const NameTypeSchema = type("'firstname' | 'surname' | 'fullname'")

export type NameType = typeof NameTypeSchema.infer

export const NumberValidationSchema = type({
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
  number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  '+': 'reject',
})

export type NumberValidation = typeof NumberValidationSchema.infer

export const TextActionTypeSchema = type("'Transform' | 'Replace'")

export type TextActionType = typeof TextActionTypeSchema.infer

export const TextDtoSchema = type({ 'text?': 'string | null', '+': 'reject' })

export type TextDto = typeof TextDtoSchema.infer

export const TextTypeSchema = type("'paragraphs' | 'words'")

export type TextType = typeof TextTypeSchema.infer
