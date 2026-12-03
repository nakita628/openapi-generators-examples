import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AddressIdSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  ErrorDetailsSchema,
  FailedPreconditionSchema,
  InvalidArgumentSchema,
  LicenseSchema,
  NotFoundSchema,
  OrganisationSchema,
  OrganisationAddressSchema,
  OrganisationNameSchema,
  PartyRoleSchema,
  PartyIdSchema,
  RegisteredIdentifierSchema,
  ResourceIdSchema,
  RoleIdSchema,
  UnauthenticatedSchema,
} from '../../components/schemas'
import { OrganisationsModel } from './model'

export const organisations = new Elysia()
  .model({
    Address: AddressSchema,
    AddressId: AddressIdSchema,
    BusinessName: BusinessNameSchema,
    ElectronicAddress: ElectronicAddressSchema,
    ErrorDetails: ErrorDetailsSchema,
    FailedPrecondition: FailedPreconditionSchema,
    InvalidArgument: InvalidArgumentSchema,
    License: LicenseSchema,
    NotFound: NotFoundSchema,
    Organisation: OrganisationSchema,
    OrganisationAddress: OrganisationAddressSchema,
    OrganisationName: OrganisationNameSchema,
    PartyRole: PartyRoleSchema,
    PartyId: PartyIdSchema,
    RegisteredIdentifier: RegisteredIdentifierSchema,
    ResourceId: ResourceIdSchema,
    RoleId: RoleIdSchema,
    Unauthenticated: UnauthenticatedSchema,
  })
  .get('/organisations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrganisationsModel.getOrganisationsQuery,
    headers: OrganisationsModel.getOrganisationsHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Retrieve a list of organisations',
      description: 'Retrieve a list of organisations\n',
      operationId: 'getOrganisations',
    },
  })
  .post('/organisations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganisationsModel.postOrganisationsHeaders,
    body: 'Organisation',
    response: { 201: 'Organisation', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations'],
      summary: 'Create an organisation',
      description: 'Create an organisation\n',
      operationId: 'postOrganisations',
    },
  })
  .get('/organisations/:partyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdHeaders,
    response: { 200: 'Organisation', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations'],
      summary: 'Retrieve an organisation',
      description: 'Retrieve an organisation with the specified identifier\n',
      operationId: 'getOrganisationsByPartyId',
    },
  })
  .put('/organisations/:partyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByPartyIdParams,
    headers: OrganisationsModel.putOrganisationsByPartyIdHeaders,
    body: 'Organisation',
    response: {
      200: 'Organisation',
      400: 'InvalidArgument',
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Update an organisation',
      description: 'Update an organisation\n',
      operationId: 'putOrganisationsByPartyId',
    },
  })
  .delete('/organisations/:partyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdHeaders,
    response: { 204: t.Void(), 400: 'FailedPrecondition', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations'],
      summary: 'Delete an organisation',
      description: 'Delete an organisation with the specified identifier\n',
      operationId: 'deleteOrganisationsByPartyId',
    },
  })
  .get('/organisations/:partyId/addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdAddressesParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdAddressesHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsByPartyIdAddressesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Addresses'],
      summary: 'Retrieve a list of addresses',
      operationId: 'getOrganisationsByPartyIdAddresses',
    },
  })
  .post('/organisations/:partyId/addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByPartyIdAddressesParams,
    headers: OrganisationsModel.postOrganisationsByPartyIdAddressesHeaders,
    body: 'Address',
    response: { 201: 'Address', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations Addresses'],
      summary: 'Create an address',
      description: 'Create an address\n',
      operationId: 'postOrganisationsByPartyIdAddresses',
    },
  })
  .get('/organisations/:partyId/addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdAddressesByAddressIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdAddressesByAddressIdHeaders,
    response: { 200: 'Address', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieve an address\n',
      operationId: 'getOrganisationsByPartyIdAddressesByAddressId',
    },
  })
  .put('/organisations/:partyId/addresses/:addressId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByPartyIdAddressesByAddressIdParams,
    headers: OrganisationsModel.putOrganisationsByPartyIdAddressesByAddressIdHeaders,
    body: 'Address',
    response: { 200: 'Address', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Addresses'],
      summary: 'Update an address',
      description: 'Update an address\n',
      operationId: 'putOrganisationsByPartyIdAddressesByAddressId',
    },
  })
  .delete('/organisations/:partyId/addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdAddressesByAddressIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdAddressesByAddressIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Addresses'],
      summary: 'Delete an address',
      description: 'Delete an address\n',
      operationId: 'deleteOrganisationsByPartyIdAddressesByAddressId',
    },
  })
  .get('/organisations/:partyId/business-names', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdBusinessNamesParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdBusinessNamesHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsByPartyIdBusinessNamesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a list of business names',
      operationId: 'getOrganisationsByPartyIdBusinessNames',
    },
  })
  .post('/organisations/:partyId/business-names', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByPartyIdBusinessNamesParams,
    headers: OrganisationsModel.postOrganisationsByPartyIdBusinessNamesHeaders,
    body: 'BusinessName',
    response: { 201: 'BusinessName', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations Business Names'],
      summary: 'Create a business name',
      description: 'Create a business name\n',
      operationId: 'postOrganisationsByPartyIdBusinessNames',
    },
  })
  .get('/organisations/:partyId/business-names/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdBusinessNamesByProductIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdBusinessNamesByProductIdHeaders,
    response: { 200: 'BusinessName', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a business name',
      description: 'Retrieve a business name\n',
      operationId: 'getOrganisationsByPartyIdBusinessNamesByProductId',
    },
  })
  .put('/organisations/:partyId/business-names/:productId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByPartyIdBusinessNamesByProductIdParams,
    headers: OrganisationsModel.putOrganisationsByPartyIdBusinessNamesByProductIdHeaders,
    body: 'BusinessName',
    response: {
      200: 'BusinessName',
      400: 'InvalidArgument',
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Business Names'],
      summary: 'Update a business name',
      description: 'Update a business name\n',
      operationId: 'putOrganisationsByPartyIdBusinessNamesByProductId',
    },
  })
  .delete('/organisations/:partyId/business-names/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdBusinessNamesByProductIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdBusinessNamesByProductIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Business Names'],
      summary: 'Delete a business name',
      description: 'Delete a business name\n',
      operationId: 'deleteOrganisationsByPartyIdBusinessNamesByProductId',
    },
  })
  .get('/organisations/:partyId/electronic-addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdElectronicAddressesParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdElectronicAddressesHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsByPartyIdElectronicAddressesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      operationId: 'getOrganisationsByPartyIdElectronicAddresses',
    },
  })
  .post('/organisations/:partyId/electronic-addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByPartyIdElectronicAddressesParams,
    headers: OrganisationsModel.postOrganisationsByPartyIdElectronicAddressesHeaders,
    body: 'ElectronicAddress',
    response: { 201: 'ElectronicAddress', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations Electronic Addresses'],
      summary: 'Create an electronic address',
      description: 'Create an electronic address\n',
      operationId: 'postOrganisationsByPartyIdElectronicAddresses',
    },
  })
  .get('/organisations/:partyId/electronic-addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdElectronicAddressesByAddressIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders,
    response: { 200: 'ElectronicAddress', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve an electronic address',
      description: 'Retrieve an electronic address\n',
      operationId: 'getOrganisationsByPartyIdElectronicAddressesByAddressId',
    },
  })
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OrganisationsModel.putOrganisationsByPartyIdElectronicAddressesByAddressIdParams,
      headers: OrganisationsModel.putOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders,
      body: 'ElectronicAddress',
      response: {
        200: 'ElectronicAddress',
        400: 'InvalidArgument',
        401: 'Unauthenticated',
        404: 'NotFound',
      },
      detail: {
        tags: ['Organisations Electronic Addresses'],
        summary: 'Update an electronic address',
        description: 'Update an electronic address\n',
        operationId: 'putOrganisationsByPartyIdElectronicAddressesByAddressId',
      },
    },
  )
  .delete('/organisations/:partyId/electronic-addresses/:addressId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdElectronicAddressesByAddressIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Electronic Addresses'],
      summary: 'Delete an electronic address',
      description: 'Delete an electronic address\n',
      operationId: 'deleteOrganisationsByPartyIdElectronicAddressesByAddressId',
    },
  })
  .get('/organisations/:partyId/licenses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdLicensesParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdLicensesHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsByPartyIdLicensesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a list of licenses',
      operationId: 'getOrganisationsByPartyIdLicenses',
    },
  })
  .post('/organisations/:partyId/licenses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByPartyIdLicensesParams,
    headers: OrganisationsModel.postOrganisationsByPartyIdLicensesHeaders,
    body: 'License',
    response: { 201: 'License', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations Licenses'],
      summary: 'Create a license',
      description: 'Create a license\n',
      operationId: 'postOrganisationsByPartyIdLicenses',
    },
  })
  .get('/organisations/:partyId/licenses/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdLicensesByProductIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdLicensesByProductIdHeaders,
    response: { 200: 'License', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a license',
      description: 'Retrieve a license\n',
      operationId: 'getOrganisationsByPartyIdLicensesByProductId',
    },
  })
  .put('/organisations/:partyId/licenses/:productId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByPartyIdLicensesByProductIdParams,
    headers: OrganisationsModel.putOrganisationsByPartyIdLicensesByProductIdHeaders,
    body: 'License',
    response: { 200: 'License', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Licenses'],
      summary: 'Update a license',
      description: 'Update a license\n',
      operationId: 'putOrganisationsByPartyIdLicensesByProductId',
    },
  })
  .delete('/organisations/:partyId/licenses/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdLicensesByProductIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdLicensesByProductIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Licenses'],
      summary: 'Delete a license',
      description: 'Delete a license\n',
      operationId: 'deleteOrganisationsByPartyIdLicensesByProductId',
    },
  })
  .get('/organisations/:partyId/roles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdRolesParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdRolesHeaders,
    response: {
      200: OrganisationsModel.getOrganisationsByPartyIdRolesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Organisations Roles'],
      summary: 'Retrieve a list of roles',
      operationId: 'getOrganisationsByPartyIdRoles',
    },
  })
  .post('/organisations/:partyId/roles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByPartyIdRolesParams,
    headers: OrganisationsModel.postOrganisationsByPartyIdRolesHeaders,
    body: 'PartyRole',
    response: { 201: 'PartyRole', 400: 'InvalidArgument', 401: 'Unauthenticated' },
    detail: {
      tags: ['Organisations Roles'],
      summary: 'Create a role',
      description: 'Create a role\n',
      operationId: 'postOrganisationsByPartyIdRoles',
    },
  })
  .get('/organisations/:partyId/roles/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByPartyIdRolesByRoleIdParams,
    headers: OrganisationsModel.getOrganisationsByPartyIdRolesByRoleIdHeaders,
    response: { 200: 'PartyRole', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Roles'],
      summary: 'Retrieve a role',
      description: 'Retrieve a role\n',
      operationId: 'getOrganisationsByPartyIdRolesByRoleId',
    },
  })
  .put('/organisations/:partyId/roles/:roleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByPartyIdRolesByRoleIdParams,
    headers: OrganisationsModel.putOrganisationsByPartyIdRolesByRoleIdHeaders,
    body: 'PartyRole',
    response: { 200: 'PartyRole', 400: 'InvalidArgument', 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Roles'],
      summary: 'Update a role',
      description: 'Update a role\n',
      operationId: 'putOrganisationsByPartyIdRolesByRoleId',
    },
  })
  .delete('/organisations/:partyId/roles/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByPartyIdRolesByRoleIdParams,
    headers: OrganisationsModel.deleteOrganisationsByPartyIdRolesByRoleIdHeaders,
    response: { 204: t.Void(), 401: 'Unauthenticated', 404: 'NotFound' },
    detail: {
      tags: ['Organisations Roles'],
      summary: 'Delete a role',
      description: 'Delete a role\n',
      operationId: 'deleteOrganisationsByPartyIdRolesByRoleId',
    },
  })
