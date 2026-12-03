import { Elysia, t } from 'elysia'
import {
  AddressDTOSchema,
  CategoriesDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  CustomerAccountingDTOSchema,
  CustomerContactEmailsDTOSchema,
  CustomerDTOSchema,
  CustomerPersonDTOSchema,
  CustomerResponsiblePersonsDTOSchema,
  CustomerTaxNoDTOSchema,
  PersonContactDTOSchema,
  PersonContactEmailsDTOSchema,
} from '../../components/schemas'
import { CustomersModel } from './model'

export const customers = new Elysia()
  .model({
    AddressDTO: AddressDTOSchema,
    CategoriesDTO: CategoriesDTOSchema,
    ContactDTO: ContactDTOSchema,
    CustomFieldDTO: CustomFieldDTOSchema,
    CustomFieldsDTO: CustomFieldsDTOSchema,
    CustomerAccountingDTO: CustomerAccountingDTOSchema,
    CustomerContactEmailsDTO: CustomerContactEmailsDTOSchema,
    CustomerDTO: CustomerDTOSchema,
    CustomerPersonDTO: CustomerPersonDTOSchema,
    CustomerResponsiblePersonsDTO: CustomerResponsiblePersonsDTOSchema,
    CustomerTaxNoDTO: CustomerTaxNoDTOSchema,
    PersonContactDTO: PersonContactDTOSchema,
    PersonContactEmailsDTO: PersonContactEmailsDTOSchema,
  })
  .get('/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomersModel.getAllNamesWithIdsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns list of simple clients representations',
      description: 'Returns list of simple clients representations',
      operationId: 'getAllNamesWithIds',
    },
  })
  .post('/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Creates a new client.',
      description:
        'Creates a new client. All available fields are presented in PUT request.<p>\n  Required fields:\n  <ul>\n    <li>name</li>\n    <li>fullName</li>\n    <li>contact -> emails -> primary</li>\n  </ul>\n</p>\n',
      operationId: 'create_3',
    },
  })
  .get('/customers/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomersModel.getAllIds_2Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: "Returns clients' internal identifiers.",
      description: "Returns clients' internal identifiers.",
      operationId: 'getAllIds_2',
    },
  })
  .post('/customers/persons', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Creates a new person.',
      description:
        'Creates a new person. Required fields are presented in the example. Other fields (from PUT) may also be specified here.',
      operationId: 'create_2',
    },
  })
  .post('/customers/persons/accessToken', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Generates a single use sign-in token.',
      description:
        "Generates a single use sign-in token for the customer person found for given login or e-mail. Returns 'url' and 'token' which allows to sign-in to customer portal as this person. Token is valid for two minutes and can be used only once. To sign-in to customer portal you should post 'token' provided as the 'accessToken' form param to the 'url' using POST method.Detailed description is available in the Customer API <a href=\"/api-doc/customer-api/authentication\">authentication</a>.",
      operationId: 'generateSingleUseSignInToken',
    },
  })
  .get('/customers/persons/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomersModel.getAllIds_1Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: "Returns persons' internal identifiers.",
      description: "Returns persons' internal identifiers.",
      operationId: 'getAllIds_1',
    },
  })
  .get('/customers/persons/:personId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getById_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns person details.',
      description: 'Returns person details.',
      operationId: 'getById_1',
    },
  })
  .put('/customers/persons/:personId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.update_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates an existing person.',
      description:
        'Only specified fields will be changed. One may not specify embeddable fields here - use separate API calls for updating them.',
      operationId: 'update_1',
    },
  })
  .delete('/customers/persons/:personId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.delete_3Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Removes a person.',
      description: 'Removes a person.',
      operationId: 'delete_3',
    },
  })
  .get('/customers/persons/:personId/contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getContactParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns contact of a given person.',
      description: 'Returns contact of a given person.',
      operationId: 'getContact',
    },
  })
  .put('/customers/persons/:personId/contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateContactParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates contact of a given person.',
      description:
        'Updates contact of a given person. Sets that this person uses specific address and contact (not the one from customer).',
      operationId: 'updateContact',
    },
  })
  .get('/customers/persons/:personId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomFieldsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns custom fields of a given person.',
      description: 'Returns custom fields of a given person.',
      operationId: 'getCustomFields',
    },
  })
  .put('/customers/persons/:personId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCustomFieldsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates custom fields of a given person.',
      description: 'Updates custom fields of a given person.',
      operationId: 'updateCustomFields',
    },
  })
  .delete('/customers/priceLists/:priceListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.delete_4Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Removes a customer price list.',
      description: 'Removes a customer price list.',
      operationId: 'delete_4',
    },
  })
  .get('/customers/:customerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getById_2Params,
    query: CustomersModel.getById_2Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns client details.',
      description: 'Returns client details.',
      operationId: 'getById_2',
    },
  })
  .put('/customers/:customerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.update_2Params,
    body: 'CustomerDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates an existing client.',
      description:
        'Only specified fields will be changed (id is required). One may not specify embeddable fields here - use separate API calls for updating them.',
      operationId: 'update_2',
    },
  })
  .delete('/customers/:customerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.delete_5Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Removes a client.',
      description: 'Removes a client.',
      operationId: 'delete_5',
    },
  })
  .get('/customers/:customerId/address', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getAddressParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns address of a given client.',
      description: 'Returns address of a given client.',
      operationId: 'getAddress',
    },
  })
  .put('/customers/:customerId/address', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateAddressParams,
    body: 'AddressDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates address of a given client.',
      description: 'Updates address of a given client.',
      operationId: 'updateAddress',
    },
  })
  .get('/customers/:customerId/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCategoriesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns categories of a given client.',
      description: 'Returns categories of a given client.',
      operationId: 'getCategories',
    },
  })
  .put('/customers/:customerId/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCategoriesParams,
    body: 'CategoriesDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates categories of a given client.',
      description: 'Updates categories of a given client.',
      operationId: 'updateCategories',
    },
  })
  .get('/customers/:customerId/contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getContact_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns contact of a given client.',
      description: 'Returns contact of a given client.',
      operationId: 'getContact_1',
    },
  })
  .put('/customers/:customerId/contact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateContact_1Params,
    body: 'ContactDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates contact of a given client.',
      description: 'Updates contact of a given client.',
      operationId: 'updateContact_1',
    },
  })
  .get('/customers/:customerId/correspondenceAddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCorrespondenceAddressParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns correspondence address of a given client.',
      description: 'Returns correspondence address of a given client.',
      operationId: 'getCorrespondenceAddress',
    },
  })
  .put('/customers/:customerId/correspondenceAddress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCorrespondenceAddressParams,
    body: 'AddressDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates correspondence address of a given client.',
      description: 'Updates correspondence address of a given client.',
      operationId: 'updateCorrespondenceAddress',
    },
  })
  .get('/customers/:customerId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomFields_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns custom fields of a given client.',
      description: 'Returns custom fields of a given client.',
      operationId: 'getCustomFields_1',
    },
  })
  .put('/customers/:customerId/customFields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCustomFields_1Params,
    body: 'CustomFieldsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates custom fields of a given client.',
      description: 'Updates custom fields of a given client.',
      operationId: 'updateCustomFields_1',
    },
  })
  .get('/customers/:customerId/customFields/:customFieldKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomFieldParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns custom field of a given client.',
      description: 'Returns custom field of a given client.',
      operationId: 'getCustomField',
    },
  })
  .put('/customers/:customerId/customFields/:customFieldKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCustomFieldParams,
    body: 'CustomFieldDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates given custom field of a given client.',
      description: 'Updates given custom field of a given client.',
      operationId: 'updateCustomField',
    },
  })
  .get('/customers/:customerId/industries', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getIndustriesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Returns industries of a given client.',
      description: 'Returns industries of a given client.',
      operationId: 'getIndustries',
    },
  })
  .put('/customers/:customerId/industries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateIndustriesParams,
    body: 'CategoriesDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Updates industries of a given client.',
      description: 'Updates industries of a given client.',
      operationId: 'updateIndustries',
    },
  })
