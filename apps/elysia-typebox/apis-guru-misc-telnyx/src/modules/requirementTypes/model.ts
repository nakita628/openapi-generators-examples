import { t, type UnwrapSchema } from 'elysia'
import {
  DocReqsRequirementTypeSchema,
  DocReqsRequirementTypeListSchema,
  PaginationMetaSchema,
} from '../../components/schemas'

export const RequirementTypesModel = {
  docReqsListRequirementTypesQuery: t.Object({
    'filter[name][contains]': t.Optional(t.String({ example: 'utility bill' })),
    'sort[]': t.Optional(
      t.UnionEnum(['created_at', 'name', 'updated_at'], {
        example: 'country_code',
        default: undefined,
      }),
    ),
  }),
  docReqsListRequirementTypesResponse200: t.Object({
    data: t.Optional(DocReqsRequirementTypeListSchema),
    meta: t.Optional(PaginationMetaSchema),
  }),
  docReqsRetrieveRequirementTypeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  docReqsRetrieveRequirementTypeResponse200: t.Object({
    data: t.Optional(DocReqsRequirementTypeSchema),
  }),
} as const

export type RequirementTypesModel = {
  [k in keyof typeof RequirementTypesModel]: UnwrapSchema<(typeof RequirementTypesModel)[k]>
}
