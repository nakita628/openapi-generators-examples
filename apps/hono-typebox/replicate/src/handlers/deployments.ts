import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SchemasPredictionRequestSchema } from '../components'

export const deploymentsHandler = new Hono()
  .get('/deployments', (c) => { throw new Error('Not implemented') })
  .post(
    '/deployments',
    tbValidator(
      'json',
      Type.Object({
        hardware: Type.String({
          description:
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
        }),
        max_instances: Type.Integer({
          minimum: 0,
          maximum: 20,
          description: 'The maximum number of instances for scaling.',
        }),
        min_instances: Type.Integer({
          minimum: 0,
          maximum: 5,
          description: 'The minimum number of instances for scaling.',
        }),
        model: Type.String({
          description: 'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
        }),
        name: Type.String({ description: 'The name of the deployment.' }),
        version: Type.String({
          description: 'The 64-character string ID of the model version that you want to deploy.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    tbValidator(
      'param',
      Type.Object({ deployment_owner: Type.String(), deployment_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    tbValidator(
      'param',
      Type.Object({ deployment_owner: Type.String(), deployment_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    tbValidator(
      'param',
      Type.Object({ deployment_owner: Type.String(), deployment_name: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hardware: Type.Optional(
          Type.String({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          }),
        ),
        max_instances: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 20,
            description: 'The maximum number of instances for scaling.',
          }),
        ),
        min_instances: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 5,
            description: 'The minimum number of instances for scaling.',
          }),
        ),
        version: Type.Optional(
          Type.String({ description: 'The ID of the model version that you want to deploy' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    tbValidator(
      'param',
      Type.Object({ deployment_owner: Type.String(), deployment_name: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        prefer: Type.Optional(
          Type.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', examples: ['wait=5'] }),
        ),
        'cancel-after': Type.Optional(Type.String({ examples: ['5m'] })),
      }),
    ),
    tbValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
