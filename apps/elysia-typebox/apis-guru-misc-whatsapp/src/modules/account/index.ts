import { Elysia, t } from 'elysia'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeAccountSchema,
  RequestCodeRequestBodySchema,
  RequestCodeResponseSchema,
  SetShardsRequestBodySchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    RegisterAccountRequestBody: RegisterAccountRequestBodySchema,
    RequestCodeAccount: RequestCodeAccountSchema,
    RequestCodeRequestBody: RequestCodeRequestBodySchema,
    RequestCodeResponse: RequestCodeResponseSchema,
    SetShardsRequestBody: SetShardsRequestBodySchema,
  })
  .post('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestCodeRequestBody',
    response: { 201: t.Void(), 202: 'RequestCodeResponse' },
    detail: { tags: ['Registration'], summary: 'Request-Code', operationId: 'RequestCode' },
  })
  .post('/account/shards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetShardsRequestBody',
    response: { 200: t.Void() },
    detail: { tags: ['Application'], summary: 'Set-Shards', operationId: 'SetShards' },
  })
  .post('/account/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterAccountRequestBody',
    response: { 200: t.Void() },
    detail: { tags: ['Registration'], summary: 'Register-Account', operationId: 'RegisterAccount' },
  })
