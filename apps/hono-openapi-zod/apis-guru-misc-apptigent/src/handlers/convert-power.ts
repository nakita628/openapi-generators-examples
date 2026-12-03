import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertPowerSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertPowerHandler = new Hono().post(
  '/ConvertPower',
  describeRoute({
    description: 'Convert value from one power measurement to another',
    operationId: 'ConvertPower',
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
    summary: 'Math - Convert power',
    tags: ['Math'],
  }),
  validator('json', InputConvertPowerSchema),
  (c) => { throw new Error('Not implemented') },
)
