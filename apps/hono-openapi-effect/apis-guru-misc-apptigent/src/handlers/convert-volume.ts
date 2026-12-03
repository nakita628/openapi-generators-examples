import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertVolumeSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  describeRoute({
    description: 'Convert value from one volume measurement to another',
    operationId: 'ConvertVolume',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputNumberSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Math - Convert volume',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertVolumeSchema)),
  (c) => { throw new Error('Not implemented') },
)
