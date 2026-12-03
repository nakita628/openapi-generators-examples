import { t } from 'elysia'

export const CaseTypeSchema = t.UnionEnum(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'], {
  default: undefined,
})

export const IdTypeSchema = t.UnionEnum(['VAT', 'SSN'], { default: undefined })

export const LoremTypeSchema = t.UnionEnum(['normal', 'business'], { default: undefined })

export const NameTypeSchema = t.UnionEnum(['firstname', 'surname', 'fullname'], {
  default: undefined,
})

export const NumberValidationSchema = t.Object(
  {
    country: t.String({ minLength: 1, maxLength: 2 }),
    number: t.String({ minLength: 1, maxLength: 100 }),
  },
  { additionalProperties: false },
)

export const TextActionTypeSchema = t.UnionEnum(['Transform', 'Replace'], { default: undefined })

export const TextDtoSchema = t.Object(
  { text: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const TextTypeSchema = t.UnionEnum(['paragraphs', 'words'], { default: undefined })
