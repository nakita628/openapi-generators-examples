import { Elysia, t } from 'elysia'
import { RtcModel } from './model'

export const rtc = new Elysia().get('/rtc/sessions', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
  detail: {
    tags: ['RTC'],
    summary: 'Gets a list of active sessions',
    description: 'Gets a list of active RTCsessions\nOauthScopes: CALLS',
    operationId: 'getActiveSessions',
    security: [{ oauth: ['ALL', 'CALLS'] }],
  },
})
