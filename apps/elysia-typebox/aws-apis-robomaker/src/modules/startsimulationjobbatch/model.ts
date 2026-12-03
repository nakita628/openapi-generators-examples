import { t, type UnwrapSchema } from 'elysia'
import {
  BatchTimeoutInSecondsSchema,
  MaxConcurrencySchema,
  SimulationJobRequestSchema,
  TagValueSchema,
} from '../../components/schemas'

export const StartsimulationjobbatchModel = {
  StartSimulationJobBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSimulationJobBatchBody: t.Object({
    clientRequestToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    batchPolicy: t.Optional(
      t.Object(
        {
          timeoutInSeconds: t.Optional(t.Intersect([BatchTimeoutInSecondsSchema, t.Unknown()])),
          maxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
        },
        { description: 'Information about the batch policy.' },
      ),
    ),
    createSimulationJobRequests: t.Array(SimulationJobRequestSchema, {
      minItems: 1,
      maxItems: 1000,
      description: 'A list of simulation job requests to create in the batch.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the deployment job batch.',
      }),
    ),
  }),
} as const

export type StartsimulationjobbatchModel = {
  [k in keyof typeof StartsimulationjobbatchModel]: UnwrapSchema<
    (typeof StartsimulationjobbatchModel)[k]
  >
}
