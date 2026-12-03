import { Elysia, t } from 'elysia'
import { EeLicenseModel } from './model'

export const eeLicense = new Elysia().get('/ee_license', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['settings'], summary: 'get license id', operationId: 'getLicenseId' },
})
