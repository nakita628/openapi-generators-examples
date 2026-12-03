import { Elysia } from 'elysia'
import {
  BunqIdSchema,
  ErrorSchema,
  InstallationSchema,
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationServerPublicKeySchema,
  InstallationServerPublicKeyListingSchema,
  InstallationTokenSchema,
} from '../../components/schemas'
import { InstallationModel } from './model'

export const installation = new Elysia()
  .model({
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
    Installation: InstallationSchema,
    InstallationCreate: InstallationCreateSchema,
    InstallationListing: InstallationListingSchema,
    InstallationRead: InstallationReadSchema,
    InstallationServerPublicKey: InstallationServerPublicKeySchema,
    InstallationServerPublicKeyListing: InstallationServerPublicKeyListingSchema,
    InstallationToken: InstallationTokenSchema,
  })
  .get('/installation', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InstallationModel.List_all_InstallationHeaders,
    response: {
      200: InstallationModel.List_all_InstallationResponse200,
      400: InstallationModel.List_all_InstallationResponse400,
    },
    detail: {
      tags: ['installation'],
      description:
        'You must have an active session to make this call. This call returns the Id of the the Installation you are using in your session.',
      operationId: 'List_all_Installation',
    },
  })
  .post('/installation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InstallationModel.CREATE_InstallationHeaders,
    body: 'Installation',
    response: { 200: 'InstallationCreate', 400: InstallationModel.CREATE_InstallationResponse400 },
    detail: {
      tags: ['installation'],
      description:
        'This is the only API call that does not require you to use the "X-Bunq-Client-Authentication" and "X-Bunq-Client-Signature" headers.\n You provide the server with the public part of the key pair that you are going to use to create the value of the signature header for all future API calls. The server creates an installation for you. Store the Installation Token and ServerPublicKey from the response. This token is used in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      operationId: 'CREATE_Installation',
    },
  })
  .get('/installation/:installationID/server-public-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstallationModel.List_all_ServerPublicKey_for_InstallationParams,
    headers: InstallationModel.List_all_ServerPublicKey_for_InstallationHeaders,
    response: {
      200: InstallationModel.List_all_ServerPublicKey_for_InstallationResponse200,
      400: InstallationModel.List_all_ServerPublicKey_for_InstallationResponse400,
    },
    detail: {
      tags: ['server-public-key'],
      description: 'Show the ServerPublicKey for this Installation.',
      operationId: 'List_all_ServerPublicKey_for_Installation',
    },
  })
  .get('/installation/:installationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstallationModel.READ_InstallationParams,
    headers: InstallationModel.READ_InstallationHeaders,
    response: { 200: 'InstallationRead', 400: InstallationModel.READ_InstallationResponse400 },
    detail: {
      tags: ['installation'],
      description:
        'You must have an active session to make this call. This call is used to check whether the Id you provide is the Id of your current installation or not.',
      operationId: 'READ_Installation',
    },
  })
