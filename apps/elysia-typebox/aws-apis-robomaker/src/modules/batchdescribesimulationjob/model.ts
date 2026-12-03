import { t, type UnwrapSchema } from 'elysia'
import { ArnSchema } from '../../components/schemas'

export const BatchdescribesimulationjobModel = {
  BatchDescribeSimulationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDescribeSimulationJobBody: t.Object({
    jobs: t.Array(ArnSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
    }),
  }),
} as const

export type BatchdescribesimulationjobModel = {
  [k in keyof typeof BatchdescribesimulationjobModel]: UnwrapSchema<
    (typeof BatchdescribesimulationjobModel)[k]
  >
}
