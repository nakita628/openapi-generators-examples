import { t, type UnwrapSchema } from 'elysia'

export const ClusterModel = {
  getClusterSolutionParams: t.Object({ jobId: t.String() }),
  getClusterSolutionResponse404: t.Object({
    message: t.Optional(
      t.String({
        example: 'Invalid job_id 73314c89-ee4b-459c-aca4-0ad6d6e558da',
        description: 'Error message',
      }),
    ),
    status: t.Optional(
      t.String({ example: 'finished', description: 'status', default: 'finished' }),
    ),
  }),
} as const

export type ClusterModel = {
  [k in keyof typeof ClusterModel]: UnwrapSchema<(typeof ClusterModel)[k]>
}
