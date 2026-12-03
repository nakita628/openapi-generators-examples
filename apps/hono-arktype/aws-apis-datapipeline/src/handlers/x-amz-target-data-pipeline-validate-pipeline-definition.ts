import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ValidatePipelineDefinitionInputSchema } from '../components'

export const xAmzTargetDataPipelineValidatePipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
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
      'x-amz-target': "'DataPipeline.ValidatePipelineDefinition'",
    }),
  ),
  sValidator('json', ValidatePipelineDefinitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
