import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormFieldSetEntitySchema, PostFormFieldSetsSchema } from '../components'

const t = initTRPC.create()

export const formFieldSetsRouter = t.router({
  getFormFieldSets: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(FormFieldSetEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormFieldSets: t.procedure
    .input(PostFormFieldSetsSchema)
    .output(FormFieldSetEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormFieldSetsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(FormFieldSetEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormFieldSetsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormFieldSetsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'form_fields?': type(
          type({
            'default_option?': type('string').describe(
              'Default option to be preselected in the dropdown or radio.',
            ),
            'field_type?': type('string').describe(
              'Type of field: text, text_area, dropdown, or radio',
            ),
            'help_text?': type('string').describe('Help text of field'),
            'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'Id of existing Form Field',
            ),
            'label?': type('string').describe('Label of Field'),
            'options_for_select?': type('string').describe('List of options for dropdown or radio'),
            'required?': type('boolean').describe('Is this a required field? (default true)'),
          }),
        ).array(),
        'skip_company?': type('boolean').describe('Skip validating company'),
        'skip_email?': type('boolean').describe('Skip validating form email'),
        'skip_name?': type('boolean').describe('Skip validating form name'),
        'title?': type('string').describe('Title to be displayed'),
      }),
    )
    .output(FormFieldSetEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
