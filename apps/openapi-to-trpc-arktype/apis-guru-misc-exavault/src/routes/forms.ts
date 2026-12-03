import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptyResponseSchema, FormEntryResponseSchema, FormResponseSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(type({ shareHash: 'string', 'include?': "'share'" }))
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsEntriesId: t.procedure
    .input(type({ id: 'number.integer', 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(FormEntryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormsEntriesId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include?': 'string',
      }),
    )
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cssStyles?': 'string',
        'elements?': type(
          type({
            'id?': type('number.integer').describe(
              "ID of the form element. If you're adding a new element to the form, do not include this field.",
            ),
            'name?': type('string').describe('Name of the form element.'),
            'order?': type('number.integer').describe(
              'The order the fields will be displayed to the recipient. Starts at 0. ',
            ),
            'settings?': type({
              'isRequired?': type('boolean').describe(
                'True is the form element is required for submission. ',
              ),
              'senderEmail?': 'boolean',
              'useAsFolderName?': type('boolean').describe(
                'True if the submitted response should be used as the name for the new folder. ',
              ),
            }),
            'type?': type("'name' | 'email' | 'text' | 'textarea' | 'upload_area'").describe(
              'Type of form field to use.',
            ),
          }),
        ).array(),
        'formDescription?': type('string').describe(
          'Set a description for the form that will be visible to recipients. ',
        ),
        'submitButtonText?': type('string').describe(
          'Text to be displayed on the submission button.',
        ),
        'successMessage?': type('string').describe(
          'Text to be displayed when a recipient has submitted the form. ',
        ),
      }),
    )
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
