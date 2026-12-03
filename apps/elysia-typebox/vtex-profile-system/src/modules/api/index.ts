import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ProfileSchema,
  ProspectSchema,
  SchemaSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Address: AddressSchema,
    Profile: ProfileSchema,
    Prospect: ProspectSchema,
    Schema: SchemaSchema,
  })
  .post('/api/storage/profile-system/profiles', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CreateClientProfileQuery,
    headers: ApiModel.CreateClientProfileHeaders,
    body: 'Profile',
    response: { 201: ApiModel.CreateClientProfileResponse201 },
    detail: {
      tags: ['Profiles'],
      summary: 'Create client profile',
      description:
        "Creates new client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> The `id` field returned by this request is the `profileId` used to retrieve information on a specific profile later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'CreateClientProfile',
    },
  })
  .put('/api/storage/profile-system/profiles/schema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateOrUpdateProfileSchemaHeaders,
    body: 'Schema',
    response: { 201: ApiModel.CreateOrUpdateProfileSchemaResponse201 },
    detail: {
      tags: ['Schemas'],
      summary: 'Create or update profile schema',
      description:
        'Creates or updates profile schema.\n\r\n\r> Each account has one profile schema. Updating it with this request will substitute the previous version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreateOrUpdateProfileSchema',
    },
  })
  .get('/api/storage/profile-system/profiles/:profileId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetProfileParams,
    query: ApiModel.GetProfileQuery,
    headers: ApiModel.GetProfileHeaders,
    response: { 200: ApiModel.GetProfileResponse200 },
    detail: {
      tags: ['Profiles'],
      summary: 'Get profile',
      description:
        "Retrieves the information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'GetProfile',
    },
  })
  .delete('/api/storage/profile-system/profiles/:profileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteClientProfileParams,
    headers: ApiModel.DeleteClientProfileHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Profiles'],
      summary: 'Delete client profile',
      description:
        'Deletes a client profile by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'DeleteClientProfile',
    },
  })
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateClientProfileParams,
      query: ApiModel.UpdateClientProfileQuery,
      headers: ApiModel.UpdateClientProfileHeaders,
      body: ApiModel.UpdateClientProfileBody,
      response: { 200: ApiModel.UpdateClientProfileResponse200 },
      detail: {
        tags: ['Profiles'],
        summary: 'Updates client profile',
        description:
          "Updates one or more fields of an existing client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
        operationId: 'UpdateClientProfile',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetClientAddressesParams,
      query: ApiModel.GetClientAddressesQuery,
      headers: ApiModel.GetClientAddressesHeaders,
      response: { 200: ApiModel.GetClientAddressesResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get client addresses',
        description:
          'Retrieves information of all addresses of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked client addresses.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetClientAddresses',
      },
    },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateClientAddressParams,
      query: ApiModel.CreateClientAddressQuery,
      headers: ApiModel.CreateClientAddressHeaders,
      body: 'Address',
      response: { 201: ApiModel.CreateClientAddressResponse201 },
      detail: {
        tags: ['Addresses'],
        summary: 'Create client address',
        description:
          'Creates new address for a given client profile.\n\r\n\r> The `id` field returned by this request is the `addressId` used to retrieve or update information of a specific address later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'CreateClientAddress',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedClientAddressesParams,
      query: ApiModel.GetUnmaskedClientAddressesQuery,
      headers: ApiModel.GetUnmaskedClientAddressesHeaders,
      response: { 200: ApiModel.GetUnmaskedClientAddressesResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get unmasked client addresses',
        description:
          'Retrieves unmasked information of all addresses of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetUnmaskedClientAddresses',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetAddressParams,
      query: ApiModel.GetAddressQuery,
      headers: ApiModel.GetAddressHeaders,
      response: { 200: ApiModel.GetAddressResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get address',
        description:
          'Retrieves information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked address.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetAddress',
      },
    },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteAddressParams,
      query: ApiModel.DeleteAddressQuery,
      headers: ApiModel.DeleteAddressHeaders,
      response: { 204: t.Void() },
      detail: {
        tags: ['Addresses'],
        summary: 'Delete address',
        description:
          "Deletes a client's address by `profileId` and `addressId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
        operationId: 'DeleteAddress',
      },
    },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateClientAddressParams,
      query: ApiModel.UpdateClientAddressQuery,
      headers: ApiModel.UpdateClientAddressHeaders,
      body: ApiModel.UpdateClientAddressBody,
      response: { 200: ApiModel.UpdateClientAddressResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Update client address',
        description:
          'Updates one or more fields of an existing address for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'UpdateClientAddress',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedAddressParams,
      query: ApiModel.GetUnmaskedAddressQuery,
      headers: ApiModel.GetUnmaskedAddressHeaders,
      response: { 200: ApiModel.GetUnmaskedAddressResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get unmasked address',
        description:
          'Retrieves unmasked information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetUnmaskedAddress',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetAddressByVersionParams,
      query: ApiModel.GetAddressByVersionQuery,
      headers: ApiModel.GetAddressByVersionHeaders,
      response: { 200: ApiModel.GetAddressByVersionResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get address by version',
        description:
          'Retrieves information of a specific version address of a given client.\n\r\n\r> For security and privacy reasons, this request returns masked address data by version. For unmasked information, see Get unmasked address by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetAddressByVersion',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedAddressByVersionParams,
      query: ApiModel.GetUnmaskedAddressByVersionQuery,
      headers: ApiModel.GetUnmaskedAddressByVersionHeaders,
      response: { 200: ApiModel.GetUnmaskedAddressByVersionResponse200 },
      detail: {
        tags: ['Addresses'],
        summary: 'Get unmasked address by version',
        description:
          'Retrieves unmasked information of a specific address version of a given client.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetUnmaskedAddressByVersion',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetPurchaseInformationParams,
      query: ApiModel.GetPurchaseInformationQuery,
      headers: ApiModel.GetPurchaseInformationHeaders,
      response: { 200: ApiModel.GetPurchaseInformationResponse200 },
      detail: {
        tags: ['Purchase information'],
        summary: 'Get purchase information',
        description:
          'Retrieves purchase information of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked data. For unmasked information, see Get unmasked purchase information.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetPurchaseInformation',
      },
    },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreatePurchaseInformationParams,
      query: ApiModel.CreatePurchaseInformationQuery,
      headers: ApiModel.CreatePurchaseInformationHeaders,
      body: ApiModel.CreatePurchaseInformationBody,
      response: { 201: ApiModel.CreatePurchaseInformationResponse201 },
      detail: {
        tags: ['Purchase information'],
        summary: 'Create purchase information',
        description:
          'Creates purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'CreatePurchaseInformation',
      },
    },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeletePurchaseInformationParams,
      query: ApiModel.DeletePurchaseInformationQuery,
      headers: ApiModel.DeletePurchaseInformationHeaders,
      response: { 204: t.Void() },
      detail: {
        tags: ['Purchase information'],
        summary: 'Delete purchase information',
        description:
          'Deletes purchase informaiton by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'DeletePurchaseInformation',
      },
    },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdatePurchaseInformationParams,
      query: ApiModel.UpdatePurchaseInformationQuery,
      headers: ApiModel.UpdatePurchaseInformationHeaders,
      body: ApiModel.UpdatePurchaseInformationBody,
      response: { 200: ApiModel.UpdatePurchaseInformationResponse200 },
      detail: {
        tags: ['Purchase information'],
        summary: 'Update purchase information',
        description:
          'Updates one or more fields of existing purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'UpdatePurchaseInformation',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedPurchaseInformationParams,
      headers: ApiModel.GetUnmaskedPurchaseInformationHeaders,
      response: { 200: ApiModel.GetUnmaskedPurchaseInformationResponse200 },
      detail: {
        tags: ['Purchase information'],
        summary: 'Get unmasked purchase information',
        description:
          'Retrieves unmasked purchase information of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetUnmaskedPurchaseInformation',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedProfileParams,
      query: ApiModel.GetUnmaskedProfileQuery,
      headers: ApiModel.GetUnmaskedProfileHeaders,
      response: { 200: ApiModel.GetUnmaskedProfileResponse200 },
      detail: {
        tags: ['Profiles'],
        summary: 'Get unmasked profile',
        description:
          "Retrieves unmasked information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
        operationId: 'GetUnmaskedProfile',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetProfileByVersionParams,
      headers: ApiModel.GetProfileByVersionHeaders,
      response: { 200: ApiModel.GetProfileByVersionResponse200 },
      detail: {
        tags: ['Profiles'],
        summary: 'Get profile by version',
        description:
          "Retrieves the information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
        operationId: 'GetProfileByVersion',
      },
    },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedProfileByVersionParams,
      query: ApiModel.GetUnmaskedProfileByVersionQuery,
      headers: ApiModel.GetUnmaskedProfileByVersionHeaders,
      response: { 200: ApiModel.GetUnmaskedProfileByVersionResponse200 },
      detail: {
        tags: ['Profiles'],
        summary: 'Get unmasked profile by version',
        description:
          "Retrieves unmasked information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
        operationId: 'GetUnmaskedProfileByVersion',
      },
    },
  )
  .post('/api/storage/profile-system/prospects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateProspectHeaders,
    body: 'Prospect',
    response: { 201: ApiModel.CreateProspectResponse201 },
    detail: {
      tags: ['Prospects'],
      summary: 'Create prospect',
      description:
        'Creates new prospect.\n\r\n\r> The `id` field returned by this request is the `prospectId` used to retrieve information on a specific prospect later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreateProspect',
    },
  })
  .get('/api/storage/profile-system/prospects/:prospectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetProspectParams,
    headers: ApiModel.GetProspectHeaders,
    response: { 200: ApiModel.GetProspectResponse200 },
    detail: {
      tags: ['Prospects'],
      summary: 'Get prospect',
      description:
        'Retrieves the information of a specific prospect, by its `prospectId`.\n\r\n\r> For security and privacy reasons, this request returns masked prospect data. For unmasked information, see Get unmasked prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetProspect',
    },
  })
  .delete('/api/storage/profile-system/prospects/:prospectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteProspectParams,
    headers: ApiModel.DeleteProspectHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Prospects'],
      summary: 'Delete prospect',
      description:
        'Deletes a prospect by `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'DeleteProspect',
    },
  })
  .patch('/api/storage/profile-system/prospects/:prospectId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateProspectParams,
    headers: ApiModel.UpdateProspectHeaders,
    body: ApiModel.UpdateProspectBody,
    response: { 200: ApiModel.UpdateProspectResponse200 },
    detail: {
      tags: ['Prospects'],
      summary: 'Update prospect',
      description:
        'Updates one or more fields of an existing prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'UpdateProspect',
    },
  })
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetUnmaskedProspectParams,
      query: ApiModel.GetUnmaskedProspectQuery,
      headers: ApiModel.GetUnmaskedProspectHeaders,
      response: { 200: ApiModel.GetUnmaskedProspectResponse200 },
      detail: {
        tags: ['Prospects'],
        summary: 'Get unmasked prospect',
        description:
          'Retrieves unmasked information of a specific prospect, by its `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
        operationId: 'GetUnmaskedProspect',
      },
    },
  )
