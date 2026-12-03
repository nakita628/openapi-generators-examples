import { Elysia } from 'elysia'
import {
  AddressSchema,
  AddressDeletionSchema,
  AddressEditableSchema,
  AddressEditableIntlSchema,
  AddressEditableUsSchema,
  AddressFieldsIntlSchema,
  AddressFieldsUsSchema,
  AddressIntlSchema,
  AddressUsSchema,
  AdrIdSchema,
  CompanySchema,
  CountSchema,
  CountryExtendedSchema,
  DateCreatedSchema,
  DateFilterSchema,
  DateModifiedSchema,
  DeletedSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  ListSchema,
  LobBaseSchema,
  MetadataSchema,
  ObjectSchema,
  ResourceDescriptionSchema,
} from '../../components/schemas'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .model({
    Address: AddressSchema,
    AddressDeletion: AddressDeletionSchema,
    AddressEditable: AddressEditableSchema,
    AddressEditableIntl: AddressEditableIntlSchema,
    AddressEditableUs: AddressEditableUsSchema,
    AddressFieldsIntl: AddressFieldsIntlSchema,
    AddressFieldsUs: AddressFieldsUsSchema,
    AddressIntl: AddressIntlSchema,
    AddressUs: AddressUsSchema,
    AdrId: AdrIdSchema,
    Company: CompanySchema,
    Count: CountSchema,
    CountryExtended: CountryExtendedSchema,
    DateCreated: DateCreatedSchema,
    DateFilter: DateFilterSchema,
    DateModified: DateModifiedSchema,
    Deleted: DeletedSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    List: ListSchema,
    LobBase: LobBaseSchema,
    Metadata: MetadataSchema,
    Object: ObjectSchema,
    ResourceDescription: ResourceDescriptionSchema,
  })
  .get('/addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: AddressesModel.addresses_listQuery,
    response: { 200: AddressesModel.addresses_listResponse200, default: 'Error' },
    detail: {
      tags: ['Addresses'],
      summary: 'List',
      description:
        'Returns a list of your addresses. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
      operationId: 'addresses_list',
    },
  })
  .post('/addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddressEditable',
    response: { 200: 'Address', default: 'Error' },
    detail: {
      tags: ['Addresses'],
      summary: 'Create',
      description: 'Creates a new address given information',
      operationId: 'address_create',
    },
  })
  .get('/addresses/:adr_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.address_retrieveParams,
    response: { 200: 'Address', default: 'Error' },
    detail: {
      tags: ['Addresses'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      operationId: 'address_retrieve',
    },
  })
  .delete('/addresses/:adr_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.address_deleteParams,
    response: { 200: 'AddressDeletion', default: 'Error' },
    detail: {
      tags: ['Addresses'],
      summary: 'Delete',
      description:
        'Deletes the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      operationId: 'address_delete',
    },
  })
