import { Elysia, t } from 'elysia'
import { _401ResponseSchema, AccountResponseSchema } from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({ _401Response: _401ResponseSchema, AccountResponse: AccountResponseSchema })
  .post('/:provider/:external_id/applications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.LinkApplicationParams,
    body: ApplicationsModel.LinkApplicationBody,
    response: {
      200: 'AccountResponse',
      401: '_401Response',
      403: ApplicationsModel.LinkApplicationResponse403,
      409: ApplicationsModel.LinkApplicationResponse409,
    },
    detail: {
      tags: ['Application'],
      summary: 'Link application to an account',
      operationId: 'LinkApplication',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
  .delete('/:provider/:external_id/applications/:application_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UnliWithoutApplicationnkApplicationParams,
    response: {
      204: t.Void(),
      401: '_401Response',
      403: ApplicationsModel.UnliWithoutApplicationnkApplicationResponse403,
      409: ApplicationsModel.UnliWithoutApplicationnkApplicationResponse409,
    },
    detail: {
      tags: ['Application'],
      summary: 'Unlink application from an account',
      operationId: 'UnliWithoutApplicationnkApplication',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
