import { Elysia, t } from 'elysia'
import { ErrorSchema, HolidaySchema, ProvinceSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ Error: ErrorSchema, Holiday: HolidaySchema, Province: ProvinceSchema })
  .get('/api/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.RootResponse200 },
    detail: {
      tags: ['info'],
      summary: 'root',
      description: 'Returns a welcome message.',
      operationId: 'Root',
    },
  })
  .get('/api/v1/holidays', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.HolidaysQuery,
    response: { 200: ApiModel.HolidaysResponse200 },
    detail: {
      tags: ['holidays'],
      summary: 'Get all holidays',
      description:
        'Returns Canadian public holidays. Each holiday lists the regions that observe it.',
      operationId: 'Holidays',
    },
  })
  .get('/api/v1/holidays/:holidayId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.HolidayParams,
    query: ApiModel.HolidayQuery,
    response: { 200: ApiModel.HolidayResponse200, 400: ApiModel.HolidayResponse400 },
    detail: {
      tags: ['holidays'],
      summary: 'Get a holiday by id',
      description:
        'Returns one Canadian statutory holiday by integer id. Returns a 404 response for invalid ids.',
      operationId: 'Holiday',
    },
  })
  .get('/api/v1/provinces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ProvincesQuery,
    response: { 200: ApiModel.ProvincesResponse200 },
    detail: {
      tags: ['provinces'],
      summary: 'Get all provinces',
      description:
        'Returns provinces and territories in Canada. Each province or territory lists its associated holidays.',
      operationId: 'Provinces',
    },
  })
  .get('/api/v1/provinces/:provinceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProvinceParams,
    query: ApiModel.ProvinceQuery,
    response: { 200: ApiModel.ProvinceResponse200, 400: ApiModel.ProvinceResponse400 },
    detail: {
      tags: ['provinces'],
      summary: 'Get a province or territory by abbreviation',
      description:
        'Returns a Canadian province or territory with its associated holidays. Returns a 404 response for invalid abbreviations.',
      operationId: 'Province',
    },
  })
  .get('/api/v1/spec', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['info'],
      summary: 'Get JSON schema',
      description: 'Gets the schema for the JSON API as a yaml file.',
      operationId: 'Spec',
    },
  })
