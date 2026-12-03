import { t, type UnwrapSchema } from 'elysia'
import { JobTypeSchema } from '../../components/schemas'

export const JobtypesModel = { getJobTypesResponse200: t.Array(JobTypeSchema) } as const

export type JobtypesModel = {
  [k in keyof typeof JobtypesModel]: UnwrapSchema<(typeof JobtypesModel)[k]>
}
