import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AddressCreateSchema,
  ErrorSchema,
  PaginationMetaSchema,
  PhoneNumber2Schema,
  ValidateAddressSchema,
  ValidateAddress2Schema,
  ValidateAddressRequestSchema,
  ValidateAddressResultSchema,
  AddressBookSchema,
  AdministrativeAreaSchema,
  BoroughSchema,
  BusinessNameSchema,
  CountryCodeSchema,
  CustomerReferenceSchema,
  ExtendedAddressSchema,
  FirstNameSchema,
  LastNameSchema,
  LocalitySchema,
  NeighborhoodSchema,
  PostalCodeSchema,
  StreetAddressSchema,
} from '../../components/schemas'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .model({
    Address: AddressSchema,
    AddressCreate: AddressCreateSchema,
    Error: ErrorSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumber2: PhoneNumber2Schema,
    ValidateAddress: ValidateAddressSchema,
    ValidateAddress2: ValidateAddress2Schema,
    ValidateAddressRequest: ValidateAddressRequestSchema,
    ValidateAddressResult: ValidateAddressResultSchema,
    AddressBook: AddressBookSchema,
    AdministrativeArea: AdministrativeAreaSchema,
    Borough: BoroughSchema,
    BusinessName: BusinessNameSchema,
    CountryCode: CountryCodeSchema,
    CustomerReference: CustomerReferenceSchema,
    ExtendedAddress: ExtendedAddressSchema,
    FirstName: FirstNameSchema,
    LastName: LastNameSchema,
    Locality: LocalitySchema,
    Neighborhood: NeighborhoodSchema,
    PostalCode: PostalCodeSchema,
    StreetAddress: StreetAddressSchema,
  })
  .get('/addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: AddressesModel.findAddresssQuery,
    response: {
      200: AddressesModel.findAddresssResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Addresses'],
      summary: 'List all addresses',
      description: 'Returns a list of your addresses.',
      operationId: 'findAddresss',
    },
  })
  .post('/addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddressCreate',
    response: { 200: AddressesModel.CreateAddressResponse200, 422: t.Void() },
    detail: {
      tags: ['Addresses'],
      summary: 'Creates an address',
      description: 'Creates an address.',
      operationId: 'CreateAddress',
    },
  })
  .post('/addresses/actions/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidateAddressRequest',
    response: { 200: AddressesModel.validateAddressResponse200, 422: t.Void() },
    detail: {
      tags: ['Addresses'],
      summary: 'Validate an address',
      description: 'Validates an address for emergency services.',
      operationId: 'validateAddress',
    },
  })
  .get('/addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAddressParams,
    response: {
      200: AddressesModel.getAddressResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieves the details of an existing address.',
      operationId: 'getAddress',
    },
  })
  .delete('/addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.DeleteAddressParams,
    response: {
      200: AddressesModel.DeleteAddressResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Addresses'],
      summary: 'Deletes an address',
      description: 'Deletes an existing address.',
      operationId: 'DeleteAddress',
    },
  })
