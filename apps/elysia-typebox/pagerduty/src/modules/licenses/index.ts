import { Elysia } from 'elysia'
import { LicenseWithCountsSchema } from '../../components/schemas'
import { LicensesModel } from './model'

export const licenses = new Elysia()
  .model({ LicenseWithCounts: LicenseWithCountsSchema })
  .get('/licenses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LicensesModel.listLicensesHeaders,
    response: {
      200: LicensesModel.listLicensesResponse200,
      401: LicensesModel.listLicensesResponse401,
      403: LicensesModel.listLicensesResponse403,
      404: LicensesModel.listLicensesResponse404,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'List Licenses',
      description:
        'List the Licenses associated with your Account\n\nScoped OAuth requires: `licenses.read`\n',
      operationId: 'listLicenses',
    },
  })
