import { Elysia } from 'elysia'
import { GetGasPriceSchema } from '../../components/schemas'
import { GetgaspriceModel } from './model'

export const getgasprice = new Elysia()
  .model({ GetGasPrice: GetGasPriceSchema })
  .post('/getGasPrice', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GetgaspriceModel.getGasPriceHeaders,
    response: { 200: 'GetGasPrice' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getGasPrice',
      description: 'Returns the current gas price in GWEI.',
      operationId: 'getGasPrice',
    },
  })
