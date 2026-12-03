import { Elysia } from 'elysia'
import { UrlSchema } from '../../components/schemas'
import { AuthinfoModel } from './model'

export const authinfo = new Elysia()
  .model({ Url: UrlSchema })
  .get('/authinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthinfoModel.getAuthinfoResponse200 },
    detail: {
      tags: ['authinfo'],
      summary: 'Authentication information',
      operationId: 'getAuthinfo',
    },
  })
