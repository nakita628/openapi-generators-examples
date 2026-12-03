import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SchemasPredictionRequestSchema } from '../components'

export const deploymentsHandler = new Hono()
  .get('/deployments', (c) => { throw new Error('Not implemented') })
  .post(
    '/deployments',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardware: Schema.String.annotate({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          }),
          max_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({ description: 'The maximum number of instances for scaling.' }),
          min_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The minimum number of instances for scaling.' }),
          model: Schema.String.annotate({
            description:
              'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          }),
          name: Schema.String.annotate({ description: 'The name of the deployment.' }),
          version: Schema.String.annotate({
            description: 'The 64-character string ID of the model version that you want to deploy.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardware: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            }),
          ),
          max_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(20),
            ).annotate({ description: 'The maximum number of instances for scaling.' }),
          ),
          min_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({ description: 'The minimum number of instances for scaling.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the model version that you want to deploy',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^wait(=([1-9]|[1-9][0-9]|60))?$/)).annotate({
              jsonSchemaExamples: ['wait=5'],
            }),
          ),
          'cancel-after': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5m'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchemasPredictionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
