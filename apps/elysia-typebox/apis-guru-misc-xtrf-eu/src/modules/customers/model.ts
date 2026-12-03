import { t, type UnwrapSchema } from 'elysia'

export const CustomersModel = {
  getAllNamesWithIdsQuery: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAllIds_2Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    nameEquals: t.Optional(t.String()),
    emailEquals: t.Optional(t.String()),
  }),
  getAllIds_1Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getById_1Params: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_1Params: t.Object({ personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  delete_3Params: t.Object({ personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getContactParams: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateContactParams: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomFieldsParams: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomFieldsParams: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_4Params: t.Object({
    priceListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getById_2Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getById_2Query: t.Object({ embed: t.Optional(t.String()) }),
  update_2Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_5Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAddressParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateAddressParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCategoriesParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCategoriesParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContact_1Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateContact_1Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCorrespondenceAddressParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCorrespondenceAddressParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomFields_1Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomFields_1Params: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomFieldParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    customFieldKey: t.String(),
  }),
  updateCustomFieldParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    customFieldKey: t.String(),
  }),
  getIndustriesParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateIndustriesParams: t.Object({
    customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type CustomersModel = {
  [k in keyof typeof CustomersModel]: UnwrapSchema<(typeof CustomersModel)[k]>
}
