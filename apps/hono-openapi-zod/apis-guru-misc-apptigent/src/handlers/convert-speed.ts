import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertSpeedSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertSpeedHandler = new Hono().post(
  '/ConvertSpeed',
  describeRoute({
    description: 'Convert value from one speed measurement to another',
    operationId: 'ConvertSpeed',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputNumberSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Math - Convert speed',
    tags: ['Math'],
  }),
  validator('json', InputConvertSpeedSchema),
  (c) => { throw new Error('Not implemented') },
)
