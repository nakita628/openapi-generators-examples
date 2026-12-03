import { Elysia, t } from 'elysia'
import { ActionDescribefpgaimageattributeModel } from './model'

export const actionDescribefpgaimageattribute = new Elysia()
  .get('/#Action=DescribeFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefpgaimageattributeModel.GET_DescribeFpgaImageAttributeQuery,
    headers: ActionDescribefpgaimageattributeModel.GET_DescribeFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
      operationId: 'GET_DescribeFpgaImageAttribute',
    },
  })
  .post('/#Action=DescribeFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefpgaimageattributeModel.POST_DescribeFpgaImageAttributeQuery,
    headers: ActionDescribefpgaimageattributeModel.POST_DescribeFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
      operationId: 'POST_DescribeFpgaImageAttribute',
    },
  })
