import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { UtilityModel } from './model'

export const utility = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/utility/licenseTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'List License Types',
      description: 'Return a list of all License Types supported by the service',
      operationId: 'licenseTypes',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/utility/licensingModels', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'List Licensing Models',
      description: 'Return a list of all licensing models supported by the service',
      operationId: 'licensingModels',
      security: [{ basicAuth: [] }],
    },
  })
