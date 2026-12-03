import { t, type UnwrapSchema } from 'elysia'

export const ProvisioningjobsModel = {
  getProvisioningjobsByJobIdParams: t.Object({ jobId: t.String() }),
  getProvisioningjobsByJobIdQuery: t.Object({ job_id: t.String({ format: 'uuid' }) }),
} as const

export type ProvisioningjobsModel = {
  [k in keyof typeof ProvisioningjobsModel]: UnwrapSchema<(typeof ProvisioningjobsModel)[k]>
}
