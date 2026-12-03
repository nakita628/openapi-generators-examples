import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { LicensetemplateModel } from './model'

export const licensetemplate = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/licensetemplate', () => { throw new Error('Not implemented') }, {
    response: {
      200: LicensetemplateModel.listLicenseTemplatesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['License Template'],
      summary: 'List License Templates',
      description: 'Return a list of all License Templates for the current Vendor',
      operationId: 'listLicenseTemplates',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensetemplate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LicensetemplateModel.createLicenseTemplateBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License Template'],
      summary: 'Create License Template',
      description: 'Creates a new License Template',
      operationId: 'createLicenseTemplate',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/licensetemplate/:licenseTemplateNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicensetemplateModel.getLicenseTemplateParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License Template'],
      summary: 'Get License Template',
      description: "Return a License Template by 'licenseTemplateNumber'",
      operationId: 'getLicenseTemplate',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensetemplate/:licenseTemplateNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LicensetemplateModel.updateLicenseTemplateParams,
    body: LicensetemplateModel.updateLicenseTemplateBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License Template'],
      summary: 'Update License Template',
      description:
        'Sets the provided properties to a License Template. Return an updated License Template',
      operationId: 'updateLicenseTemplate',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/licensetemplate/:licenseTemplateNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LicensetemplateModel.deleteLicenseTemplateParams,
    query: LicensetemplateModel.deleteLicenseTemplateQuery,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License Template'],
      summary: 'Delete License Template',
      description: "Delete a License Template by 'number'.",
      operationId: 'deleteLicenseTemplate',
      security: [{ basicAuth: [] }],
    },
  })
