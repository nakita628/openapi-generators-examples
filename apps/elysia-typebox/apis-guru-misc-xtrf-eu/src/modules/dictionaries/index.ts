import { Elysia, t } from 'elysia'
import { CurrencyHistoryDTOSchema, TimeDTOSchema } from '../../components/schemas'
import { DictionariesModel } from './model'

export const dictionaries = new Elysia()
  .model({ CurrencyHistoryDTO: CurrencyHistoryDTOSchema, TimeDTO: TimeDTOSchema })
  .get('/dictionaries/active', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns active dictionary entities for all types.',
      description: 'Returns active dictionary entities for all types.',
      operationId: 'getActive',
    },
  })
  .get('/dictionaries/all', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns dictionary entities for all types. Both active and not active ones.',
      description:
        '<div>\n  <p>\n    XTRF holds many user-defined dictionaries (ie. countries).\n    Each dictionary contains a set of values (ie. Poland or Germany).\n    A default value may be defined for a dictionary.\n  </p>\n  <p>\n    Dictionary values are identified using internal identifier which is constant and unique among other values from the same dictionary.\n    Please note that name used in dictionary values is presented in the locale of the current identity.\n    The same dictionary value can have different names, ie. "Poland" for one user, "Polska" for another one.\n  </p>\n  <p>\n    Possible dictionary types with short explanation:\n    <ul>\n      <li>calculationUnit - predefined values of how to calculate the volume of work into the price</li>\n      <li>category - labels to organize data on the platform</li>\n      <li>country - list of countries used on the platform</li>\n      <li>currency - currencies used in financial operations in the system</li>\n      <li>industry - industry sectors which clients specialize in</li>\n      <li>jobType - services offered by a company used in customized workflows</li>\n      <li>language - list of languages and its values used on the platform</li>\n      <li>leadSource - lead/recruitment places where new clients and vendors may be found</li>\n      <li>personDepartment - departments in which contact person may be assigned to</li>\n      <li>personPosition - positions in which user may be associated with</li>\n      <li>province - states and provinces used in various documents on the platform</li>\n      <li>specialization - list of specific qualifications required to perform a specific job in the task, for ex. medical, military</li>\n    </ul>\n  </p>\n</div>',
      operationId: 'getAll_1',
    },
  })
  .get('/dictionaries/currency/:isoCode/exchangeRate', ({ params }) => { throw new Error('Not implemented') }, {
    params: DictionariesModel.getByIsoCodeParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Currency exchange rates'],
      summary: 'Returns currency exchange rates.',
      description: 'Returns currency exchange rates.',
      operationId: 'getByIsoCode',
    },
  })
  .post('/dictionaries/currency/:isoCode/exchangeRate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DictionariesModel.createExchangeRateParams,
    body: 'CurrencyHistoryDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Currency exchange rates'],
      summary: 'Adding currency exchange rates.',
      description: 'Adding currency exchange rates via API',
      operationId: 'createExchangeRate',
    },
  })
  .get('/dictionaries/:type/active', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DictionariesModel.getActiveByTypeParams,
    query: DictionariesModel.getActiveByTypeQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns active values from a given dictionary.',
      description: 'Returns active values from a given dictionary.',
      operationId: 'getActiveByType',
    },
  })
  .get('/dictionaries/:type/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DictionariesModel.getAllByTypeParams,
    query: DictionariesModel.getAllByTypeQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns all values (both active and not active) from a given dictionary.',
      description: 'Returns all values (both active and not active) from a given dictionary.',
      operationId: 'getAllByType',
    },
  })
  .get('/dictionaries/:type/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DictionariesModel.getByTypeAndIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Dictionaries'],
      summary: 'Returns specific value from a given dictionary.',
      description: 'Returns specific value from a given dictionary.',
      operationId: 'getByTypeAndId',
    },
  })
