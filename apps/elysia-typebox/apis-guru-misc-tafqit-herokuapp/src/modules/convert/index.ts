import { Elysia, t } from 'elysia'
import { ConvertModel } from './model'

export const convert = new Elysia().post('/convert', ({ body }) => { throw new Error('Not implemented') }, {
  body: ConvertModel.convertBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description:
      'Convert the number into its Arabic text representation\nحول العدد إلى ما يقابله كتابة',
    operationId: 'convert',
  },
})
