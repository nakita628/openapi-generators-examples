import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RegisterWebhookWithThirdPartyInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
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
      'x-amz-target': Type.Literal('CodePipeline_20150709.RegisterWebhookWithThirdParty'),
    }),
  ),
  tbValidator('json', RegisterWebhookWithThirdPartyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
