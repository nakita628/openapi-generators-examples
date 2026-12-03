import { t, type UnwrapSchema } from 'elysia'
import {
  AddressSchema,
  PaginationMetaSchema,
  ValidateAddressResultSchema,
} from '../../components/schemas'

export const AddressesModel = {
  findAddresssQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[customer_reference][eq]': t.Optional(t.String()),
    'filter[customer_reference][contains]': t.Optional(t.String()),
    'filter[used_as_emergency]': t.Optional(t.String({ default: 'null' })),
    'filter[street_address][contains]': t.Optional(t.String({ default: 'null' })),
    'filter[address_book][eq]': t.Optional(t.String({ default: 'null' })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'], {
        example: 'street_address',
        default: 'created_at',
      }),
    ),
  }),
  findAddresssResponse200: t.Object({
    data: t.Optional(t.Array(AddressSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  CreateAddressResponse200: t.Object({ data: t.Optional(AddressSchema) }),
  validateAddressResponse200: t.Object(
    { data: t.Optional(ValidateAddressResultSchema) },
    { title: 'Validate address action response' },
  ),
  getAddressParams: t.Object({ id: t.String() }),
  getAddressResponse200: t.Object({ data: t.Optional(AddressSchema) }),
  DeleteAddressParams: t.Object({ id: t.String() }),
  DeleteAddressResponse200: t.Object({ data: t.Optional(AddressSchema) }),
} as const

export type AddressesModel = {
  [k in keyof typeof AddressesModel]: UnwrapSchema<(typeof AddressesModel)[k]>
}
