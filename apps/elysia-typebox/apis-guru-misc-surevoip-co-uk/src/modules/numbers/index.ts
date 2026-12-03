import { Elysia, t } from 'elysia'
import { NumbersModel } from './model'

export const numbers = new Elysia()
  .get('/numbers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['numbers'],
      summary: 'List available SureVoIP Ofcom number allocations for purchase',
      operationId: 'getNumbers',
    },
  })
  .get('/numbers/areacodes', () => { throw new Error('Not implemented') }, {
    response: { 200: NumbersModel.getNumbersAreacodesResponse200 },
    detail: {
      tags: ['areacodes'],
      summary: 'Search available numbers by areacode',
      description: 'You can search by area name, area code or filter using both.\n',
      operationId: 'getNumbersAreacodes',
    },
  })
