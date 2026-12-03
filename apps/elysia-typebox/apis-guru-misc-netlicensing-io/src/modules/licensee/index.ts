import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { LicenseeModel } from './model'

export const licensee = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/licensee', () => { throw new Error('Not implemented') }, {
    response: {
      200: LicenseeModel.listLicenseesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Licensee'],
      summary: 'List Licensees',
      description: 'Return a list of all Licensees for the current Vendor',
      operationId: 'listLicensees',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensee', ({ body }) => { throw new Error('Not implemented') }, {
    body: LicenseeModel.createLicenseeBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Licensee'],
      summary: 'Create Licensee',
      description: 'Creates a new Licensee',
      operationId: 'createLicensee',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/licensee/:licenseeNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: LicenseeModel.getLicenseeParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Licensee'],
      summary: 'Get Licensee',
      description: "Return a Licensee by 'licenseeNumber'",
      operationId: 'getLicensee',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensee/:licenseeNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LicenseeModel.updateLicenseeParams,
    body: LicenseeModel.updateLicenseeBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Licensee'],
      summary: 'Update Licensee',
      description: 'Sets the provided properties to a Licensee. Return an updated Licensee',
      operationId: 'updateLicensee',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/licensee/:licenseeNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LicenseeModel.deleteLicenseeParams,
    query: LicenseeModel.deleteLicenseeQuery,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Licensee'],
      summary: 'Delete Licensee',
      description: "Delete a Licensee by 'number'",
      operationId: 'deleteLicensee',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensee/:licenseeNumber/transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LicenseeModel.transferLicensesParams,
    body: LicenseeModel.transferLicensesBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Licensee'],
      summary: 'Transfer Licenses',
      description: 'Licenses transfer between Licensees',
      operationId: 'transferLicenses',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/licensee/:licenseeNumber/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LicenseeModel.validateLicenseeParams,
    body: LicenseeModel.validateLicenseeBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Licensee'],
      summary: 'Validate Licensee',
      description: 'Validates active Licenses of the Licensee',
      operationId: 'validateLicensee',
      security: [{ basicAuth: [] }],
    },
  })
