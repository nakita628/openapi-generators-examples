import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertVolumeSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  describeRoute({
    description: 'Convert value from one volume measurement to another',
    operationId: 'ConvertVolume',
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
    summary: 'Math - Convert volume',
    tags: ['Math'],
  }),
  validator('json', InputConvertVolumeSchema),
  (c) => { throw new Error('Not implemented') },
)
