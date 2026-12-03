import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  LicenseTemplateInfoSchema,
  LicensesTemplateListEntrySchema,
} from '../../components/schemas'
import { LicensesModel } from './model'

export const licenses = new Elysia()
  .model({
    APIError: APIErrorSchema,
    LicenseTemplateInfo: LicenseTemplateInfoSchema,
    LicensesTemplateListEntry: LicensesTemplateListEntrySchema,
  })
  .get('/licenses', () => { throw new Error('Not implemented') }, {
    response: { 200: LicensesModel.listLicenseTemplatesResponse200 },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns a list of all license templates',
      operationId: 'listLicenseTemplates',
    },
  })
  .get('/licenses/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicensesModel.getLicenseTemplateInfoParams,
    response: { 200: 'LicenseTemplateInfo', default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns information about a license template',
      operationId: 'getLicenseTemplateInfo',
    },
  })
