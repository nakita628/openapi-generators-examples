import { t, type UnwrapSchema } from 'elysia'
import { ImportJobSchema } from '../../components/schemas'

export const JobsModel = {
  GetImportJobsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
  }),
  GetImportJobsResponse200: t.Array(ImportJobSchema),
  getJobsByIdParams: t.Object({ id: t.String() }),
  postJobsByIdParams: t.Object({ id: t.String() }),
  DeleteImportJobParams: t.Object({ id: t.String() }),
  ActivateImportJobParams: t.Object({ id: t.String() }),
  StartImportJobParams: t.Object({ id: t.String() }),
  StopImportJobParams: t.Object({ id: t.String() }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
