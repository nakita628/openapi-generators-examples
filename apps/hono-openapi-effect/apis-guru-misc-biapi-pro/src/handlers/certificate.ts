import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CertificateSchema } from '../components'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CertificateSchema)) },
        },
        description: 'Successful GET on Certificate resource',
      },
    },
    summary: 'Get the latest certificate of a type',
    tags: ['Authentication'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
