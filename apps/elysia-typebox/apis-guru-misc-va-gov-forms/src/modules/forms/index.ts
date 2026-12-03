import { Elysia } from 'elysia'
import { FormShowSchema, FormsIndexSchema } from '../../components/schemas'
import { FormsModel } from './model'

export const forms = new Elysia()
  .model({ FormShow: FormShowSchema, FormsIndex: FormsIndexSchema })
  .get('/forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: FormsModel.findFormsQuery,
    response: {
      200: FormsModel.findFormsResponse200,
      401: FormsModel.findFormsResponse401,
      429: FormsModel.findFormsResponse429,
    },
    detail: {
      tags: ['Forms'],
      summary: 'Returns all VA Forms and their last revision date',
      description:
        'Returns an index of all available VA forms. Optionally, pass a query parameter to filter forms by form number or title.',
      operationId: 'findForms',
      security: [{ apikey: [] }],
    },
  })
  .get('/forms/:form_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: FormsModel.findFormByFormNameParams,
    response: {
      200: FormsModel.findFormByFormNameResponse200,
      401: FormsModel.findFormByFormNameResponse401,
      404: FormsModel.findFormByFormNameResponse404,
      429: FormsModel.findFormByFormNameResponse429,
    },
    detail: {
      tags: ['Forms'],
      summary: 'Find form by form name',
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      security: [{ apikey: [] }],
    },
  })
