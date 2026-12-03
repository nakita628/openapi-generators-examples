import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateModelBiasJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateModelBiasJobDefinition'",
    }),
  ),
  sValidator('json', CreateModelBiasJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
