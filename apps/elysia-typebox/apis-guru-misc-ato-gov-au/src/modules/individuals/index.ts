import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AddressIdSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  ErrorDetailsSchema,
  FailedPreconditionSchema,
  IndividualSchema,
  IndividualAddressSchema,
  IndividualNameSchema,
  InvalidArgumentSchema,
  LicenseSchema,
  NotFoundSchema,
  PartyRoleSchema,
  PartyIdSchema,
  ResourceIdSchema,
  RoleIdSchema,
  UnauthenticatedSchema,
} from '../../components/schemas'
import { IndividualsModel } from './model'

export const individuals = new Elysia()
  .model({
    Address: AddressSchema,
    AddressId: AddressIdSchema,
    BusinessName: BusinessNameSchema,
    ElectronicAddress: ElectronicAddressSchema,
    ErrorDetails: ErrorDetailsSchema,
    FailedPrecondition: FailedPreconditionSchema,
    Individual: IndividualSchema,
    IndividualAddress: IndividualAddressSchema,
    IndividualName: IndividualNameSchema,
    InvalidArgument: InvalidArgumentSchema,
    License: LicenseSchema,
    NotFound: NotFoundSchema,
    PartyRole: PartyRoleSchema,
    PartyId: PartyIdSchema,
    ResourceId: ResourceIdSchema,
    RoleId: RoleIdSchema,
    Unauthenticated: UnauthenticatedSchema,
  })
  .get('/individuals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IndividualsModel.getIndividualsQuery,
    headers: IndividualsModel.getIndividualsHeaders,
    response: {
      200: IndividualsModel.getIndividualsResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals'],
      summary: 'Retrieve a list of individuals',
      description: 'Retrieve a list of individuals\n',
      operationId: 'getIndividuals',
    },
  })
  .post('/individuals', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IndividualsModel.postIndividualsHeaders,
    body: 'Individual',
    response: { 201: 'Individual', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals'],
      summary: 'Create an individual',
      description: 'Create an individual\n',
      operationId: 'postIndividuals',
    },
  })
  .get('/individuals/:partyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdHeaders,
    response: { 200: 'Individual', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals'],
      summary: 'Retrieve an individual',
      description: 'Retrieve an individual with the specified identifier\n',
      operationId: 'getIndividualsByPartyId',
    },
  })
  .put('/individuals/:partyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdHeaders,
    body: 'Individual',
    response: {
      200: 'Individual',
      400: 'InvalidArgument',
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals'],
      summary: 'Update an individual',
      description: 'Update an individual\n',
      operationId: 'putIndividualsByPartyId',
    },
  })
  .delete('/individuals/:partyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdHeaders,
    response: { 204: t.Void(), 400: 'FailedPrecondition', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals'],
      summary: 'Delete an individual',
      description: 'Delete an individual with the specified identifier\n',
      operationId: 'deleteIndividualsByPartyId',
    },
  })
  .get('/individuals/:partyId/addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdAddressesParams,
    headers: IndividualsModel.getIndividualsByPartyIdAddressesHeaders,
    response: {
      200: IndividualsModel.getIndividualsByPartyIdAddressesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Addresses'],
      summary: 'Retrieve a list of addresses',
      operationId: 'getIndividualsByPartyIdAddresses',
    },
  })
  .post('/individuals/:partyId/addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.postIndividualsByPartyIdAddressesParams,
    headers: IndividualsModel.postIndividualsByPartyIdAddressesHeaders,
    body: 'Address',
    response: { 201: 'Address', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals Addresses'],
      summary: 'Create an address',
      description: 'Create an address\n',
      operationId: 'postIndividualsByPartyIdAddresses',
    },
  })
  .get('/individuals/:partyId/addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdAddressesByAddressIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdAddressesByAddressIdHeaders,
    response: { 200: 'Address', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieve an address\n',
      operationId: 'getIndividualsByPartyIdAddressesByAddressId',
    },
  })
  .put('/individuals/:partyId/addresses/:addressId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdAddressesByAddressIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdAddressesByAddressIdHeaders,
    body: 'Address',
    response: { 200: 'Address', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Addresses'],
      summary: 'Update an address',
      description: 'Update an address\n',
      operationId: 'putIndividualsByPartyIdAddressesByAddressId',
    },
  })
  .delete('/individuals/:partyId/addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdAddressesByAddressIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdAddressesByAddressIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Addresses'],
      summary: 'Delete an address',
      description: 'Delete an address\n',
      operationId: 'deleteIndividualsByPartyIdAddressesByAddressId',
    },
  })
  .get('/individuals/:partyId/business-names', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdBusinessNamesParams,
    headers: IndividualsModel.getIndividualsByPartyIdBusinessNamesHeaders,
    response: {
      200: IndividualsModel.getIndividualsByPartyIdBusinessNamesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a list of business names',
      operationId: 'getIndividualsByPartyIdBusinessNames',
    },
  })
  .post('/individuals/:partyId/business-names', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.postIndividualsByPartyIdBusinessNamesParams,
    headers: IndividualsModel.postIndividualsByPartyIdBusinessNamesHeaders,
    body: 'BusinessName',
    response: { 201: 'BusinessName', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals Business Names'],
      summary: 'Create a business name',
      description: 'Create a business name\n',
      operationId: 'postIndividualsByPartyIdBusinessNames',
    },
  })
  .get('/individuals/:partyId/business-names/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdBusinessNamesByProductIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdBusinessNamesByProductIdHeaders,
    response: { 200: 'BusinessName', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a business name',
      description: 'Retrieve a business name\n',
      operationId: 'getIndividualsByPartyIdBusinessNamesByProductId',
    },
  })
  .put('/individuals/:partyId/business-names/:productId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdBusinessNamesByProductIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdBusinessNamesByProductIdHeaders,
    body: 'BusinessName',
    response: {
      200: 'BusinessName',
      400: 'InvalidArgument',
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Business Names'],
      summary: 'Update a business name',
      description: 'Update a business name\n',
      operationId: 'putIndividualsByPartyIdBusinessNamesByProductId',
    },
  })
  .delete('/individuals/:partyId/business-names/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdBusinessNamesByProductIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdBusinessNamesByProductIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Business Names'],
      summary: 'Delete a business name',
      description: 'Delete a business name\n',
      operationId: 'deleteIndividualsByPartyIdBusinessNamesByProductId',
    },
  })
  .get('/individuals/:partyId/electronic-addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdElectronicAddressesParams,
    headers: IndividualsModel.getIndividualsByPartyIdElectronicAddressesHeaders,
    response: {
      200: IndividualsModel.getIndividualsByPartyIdElectronicAddressesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      operationId: 'getIndividualsByPartyIdElectronicAddresses',
    },
  })
  .post('/individuals/:partyId/electronic-addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.postIndividualsByPartyIdElectronicAddressesParams,
    headers: IndividualsModel.postIndividualsByPartyIdElectronicAddressesHeaders,
    body: 'ElectronicAddress',
    response: { 201: 'ElectronicAddress', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals Electronic Addresses'],
      summary: 'Create an electronic address',
      description: 'Create an electronic address\n',
      operationId: 'postIndividualsByPartyIdElectronicAddresses',
    },
  })
  .get('/individuals/:partyId/electronic-addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdElectronicAddressesByAddressIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdElectronicAddressesByAddressIdHeaders,
    response: { 200: 'ElectronicAddress', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve an electronic address',
      description: 'Retrieve an electronic address\n',
      operationId: 'getIndividualsByPartyIdElectronicAddressesByAddressId',
    },
  })
  .put('/individuals/:partyId/electronic-addresses/:addressId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdElectronicAddressesByAddressIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdElectronicAddressesByAddressIdHeaders,
    body: 'ElectronicAddress',
    response: {
      200: 'ElectronicAddress',
      400: 'InvalidArgument',
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Electronic Addresses'],
      summary: 'Update an electronic address',
      description: 'Update an electronic address\n',
      operationId: 'putIndividualsByPartyIdElectronicAddressesByAddressId',
    },
  })
  .delete('/individuals/:partyId/electronic-addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdElectronicAddressesByAddressIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdElectronicAddressesByAddressIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Electronic Addresses'],
      summary: 'Delete an electronic address',
      description: 'Delete an electronic address\n',
      operationId: 'deleteIndividualsByPartyIdElectronicAddressesByAddressId',
    },
  })
  .get('/individuals/:partyId/licenses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdLicensesParams,
    headers: IndividualsModel.getIndividualsByPartyIdLicensesHeaders,
    response: {
      200: IndividualsModel.getIndividualsByPartyIdLicensesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a list of licenses',
      operationId: 'getIndividualsByPartyIdLicenses',
    },
  })
  .post('/individuals/:partyId/licenses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.postIndividualsByPartyIdLicensesParams,
    headers: IndividualsModel.postIndividualsByPartyIdLicensesHeaders,
    body: 'License',
    response: { 201: 'License', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals Licenses'],
      summary: 'Create a license',
      description: 'Create a license\n',
      operationId: 'postIndividualsByPartyIdLicenses',
    },
  })
  .get('/individuals/:partyId/licenses/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdLicensesByProductIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdLicensesByProductIdHeaders,
    response: { 200: 'License', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a license',
      description: 'Retrieve a license\n',
      operationId: 'getIndividualsByPartyIdLicensesByProductId',
    },
  })
  .put('/individuals/:partyId/licenses/:productId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdLicensesByProductIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdLicensesByProductIdHeaders,
    body: 'License',
    response: { 200: 'License', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Licenses'],
      summary: 'Update a license',
      description: 'Update a license\n',
      operationId: 'putIndividualsByPartyIdLicensesByProductId',
    },
  })
  .delete('/individuals/:partyId/licenses/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdLicensesByProductIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdLicensesByProductIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Licenses'],
      summary: 'Delete a license',
      description: 'Delete a license\n',
      operationId: 'deleteIndividualsByPartyIdLicensesByProductId',
    },
  })
  .get('/individuals/:partyId/roles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdRolesParams,
    headers: IndividualsModel.getIndividualsByPartyIdRolesHeaders,
    response: {
      200: IndividualsModel.getIndividualsByPartyIdRolesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Individuals Roles'],
      summary: 'Retrieve a list of roles',
      operationId: 'getIndividualsByPartyIdRoles',
    },
  })
  .post('/individuals/:partyId/roles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.postIndividualsByPartyIdRolesParams,
    headers: IndividualsModel.postIndividualsByPartyIdRolesHeaders,
    body: 'PartyRole',
    response: { 201: 'PartyRole', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Individuals Roles'],
      summary: 'Create a role',
      description: 'Create a role\n',
      operationId: 'postIndividualsByPartyIdRoles',
    },
  })
  .get('/individuals/:partyId/roles/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.getIndividualsByPartyIdRolesByRoleIdParams,
    headers: IndividualsModel.getIndividualsByPartyIdRolesByRoleIdHeaders,
    response: { 200: 'PartyRole', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Roles'],
      summary: 'Retrieve a role',
      description: 'Retrieve a role\n',
      operationId: 'getIndividualsByPartyIdRolesByRoleId',
    },
  })
  .put('/individuals/:partyId/roles/:roleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.putIndividualsByPartyIdRolesByRoleIdParams,
    headers: IndividualsModel.putIndividualsByPartyIdRolesByRoleIdHeaders,
    body: 'PartyRole',
    response: { 200: 'PartyRole', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Roles'],
      summary: 'Update a role',
      description: 'Update a role\n',
      operationId: 'putIndividualsByPartyIdRolesByRoleId',
    },
  })
  .delete('/individuals/:partyId/roles/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IndividualsModel.deleteIndividualsByPartyIdRolesByRoleIdParams,
    headers: IndividualsModel.deleteIndividualsByPartyIdRolesByRoleIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Individuals Roles'],
      summary: 'Delete a role',
      description: 'Delete a role\n',
      operationId: 'deleteIndividualsByPartyIdRolesByRoleId',
    },
  })
