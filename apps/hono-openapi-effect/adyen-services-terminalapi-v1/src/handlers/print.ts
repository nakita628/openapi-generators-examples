import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PrintRequestSchema, PrintResponseSchema } from '../components'

export const printHandler = new Hono().post(
  '/print',
  describeRoute({
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
    summary: 'Print Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrintResponseSchema)) },
        },
        description:
          'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(PrintRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
