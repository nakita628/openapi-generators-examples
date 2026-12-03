import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  GetBatchJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewBatchJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteBatchJobParams: t.Object({ JobId: t.String() }),
  DeleteBatchJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetBatchJobInfoParams: t.Object({ JobId: t.String() }),
  GetBatchJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetBatchJobProgressParams: t.Object({ JobId: t.String() }),
  GetBatchJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetBatchJobStatusParams: t.Object({ JobId: t.String() }),
  GetBatchJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewCisJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisJobParams: t.Object({ JobId: t.String() }),
  DeleteCisJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisJobInfoParams: t.Object({ JobId: t.String() }),
  GetCisJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisJobProgressParams: t.Object({ JobId: t.String() }),
  GetCisJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisJobStatusParams: t.Object({ JobId: t.String() }),
  GetCisJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewDpsJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteDpsJobParams: t.Object({ JobId: t.String() }),
  DeleteDpsJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsJobInfoParams: t.Object({ JobId: t.String() }),
  GetDpsJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsJobProgressParams: t.Object({ JobId: t.String() }),
  GetDpsJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsJobStatusParams: t.Object({ JobId: t.String() }),
  GetDpsJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerJobsParams: t.Object({ EmployerId: t.String() }),
  GetEmployerJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerJobsResponse200: t.File(),
  GetPayRunJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewPayRunJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayRunJobParams: t.Object({ JobId: t.String() }),
  DeletePayRunJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunJobInfoParams: t.Object({ JobId: t.String() }),
  GetPayRunJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunJobProgressParams: t.Object({ JobId: t.String() }),
  GetPayRunJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunJobStatusParams: t.Object({ JobId: t.String() }),
  GetPayRunJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewRtiJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteRtiJobParams: t.Object({ JobId: t.String() }),
  DeleteRtiJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiJobInfoParams: t.Object({ JobId: t.String() }),
  GetRtiJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiJobProgressParams: t.Object({ JobId: t.String() }),
  GetRtiJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiJobStatusParams: t.Object({ JobId: t.String() }),
  GetRtiJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyJobsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewThirdPartyJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteThirdPartyJobParams: t.Object({ JobId: t.String() }),
  DeleteThirdPartyJobHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyJobInfoParams: t.Object({ JobId: t.String() }),
  GetThirdPartyJobInfoHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyJobProgressParams: t.Object({ JobId: t.String() }),
  GetThirdPartyJobProgressHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyJobStatusParams: t.Object({ JobId: t.String() }),
  GetThirdPartyJobStatusHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
