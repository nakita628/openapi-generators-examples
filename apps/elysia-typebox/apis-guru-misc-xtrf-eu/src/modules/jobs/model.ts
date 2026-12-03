import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  getJobDetailsParams: t.Object({ jobId: t.String() }),
  updateDatesParams: t.Object({ jobId: t.String() }),
  getJobFilesParams: t.Object({ jobId: t.String() }),
  assignFileToJobOutputParams: t.Object({ jobId: t.String() }),
  getJobFiles_1Params: t.Object({
    jobId: t.String(),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateInstructionsParams: t.Object({ jobId: t.String() }),
  changeStatusParams: t.Object({ jobId: t.String() }),
  assignVendorParams: t.Object({ jobId: t.String() }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
