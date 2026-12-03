import { Elysia, t } from 'elysia'
import { SessionConfigurationsModel } from './model'

export const sessionConfigurations = new Elysia()
  .get('/session_configurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SessionConfigurationsModel.getSessionConfigurationsQuery,
    headers: SessionConfigurationsModel.getSessionConfigurationsHeaders,
    response: {
      200: SessionConfigurationsModel.getSessionConfigurationsResponse200,
      400: SessionConfigurationsModel.getSessionConfigurationsResponse400,
      401: SessionConfigurationsModel.getSessionConfigurationsResponse401,
      403: SessionConfigurationsModel.getSessionConfigurationsResponse403,
      404: SessionConfigurationsModel.getSessionConfigurationsResponse404,
      429: SessionConfigurationsModel.getSessionConfigurationsResponse429,
    },
    detail: {
      tags: ['Session Configurations'],
      summary: "Get an account's session configurations",
      description:
        'Retrieves session configurations for a PagerDuty account. Returns an array containing\nthe requested configurations. If a specific type is requested, the array contains one item.\nIf no type is specified, the array contains all available configurations (mobile and web).\nIf no configurations exist, a 404 Not Found error will be returned.\n\nA Session Configuration needs to be created before it can be retrieved and used.\n\nScoped OAuth requires: `session_configurations.read`\n',
      operationId: 'getSessionConfigurations',
    },
  })
  .put('/session_configurations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SessionConfigurationsModel.updateSessionConfigurationsQuery,
    headers: SessionConfigurationsModel.updateSessionConfigurationsHeaders,
    body: SessionConfigurationsModel.updateSessionConfigurationsBody,
    response: {
      200: SessionConfigurationsModel.updateSessionConfigurationsResponse200,
      400: SessionConfigurationsModel.updateSessionConfigurationsResponse400,
      401: SessionConfigurationsModel.updateSessionConfigurationsResponse401,
      403: SessionConfigurationsModel.updateSessionConfigurationsResponse403,
      429: SessionConfigurationsModel.updateSessionConfigurationsResponse429,
    },
    detail: {
      tags: ['Session Configurations'],
      summary: "Configure an account's session configurations",
      description:
        'Creates or updates session configurations for a PagerDuty Account. The configurations will take effect immediately for new sessions, while existing sessions for the specified `types` are immediately revoked.\n\nScoped OAuth requires: `session_configurations.write`\n',
      operationId: 'updateSessionConfigurations',
    },
  })
  .delete('/session_configurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SessionConfigurationsModel.deleteSessionConfigurationsQuery,
    headers: SessionConfigurationsModel.deleteSessionConfigurationsHeaders,
    response: {
      204: t.Void(),
      400: SessionConfigurationsModel.deleteSessionConfigurationsResponse400,
      401: SessionConfigurationsModel.deleteSessionConfigurationsResponse401,
      403: SessionConfigurationsModel.deleteSessionConfigurationsResponse403,
      404: SessionConfigurationsModel.deleteSessionConfigurationsResponse404,
      429: SessionConfigurationsModel.deleteSessionConfigurationsResponse429,
    },
    detail: {
      tags: ['Session Configurations'],
      summary: "Delete an account's session configurations.",
      description:
        "Deletes the session configurations for a PagerDuty account that was previously set.\nThe type parameter is required and specifies which configurations to delete.\nA single type ('mobile' or 'web') or comma-separated list may be passed in.\n\nScoped OAuth requires: `session_configurations.write`\n",
      operationId: 'deleteSessionConfigurations',
    },
  })
