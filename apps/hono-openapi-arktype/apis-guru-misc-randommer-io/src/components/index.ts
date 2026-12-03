import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CaseTypeSchema = type(
  "'LowerCase' | 'UpperCase' | 'SentenceCase' | 'TitleCase'",
).configure({ ref: 'CaseType' })

export type CaseType = typeof CaseTypeSchema.infer

export const IdTypeSchema = type("'VAT' | 'SSN'").configure({ ref: 'IdType' })

export type IdType = typeof IdTypeSchema.infer

export const LoremTypeSchema = type("'normal' | 'business'").configure({ ref: 'LoremType' })

export type LoremType = typeof LoremTypeSchema.infer

export const NameTypeSchema = type("'firstname' | 'surname' | 'fullname'").configure({
  ref: 'NameType',
})

export type NameType = typeof NameTypeSchema.infer

export const NumberValidationSchema = type({
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
  number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  '+': 'reject',
}).configure({ ref: 'NumberValidation' })

export type NumberValidation = typeof NumberValidationSchema.infer

export const TextActionTypeSchema = type("'Transform' | 'Replace'").configure({
  ref: 'TextActionType',
})

export type TextActionType = typeof TextActionTypeSchema.infer

export const TextDtoSchema = type({ 'text?': 'string | null', '+': 'reject' }).configure({
  ref: 'TextDto',
})

export type TextDto = typeof TextDtoSchema.infer

export const TextTypeSchema = type("'paragraphs' | 'words'").configure({ ref: 'TextType' })

export type TextType = typeof TextTypeSchema.infer
