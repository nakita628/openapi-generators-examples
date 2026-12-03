import { Elysia, t } from 'elysia'
import {
  FormFieldEntitySchema,
  FormFieldSetEntitySchema,
  PatchFormFieldSetsSchema,
  PostFormFieldSetsSchema,
} from '../../components/schemas'
import { FormFieldSetsModel } from './model'

export const formFieldSets = new Elysia()
  .model({
    FormFieldEntity: FormFieldEntitySchema,
    FormFieldSetEntity: FormFieldSetEntitySchema,
    PatchFormFieldSets: PatchFormFieldSetsSchema,
    PostFormFieldSets: PostFormFieldSetsSchema,
  })
  .get('/form_field_sets', ({ query }) => { throw new Error('Not implemented') }, {
    query: FormFieldSetsModel.GetFormFieldSetsQuery,
    response: {
      200: FormFieldSetsModel.GetFormFieldSetsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['form_field_sets'],
      summary: 'List Form Field Sets',
      description: 'List Form Field Sets',
      operationId: 'GetFormFieldSets',
    },
  })
  .post('/form_field_sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostFormFieldSets',
    response: {
      201: 'FormFieldSetEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['form_field_sets'],
      summary: 'Create Form Field Set',
      description: 'Create Form Field Set',
      operationId: 'PostFormFieldSets',
    },
  })
  .get('/form_field_sets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FormFieldSetsModel.GetFormFieldSetsIdParams,
    response: {
      200: 'FormFieldSetEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['form_field_sets'],
      summary: 'Show Form Field Set',
      description: 'Show Form Field Set',
      operationId: 'GetFormFieldSetsId',
    },
  })
  .delete('/form_field_sets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FormFieldSetsModel.DeleteFormFieldSetsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['form_field_sets'],
      summary: 'Delete Form Field Set',
      description: 'Delete Form Field Set',
      operationId: 'DeleteFormFieldSetsId',
    },
  })
  .patch('/form_field_sets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FormFieldSetsModel.PatchFormFieldSetsIdParams,
    body: 'PatchFormFieldSets',
    response: {
      200: 'FormFieldSetEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['form_field_sets'],
      summary: 'Update Form Field Set',
      description: 'Update Form Field Set',
      operationId: 'PatchFormFieldSetsId',
    },
  })
