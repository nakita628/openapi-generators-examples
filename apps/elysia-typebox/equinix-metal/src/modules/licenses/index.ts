import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  LicenseSchema,
  LicenseUpdateInputSchema,
} from '../../components/schemas'
import { LicensesModel } from './model'

export const licenses = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    License: LicenseSchema,
    LicenseUpdateInput: LicenseUpdateInputSchema,
  })
  .get('/licenses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LicensesModel.findLicenseByIdParams,
    query: LicensesModel.findLicenseByIdQuery,
    response: { 200: 'License', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Licenses'],
      summary: 'Retrieve a license',
      description: 'Returns a license',
      operationId: 'findLicenseById',
    },
  })
  .put('/licenses/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LicensesModel.updateLicenseParams,
    query: LicensesModel.updateLicenseQuery,
    body: 'LicenseUpdateInput',
    response: { 200: 'License', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Licenses'],
      summary: 'Update the license',
      description: 'Updates the license.',
      operationId: 'updateLicense',
    },
  })
  .delete('/licenses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicensesModel.deleteLicenseParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Licenses'],
      summary: 'Delete the license',
      description: 'Deletes a license.',
      operationId: 'deleteLicense',
    },
  })
