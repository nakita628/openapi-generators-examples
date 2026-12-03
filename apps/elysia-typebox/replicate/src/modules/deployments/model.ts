import { t, type UnwrapSchema } from 'elysia'
import { SchemasDeploymentResponseSchema } from '../../components/schemas'

export const DeploymentsModel = {
  deploymentsListResponse200: t.Object({
    next: t.Optional(
      t.Union([
        t.String({ description: 'A URL pointing to the next page of deployment objects if any' }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          description: 'A URL pointing to the previous page of deployment objects if any',
        }),
        t.Null(),
      ]),
    ),
    results: t.Optional(
      t.Array(SchemasDeploymentResponseSchema, {
        description: 'An array containing a page of deployment objects',
      }),
    ),
  }),
  deploymentsCreateBody: t.Object({
    hardware: t.String({
      description:
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
    }),
    max_instances: t.Integer({
      minimum: 0,
      maximum: 20,
      description: 'The maximum number of instances for scaling.',
    }),
    min_instances: t.Integer({
      minimum: 0,
      maximum: 5,
      description: 'The minimum number of instances for scaling.',
    }),
    model: t.String({
      description: 'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
    }),
    name: t.String({ description: 'The name of the deployment.' }),
    version: t.String({
      description: 'The 64-character string ID of the model version that you want to deploy.',
    }),
  }),
  deploymentsGetParams: t.Object({ deployment_owner: t.String(), deployment_name: t.String() }),
  deploymentsDeleteParams: t.Object({ deployment_owner: t.String(), deployment_name: t.String() }),
  deploymentsUpdateParams: t.Object({ deployment_owner: t.String(), deployment_name: t.String() }),
  deploymentsUpdateBody: t.Object({
    hardware: t.Optional(
      t.String({
        description:
          'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      }),
    ),
    max_instances: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 20,
        description: 'The maximum number of instances for scaling.',
      }),
    ),
    min_instances: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 5,
        description: 'The minimum number of instances for scaling.',
      }),
    ),
    version: t.Optional(
      t.String({ description: 'The ID of the model version that you want to deploy' }),
    ),
  }),
  deploymentsPredictionsCreateParams: t.Object({
    deployment_owner: t.String(),
    deployment_name: t.String(),
  }),
  deploymentsPredictionsCreateHeaders: t.Object({
    prefer: t.Optional(t.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', example: 'wait=5' })),
    'cancel-after': t.Optional(t.String({ example: '5m' })),
  }),
} as const

export type DeploymentsModel = {
  [k in keyof typeof DeploymentsModel]: UnwrapSchema<(typeof DeploymentsModel)[k]>
}
