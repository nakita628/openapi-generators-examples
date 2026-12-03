import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiResponseSchema, ScanDefinitionSchema } from '../components'

export const startscanHandler = new Hono().post(
  '/startscan',
  describeRoute({
    description: 'Start a new scan.',
    operationId: 'StartScanPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Start a new scan',
    tags: ['patrowl-engine'],
  }),
  validator('json', Schema.toStandardSchemaV1(ScanDefinitionSchema)),
  (c) => { throw new Error('Not implemented') },
)
