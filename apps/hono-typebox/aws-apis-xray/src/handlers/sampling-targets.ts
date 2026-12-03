import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SamplingStatisticsDocumentSchema } from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      SamplingStatisticsDocuments: Type.Array(SamplingStatisticsDocumentSchema, {
        maxItems: 25,
        description: 'Information about rules that the service is using to sample requests.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
