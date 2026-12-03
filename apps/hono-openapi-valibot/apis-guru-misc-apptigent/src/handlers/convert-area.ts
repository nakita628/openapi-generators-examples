import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertAreaSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  describeRoute({
    description: 'Convert value from one area measurement to another',
    operationId: 'ConvertArea',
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
    summary: 'Math - Convert area',
    tags: ['Math'],
  }),
  validator('json', InputConvertAreaSchema),
  (c) => { throw new Error('Not implemented') },
)
