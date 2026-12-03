import { Elysia } from 'elysia'
import { Tariffh0Schema, Componentsh0Schema } from '../../components/schemas'
import { TariffModel } from './model'

export const tariff = new Elysia()
  .model({ Tariffh0: Tariffh0Schema, Componentsh0: Componentsh0Schema })
  .get('/tariff/components', ({ query }) => { throw new Error('Not implemented') }, {
    query: TariffModel.tariffcomponentsQuery,
    response: { 200: 'Componentsh0' },
    detail: {
      tags: ['Tariff (Price API)'],
      summary: 'Energy Tariff price components',
      description:
        'Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n',
      operationId: 'tariffcomponents',
    },
  })
  .get('/tariff/slph0', ({ query }) => { throw new Error('Not implemented') }, {
    query: TariffModel.tariffSLPH0Query,
    response: { 200: TariffModel.tariffSLPH0Response200 },
    detail: {
      tags: ['Tariff (Price API)'],
      summary: 'Energy Tariff information',
      description:
        'Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n',
      operationId: 'tariffSLPH0',
    },
  })
