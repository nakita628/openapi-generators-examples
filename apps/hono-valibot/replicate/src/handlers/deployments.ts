import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SchemasPredictionRequestSchema } from '../components'

export const deploymentsHandler = new Hono()
  .get('/deployments', (c) => { throw new Error('Not implemented') })
  .post(
    '/deployments',
    sValidator(
      'json',
      v.object({
        hardware: v.pipe(
          v.string(),
          v.description(
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          ),
        ),
        max_instances: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
          v.description('The maximum number of instances for scaling.'),
        ),
        min_instances: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
          v.description('The minimum number of instances for scaling.'),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the deployment.')),
        version: v.pipe(
          v.string(),
          v.description('The 64-character string ID of the model version that you want to deploy.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', v.object({ deployment_owner: v.string(), deployment_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', v.object({ deployment_owner: v.string(), deployment_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', v.object({ deployment_owner: v.string(), deployment_name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          hardware: v.pipe(
            v.string(),
            v.description(
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            ),
          ),
          max_instances: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
            v.description('The maximum number of instances for scaling.'),
          ),
          min_instances: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
            v.description('The minimum number of instances for scaling.'),
          ),
          version: v.pipe(
            v.string(),
            v.description('The ID of the model version that you want to deploy'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    sValidator('param', v.object({ deployment_owner: v.string(), deployment_name: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          prefer: v.pipe(
            v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
            v.metadata({ examples: ['wait=5'] }),
          ),
          'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
        }),
      ),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
