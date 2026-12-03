import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, PhoneNumberBlocksJobSchema } from '../../components/schemas'

export const PhoneNumberBlocksModel = {
  listPhoneNumberBlocksJobsQuery: t.Object({
    'filter[type]': t.Optional(
      t.Literal('delete_phone_number_block', {
        example: 'delete_phone_number_block',
        description: 'Identifies the type of the background job.',
      }),
    ),
    'filter[status]': t.Optional(
      t.UnionEnum(['pending', 'in_progress', 'completed', 'failed'], {
        example: 'in_progress',
        description: 'Identifies the status of the background job.',
        default: undefined,
      }),
    ),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    sort: t.Optional(t.Literal('created_at', { example: 'created_at' })),
  }),
  listPhoneNumberBlocksJobsResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneNumberBlocksJobSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Phone Number Blocks Background Jobs Response' },
  ),
  createPhoneNumberBlocksJobDeletePhoneNumberBlockResponse202: t.Object(
    { data: t.Optional(PhoneNumberBlocksJobSchema) },
    { title: 'Phone Number Blocks Job Delete Phone Number Block' },
  ),
  retrievePhoneNumberBlocksJobParams: t.Object({ id: t.String() }),
  retrievePhoneNumberBlocksJobResponse200: t.Object(
    { data: t.Optional(PhoneNumberBlocksJobSchema) },
    { title: 'Phone Number Blocks Job' },
  ),
} as const

export type PhoneNumberBlocksModel = {
  [k in keyof typeof PhoneNumberBlocksModel]: UnwrapSchema<(typeof PhoneNumberBlocksModel)[k]>
}
