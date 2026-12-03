import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateMatchmakingRuleSetInputSchema } from '../components'

export const xAmzTargetGameLiftCreateMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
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
      'x-amz-target': Type.Literal('GameLift.CreateMatchmakingRuleSet'),
    }),
  ),
  tbValidator('json', CreateMatchmakingRuleSetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
