import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const eeLicenseHandler = new Hono().get(
  '/ee_license',
  describeRoute({
    summary: 'get license id',
    operationId: 'getLicenseId',
    tags: ['settings'],
    responses: {
      '200': {
        description: 'get license id (empty if not ee)',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
