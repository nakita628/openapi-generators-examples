import { type } from 'arktype'

export const CaseTypeSchema = type("'LowerCase' | 'UpperCase' | 'SentenceCase' | 'TitleCase'")

export type CaseTypeSchema = typeof CaseTypeSchema.infer

export const IdTypeSchema = type("'VAT' | 'SSN'")

export type IdTypeSchema = typeof IdTypeSchema.infer

export const LoremTypeSchema = type("'normal' | 'business'")

export type LoremTypeSchema = typeof LoremTypeSchema.infer

export const NameTypeSchema = type("'firstname' | 'surname' | 'fullname'")

export type NameTypeSchema = typeof NameTypeSchema.infer

export const NumberValidationSchema = type({
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
  number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  '+': 'reject',
})

export type NumberValidationSchema = typeof NumberValidationSchema.infer

export const TextActionTypeSchema = type("'Transform' | 'Replace'")

export type TextActionTypeSchema = typeof TextActionTypeSchema.infer

export const TextDtoSchema = type({ 'text?': 'string | null', '+': 'reject' })

export type TextDtoSchema = typeof TextDtoSchema.infer

export const TextTypeSchema = type("'paragraphs' | 'words'")

export type TextTypeSchema = typeof TextTypeSchema.infer
