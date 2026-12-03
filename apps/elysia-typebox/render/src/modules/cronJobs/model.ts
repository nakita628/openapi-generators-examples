import { t, type UnwrapSchema } from 'elysia'

export const CronJobsModel = {
  runCronJobParams: t.Object({ cronJobId: t.String() }),
  cancelCronJobRunParams: t.Object({ cronJobId: t.String() }),
} as const

export type CronJobsModel = {
  [k in keyof typeof CronJobsModel]: UnwrapSchema<(typeof CronJobsModel)[k]>
}
