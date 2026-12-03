import { Elysia, t } from 'elysia'
import { AppinstallsModel } from './model'

export const appinstalls = new Elysia().delete('/appinstalls/2026-09/external-install', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), default: t.Void() },
  detail: {
    tags: ['Basic'],
    summary: 'Uninstall app',
    description:
      "Use this endpoint to uninstall your app from a customer's HubSpot account. If successful, this endpoint will return a 204 and the customer will receive an email notification that the developer has uninstall the app from their account.",
    operationId: 'delete-/appinstalls/2026-09/external-install',
    security: [{ oauth2: ['oauth'] }],
  },
})
