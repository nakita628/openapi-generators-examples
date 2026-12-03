import { t, type UnwrapSchema } from 'elysia'

export const VrpModel = {
  getSolutionParams: t.Object({ jobId: t.String() }),
  getSolutionResponse404: t.Object({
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

export type VrpModel = { [k in keyof typeof VrpModel]: UnwrapSchema<(typeof VrpModel)[k]> }
