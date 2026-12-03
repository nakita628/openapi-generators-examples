import { Elysia } from 'elysia'
import {
  DeviceServerSchema,
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DeviceServerModel } from './model'

export const deviceServer = new Elysia()
  .model({
    DeviceServer: DeviceServerSchema,
    DeviceServerCreate: DeviceServerCreateSchema,
    DeviceServerListing: DeviceServerListingSchema,
    DeviceServerRead: DeviceServerReadSchema,
    Error: ErrorSchema,
  })
  .get('/device-server', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DeviceServerModel.List_all_DeviceServerHeaders,
    response: {
      200: DeviceServerModel.List_all_DeviceServerResponse200,
      400: DeviceServerModel.List_all_DeviceServerResponse400,
    },
    detail: {
      tags: ['device-server'],
      description: 'Get a collection of all the DeviceServers you have created.',
      operationId: 'List_all_DeviceServer',
    },
  })
  .post('/device-server', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeviceServerModel.CREATE_DeviceServerHeaders,
    body: 'DeviceServer',
    response: { 200: 'DeviceServerCreate', 400: DeviceServerModel.CREATE_DeviceServerResponse400 },
    detail: {
      tags: ['device-server'],
      description:
        'Create a new DeviceServer providing the installation token in the header and signing the request with the private part of the key you used to create the installation. The API Key that you are using will be bound to the IP address of the DeviceServer which you have created.<br/><br/>Using a Wildcard API Key gives you the freedom to make API calls even if the IP address has changed after the POST device-server.<br/><br/>Find out more at this link <a href="https:/bunq.com/en/apikey-dynamic-ip" target="_blank">https:/bunq.com/en/apikey-dynamic-ip</a>.',
      operationId: 'CREATE_DeviceServer',
    },
  })
  .get('/device-server/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeviceServerModel.READ_DeviceServerParams,
    headers: DeviceServerModel.READ_DeviceServerHeaders,
    response: { 200: 'DeviceServerRead', 400: DeviceServerModel.READ_DeviceServerResponse400 },
    detail: {
      tags: ['device-server'],
      description: 'Get one of your DeviceServers.',
      operationId: 'READ_DeviceServer',
    },
  })
