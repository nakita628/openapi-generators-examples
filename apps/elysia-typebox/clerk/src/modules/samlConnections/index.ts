import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  SAMLConnectionSchema,
  SAMLConnectionAttributeMappingSchema,
  SAMLConnectionLoginHintSchema,
  SAMLConnectionsSchema,
} from '../../components/schemas'
import { SamlConnectionsModel } from './model'

export const samlConnections = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    SAMLConnection: SAMLConnectionSchema,
    SAMLConnectionAttributeMapping: SAMLConnectionAttributeMappingSchema,
    SAMLConnectionLoginHint: SAMLConnectionLoginHintSchema,
    SAMLConnections: SAMLConnectionsSchema,
  })
  .get('/saml_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: SamlConnectionsModel.ListSAMLConnectionsQuery,
    response: {
      200: 'SAMLConnections',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['SAML Connections'],
      summary: 'Get a list of SAML Connections for an instance',
      description:
        'Returns the list of SAML Connections for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe SAML Connections are ordered by descending creation date and the most recent will be returned first.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      operationId: 'ListSAMLConnections',
    },
  })
  .post('/saml_connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: SamlConnectionsModel.CreateSAMLConnectionBody,
    response: {
      200: 'SAMLConnection',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['SAML Connections'],
      summary: 'Create a SAML Connection',
      description:
        'Create a new SAML Connection.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      operationId: 'CreateSAMLConnection',
    },
  })
  .get('/saml_connections/:saml_connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SamlConnectionsModel.GetSAMLConnectionParams,
    response: { 200: 'SAMLConnection', 402: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['SAML Connections'],
      summary: 'Retrieve a SAML Connection by ID',
      description:
        'Fetches the SAML Connection whose ID matches the provided `saml_connection_id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      operationId: 'GetSAMLConnection',
    },
  })
  .delete('/saml_connections/:saml_connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SamlConnectionsModel.DeleteSAMLConnectionParams,
    response: { 200: 'DeletedObject', 402: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['SAML Connections'],
      summary: 'Delete a SAML Connection',
      description:
        'Deletes the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      operationId: 'DeleteSAMLConnection',
    },
  })
  .patch('/saml_connections/:saml_connection_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SamlConnectionsModel.UpdateSAMLConnectionParams,
    body: SamlConnectionsModel.UpdateSAMLConnectionBody,
    response: {
      200: 'SAMLConnection',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['SAML Connections'],
      summary: 'Update a SAML Connection',
      description:
        'Updates the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      operationId: 'UpdateSAMLConnection',
    },
  })
