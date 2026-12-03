import { Elysia, t } from 'elysia'
import {
  RemoteServerConfigurationFileEntitySchema,
  RemoteServerEntitySchema,
} from '../../components/schemas'
import { RemoteServersModel } from './model'

export const remoteServers = new Elysia()
  .model({
    RemoteServerConfigurationFileEntity: RemoteServerConfigurationFileEntitySchema,
    RemoteServerEntity: RemoteServerEntitySchema,
  })
  .get('/remote_servers', ({ query }) => { throw new Error('Not implemented') }, {
    query: RemoteServersModel.GetRemoteServersQuery,
    response: {
      200: RemoteServersModel.GetRemoteServersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary: 'List Remote Servers',
      description: 'List Remote Servers',
      operationId: 'GetRemoteServers',
    },
  })
  .post('/remote_servers', ({ body }) => { throw new Error('Not implemented') }, {
    body: RemoteServersModel.PostRemoteServersBody,
    response: {
      201: 'RemoteServerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary: 'Create Remote Server',
      description: 'Create Remote Server',
      operationId: 'PostRemoteServers',
    },
  })
  .get('/remote_servers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RemoteServersModel.GetRemoteServersIdParams,
    response: {
      200: 'RemoteServerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary: 'Show Remote Server',
      description: 'Show Remote Server',
      operationId: 'GetRemoteServersId',
    },
  })
  .delete('/remote_servers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RemoteServersModel.DeleteRemoteServersIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary: 'Delete Remote Server',
      description: 'Delete Remote Server',
      operationId: 'DeleteRemoteServersId',
    },
  })
  .patch('/remote_servers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RemoteServersModel.PatchRemoteServersIdParams,
    body: RemoteServersModel.PatchRemoteServersIdBody,
    response: {
      200: 'RemoteServerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary: 'Update Remote Server',
      description: 'Update Remote Server',
      operationId: 'PatchRemoteServersId',
    },
  })
  .get('/remote_servers/:id/configuration_file', ({ params }) => { throw new Error('Not implemented') }, {
    params: RemoteServersModel.GetRemoteServersIdConfigurationFileParams,
    response: {
      200: 'RemoteServerConfigurationFileEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      description:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      operationId: 'GetRemoteServersIdConfigurationFile',
    },
  })
  .post('/remote_servers/:id/configuration_file', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RemoteServersModel.PostRemoteServersIdConfigurationFileParams,
    body: RemoteServersModel.PostRemoteServersIdConfigurationFileBody,
    response: {
      201: 'RemoteServerConfigurationFileEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_servers'],
      summary:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      description:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      operationId: 'PostRemoteServersIdConfigurationFile',
    },
  })
