import { t, type UnwrapSchema } from 'elysia'
import { FormShowSchema, FormsIndexSchema } from '../../components/schemas'

export const FormsModel = {
  findFormsQuery: t.Object({ query: t.Optional(t.String()) }),
  findFormsResponse200: t.Object({ data: t.Array(FormsIndexSchema) }),
  findFormsResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Invalid authentication credentials' })),
  }),
  findFormsResponse429: t.Object({
    message: t.Optional(t.String({ example: 'API rate limit exceeded' })),
  }),
  findFormByFormNameParams: t.Object({ form_name: t.String() }),
  findFormByFormNameResponse200: t.Object({ data: FormShowSchema }),
  findFormByFormNameResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Invalid authentication credentials' })),
  }),
  findFormByFormNameResponse404: t.Object({
    errors: t.Array(t.Object({ message: t.Optional(t.String({ example: 'Form not found' })) })),
  }),
  findFormByFormNameResponse429: t.Object({
    message: t.Optional(t.String({ example: 'API rate limit exceeded' })),
  }),
} as const

export type FormsModel = { [k in keyof typeof FormsModel]: UnwrapSchema<(typeof FormsModel)[k]> }
