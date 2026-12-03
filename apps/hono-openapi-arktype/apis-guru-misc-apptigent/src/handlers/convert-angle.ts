import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertAngleSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  describeRoute({
    description: 'Convert value from one angle measurement to another',
    operationId: 'ConvertAngle',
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
    summary: 'Math - Convert angle',
    tags: ['Math'],
  }),
  validator('json', InputConvertAngleSchema),
  (c) => { throw new Error('Not implemented') },
)
