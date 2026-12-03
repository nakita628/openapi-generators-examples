import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoAccountingPlanSchema,
  ApiCoreDtoAccountingUserSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    ApiCoreDtoAccountingPlan: ApiCoreDtoAccountingPlanSchema,
    ApiCoreDtoAccountingUser: ApiCoreDtoAccountingUserSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiCoreDtoAccountingUser', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Me'], summary: 'Retrieve current account data', operationId: 'Me_GetMe' },
  })
  .get('/me/plan', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiCoreDtoAccountingPlan', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Me'], summary: 'Retrieve current account plan', operationId: 'Me_GetMePlan' },
  })
