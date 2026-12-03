import { Elysia, t } from 'elysia'
import { GetareacodefromnumberModel } from './model'

export const getareacodefromnumber = new Elysia().get('/getareacodefromnumber', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetareacodefromnumberModel.getareacodefromnumberQuery,
  response: {
    200: GetareacodefromnumberModel.getareacodefromnumberResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Area Code Information'],
    summary: 'Gets area code information from a telephone number',
    description:
      'The area code will be parsed out of a telephone number and used to retrieve information about the area code.',
    operationId: 'getareacodefromnumber',
  },
})
