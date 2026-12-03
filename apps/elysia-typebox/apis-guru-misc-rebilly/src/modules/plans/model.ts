import { t, type UnwrapSchema } from 'elysia'
import { PlanSchema } from '../../components/schemas'

export const PlansModel = {
  GetPlanCollectionQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
  }),
  GetPlanCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetPlanCollectionResponse200: t.Array(PlanSchema),
  PostPlanHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetPlanParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetPlanHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutPlanParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PutPlanHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeletePlanParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  DeletePlanHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
