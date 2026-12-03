import { Elysia, t } from 'elysia'
import { AowdateModel } from './model'

export const aowdate = new Elysia().get('/aowDate', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: AowdateModel.GetAowDateByDateOfBirthQuery,
  headers: AowdateModel.GetAowDateByDateOfBirthHeaders,
  response: {
    200: t.Void(),
    400: AowdateModel.GetAowDateByDateOfBirthResponse400,
    401: AowdateModel.GetAowDateByDateOfBirthResponse401,
    403: AowdateModel.GetAowDateByDateOfBirthResponse403,
    404: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['AOW date'],
    summary: 'Acquire the AOW date',
    description:
      '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
    operationId: 'GetAowDateByDateOfBirth',
  },
})
