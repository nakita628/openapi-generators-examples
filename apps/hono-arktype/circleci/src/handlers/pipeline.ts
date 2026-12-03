import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    sValidator(
      'query',
      type({
        'org-slug?': 'string',
        'page-token?': 'string',
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pipeline/continue',
    sValidator(
      'json',
      type({
        'continuation-key': type('string').describe('A pipeline continuation key.'),
        configuration: type('string').describe('A configuration string for the pipeline.'),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    sValidator('param', type({ 'pipeline-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    sValidator('param', type({ 'pipeline-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    sValidator('param', type({ 'pipeline-id': 'string.uuid' })),
    sValidator('query', type({ 'page-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    sValidator('param', type({ pipeline_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
