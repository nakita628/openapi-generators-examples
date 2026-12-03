import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SetupSchema, ImportSummaryObjectSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  describeRoute({
    security: [{ OAuth2: ['accounting.settings'] }],
    tags: ['Accounting'],
    operationId: 'postSetup',
    summary: 'Sets the chart of accounts, the conversion date and conversion balances',
    responses: {
      '200': {
        description: 'Success - returns a summary of the chart of accounts updates',
        content: {
          'application/json': {
            schema: resolver(ImportSummaryObjectSchema),
            example: {
              Id: '80dcb65b-4d14-4350-84e6-1438a809244a',
              Status: 'OK',
              ProviderName: 'Java Public Example',
              DateTimeUTC: '/Date(1604457589645)/',
              ImportSummary: {
                Accounts: {
                  Total: 17,
                  New: 0,
                  Updated: 8,
                  Deleted: 0,
                  Locked: 0,
                  System: 9,
                  Errored: 0,
                  Present: true,
                  NewOrUpdated: 8,
                },
                Organisation: { Present: false },
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  ),
  validator('json', SetupSchema),
  (c) => { throw new Error('Not implemented') },
)
