import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { ErrorResponse } from '../components'

export const appinstallsHandler = new Hono().delete(
  '/appinstalls/2026-09/external-install',
  describeRoute({
    tags: ['Basic'],
    summary: 'Uninstall app',
    description:
      "Use this endpoint to uninstall your app from a customer's HubSpot account. If successful, this endpoint will return a 204 and the customer will receive an email notification that the developer has uninstall the app from their account.",
    operationId: 'delete-/appinstalls/2026-09/external-install',
    responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
    security: [{ oauth2: ['oauth'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
