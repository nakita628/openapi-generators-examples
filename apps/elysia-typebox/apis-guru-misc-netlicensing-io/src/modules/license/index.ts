import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { LicenseModel } from './model'

export const license = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/license', () => { throw new Error('Not implemented') }, {
    response: {
      200: LicenseModel.listLicensesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['License'],
      summary: 'List Licenses',
      description: 'Return a list of all Licenses for the current Vendor',
      operationId: 'listLicenses',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/license', ({ body }) => { throw new Error('Not implemented') }, {
    body: LicenseModel.createLicenseBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Create License',
      description: 'Creates a new License',
      operationId: 'createLicense',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/license/:licenseNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicenseModel.getLicenseParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Get License',
      description: "Get License by a 'licenseNumber'",
      operationId: 'getLicense',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/license/:licenseNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LicenseModel.updateLicenseParams,
    body: LicenseModel.updateLicenseBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Update License',
      description: "Update License by a 'licenseNumber'",
      operationId: 'updateLicense',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/license/:licenseNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicenseModel.deleteLicenseParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Delete License',
      description: "Delete License by a 'licenseNumber'",
      operationId: 'deleteLicense',
      security: [{ basicAuth: [] }],
    },
  })
