import { Elysia, t } from 'elysia'
import { LicenseSchema } from '../../components/schemas'
import { LicensesModel } from './model'

export const licenses = new Elysia()
  .model({ License: LicenseSchema })
  .get('/licenses', () => { throw new Error('Not implemented') }, {
    response: { 200: LicensesModel.licenses_listResponse200, 500: t.Void() },
    detail: {
      tags: ['other'],
      summary: 'Public Licenses',
      description: 'Returns a list of public licenses',
      operationId: 'licenses_list',
    },
  })
