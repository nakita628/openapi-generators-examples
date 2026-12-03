import { Elysia, t } from 'elysia'
import { SocialHandleSchema, YPDetailsSchema } from '../../components/schemas'
import { YpModel } from './model'

export const yp = new Elysia()
  .model({ SocialHandle: SocialHandleSchema, YPDetails: YPDetailsSchema })
  .get('/yp', () => { throw new Error('Not implemented') }, {
    response: { 200: 'YPDetails', 404: t.Void() },
    detail: {
      tags: ['Internal'],
      summary: 'Get the YP protocol data',
      operationId: 'GetYPResponse',
    },
  })
