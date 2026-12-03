import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SchemasPredictionRequestSchema } from '../components'

export const deploymentsHandler = new Hono()
  .get('/deployments', (c) => { throw new Error('Not implemented') })
  .post(
    '/deployments',
    sValidator(
      'json',
      z.object({
        hardware: z
          .string()
          .meta({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          }),
        max_instances: z
          .int()
          .min(0)
          .max(20)
          .meta({ description: 'The maximum number of instances for scaling.' }),
        min_instances: z
          .int()
          .min(0)
          .max(5)
          .meta({ description: 'The minimum number of instances for scaling.' }),
        model: z
          .string()
          .meta({
            description:
              'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          }),
        name: z.string().meta({ description: 'The name of the deployment.' }),
        version: z
          .string()
          .meta({
            description: 'The 64-character string ID of the model version that you want to deploy.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', z.object({ deployment_owner: z.string(), deployment_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', z.object({ deployment_owner: z.string(), deployment_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator('param', z.object({ deployment_owner: z.string(), deployment_name: z.string() })),
    sValidator(
      'json',
      z.object({
        hardware: z
          .string()
          .meta({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          })
          .exactOptional(),
        max_instances: z
          .int()
          .min(0)
          .max(20)
          .meta({ description: 'The maximum number of instances for scaling.' })
          .exactOptional(),
        min_instances: z
          .int()
          .min(0)
          .max(5)
          .meta({ description: 'The minimum number of instances for scaling.' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'The ID of the model version that you want to deploy' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    sValidator('param', z.object({ deployment_owner: z.string(), deployment_name: z.string() })),
    sValidator(
      'header',
      z.object({
        prefer: z
          .string()
          .regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)
          .meta({ examples: ['wait=5'] })
          .exactOptional(),
        'cancel-after': z
          .string()
          .meta({ examples: ['5m'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
