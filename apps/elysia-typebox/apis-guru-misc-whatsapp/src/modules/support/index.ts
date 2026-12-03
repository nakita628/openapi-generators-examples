import { Elysia } from 'elysia'
import { SupportModel } from './model'

export const support = new Elysia().get('/support', () => { throw new Error('Not implemented') }, {
  response: { 200: SupportModel.GetSupportInfoResponse200 },
  detail: { tags: ['Health'], summary: 'Get-Support-Info', operationId: 'GetSupportInfo' },
})
