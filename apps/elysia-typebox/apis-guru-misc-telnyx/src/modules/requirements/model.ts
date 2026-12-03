import { t, type UnwrapSchema } from 'elysia'
import {
  DocReqsRequirementSchema,
  DocReqsRequirementListSchema,
  PaginationMetaSchema,
} from '../../components/schemas'

export const RequirementsModel = {
  listRequirementsQuery: t.Object({
    'filter[country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[phone_number_type]': t.Optional(
      t.UnionEnum(['local', 'national', 'toll-free'], { example: 'local', default: undefined }),
    ),
    'filter[action]': t.Optional(
      t.UnionEnum(['ordering', 'porting'], { example: 'porting', default: undefined }),
    ),
    'sort[]': t.Optional(
      t.UnionEnum(['action', 'country_code', 'locality', 'phone_number_type'], {
        example: 'country_code',
        default: undefined,
      }),
    ),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listRequirementsResponse200: t.Object({
    data: t.Optional(DocReqsRequirementListSchema),
    meta: t.Optional(PaginationMetaSchema),
  }),
  docReqsRetrieveDocumentRequirementsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  docReqsRetrieveDocumentRequirementsResponse200: t.Object({
    data: t.Optional(DocReqsRequirementSchema),
  }),
} as const

export type RequirementsModel = {
  [k in keyof typeof RequirementsModel]: UnwrapSchema<(typeof RequirementsModel)[k]>
}
