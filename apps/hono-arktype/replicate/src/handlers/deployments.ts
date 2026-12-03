import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SchemasPredictionRequestSchema } from '../components'

export const deploymentsHandler = new Hono()
  .get('/deployments', (c) => { throw new Error('Not implemented') })
  .post(
    '/deployments',
    sValidator(
      'json',
      type({
        hardware: type('string').describe(
          'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
        ),
        max_instances: type('number.integer >= 0 & number.integer <= 20').describe(
          'The maximum number of instances for scaling.',
        ),
        min_instances: type('number.integer >= 0 & number.integer <= 5').describe(
          'The minimum number of instances for scaling.',
        ),
        model: type('string').describe(
          'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
        ),
        name: type('string').describe('The name of the deployment.'),
        version: type('string').describe(
          'The 64-character string ID of the model version that you want to deploy.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', type({ deployment_owner: 'string', deployment_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', type({ deployment_owner: 'string', deployment_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', type({ deployment_owner: 'string', deployment_name: 'string' })),
    sValidator(
      'json',
      type({
        'hardware?': type('string').describe(
          'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
        ),
        'max_instances?': type('number.integer >= 0 & number.integer <= 20').describe(
          'The maximum number of instances for scaling.',
        ),
        'min_instances?': type('number.integer >= 0 & number.integer <= 5').describe(
          'The minimum number of instances for scaling.',
        ),
        'version?': type('string').describe('The ID of the model version that you want to deploy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    sValidator('param', type({ deployment_owner: 'string', deployment_name: 'string' })),
    sValidator(
      'header',
      type({
        'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
        'cancel-after?': 'string',
      }),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
