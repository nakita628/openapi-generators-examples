import { t, type UnwrapSchema } from 'elysia'

export const CrossborderinvoicesModel = {
  postCrossBorderInvoicesBody: t.Form({
    context: t.Literal('paCbInvoice', {
      description:
        'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
    }),
    file: t.File({ description: 'The PDF file to upload. Filename must be {pspReference}.pdf' }),
    merchantAccount: t.String({
      pattern: '^[a-zA-Z0-9_]*$',
      minLength: 1,
      maxLength: 255,
      example: 'YourMerchantAccount',
      description: 'The merchant account that the document belongs to.',
    }),
  }),
} as const

export type CrossborderinvoicesModel = {
  [k in keyof typeof CrossborderinvoicesModel]: UnwrapSchema<(typeof CrossborderinvoicesModel)[k]>
}
