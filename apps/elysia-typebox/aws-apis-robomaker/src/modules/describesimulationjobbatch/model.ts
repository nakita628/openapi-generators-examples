import { t, type UnwrapSchema } from 'elysia'

export const DescribesimulationjobbatchModel = {
  DescribeSimulationJobBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSimulationJobBatchBody: t.Object({
    batch: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The id of the batch to describe.',
    }),
  }),
} as const

export type DescribesimulationjobbatchModel = {
  [k in keyof typeof DescribesimulationjobbatchModel]: UnwrapSchema<
    (typeof DescribesimulationjobbatchModel)[k]
  >
}
