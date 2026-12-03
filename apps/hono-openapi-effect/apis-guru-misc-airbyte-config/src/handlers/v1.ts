import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ActorCatalogWithUpdatedAtSchema,
  AttemptNormalizationStatusReadListSchema,
  CheckConnectionReadSchema,
  CheckOperationReadSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionCreateSchema,
  ConnectionIdRequestBodySchema,
  ConnectionReadSchema,
  ConnectionReadListSchema,
  ConnectionSearchSchema,
  ConnectionStateSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateTypeSchema,
  ConnectionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  DestinationCloneRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadSchema,
  DestinationReadListSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  DiscoverCatalogResultSchema,
  HealthCheckReadSchema,
  InternalOperationResultSchema,
  JobDebugInfoReadSchema,
  JobIdRequestBodySchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListRequestBodySchema,
  JobOptionalReadSchema,
  JobReadListSchema,
  LogsRequestBodySchema,
  NotificationSchema,
  NotificationReadSchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationReadSchema,
  OperationReadListSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetWorkflowInAttemptRequestBodySchema,
  SlugRequestBodySchema,
  SourceCloneRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceIdRequestBodySchema,
  SourceOauthConsentRequestSchema,
  SourceReadSchema,
  SourceReadListSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionUpdateSchema,
  WebBackendGeographiesListResultSchema,
  WebBackendWorkspaceStateSchema,
  WebBackendWorkspaceStateResultSchema,
  WorkspaceCreateSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceReadSchema,
  WorkspaceReadListSchema,
  WorkspaceUpdateSchema,
  WorkspaceUpdateNameSchema,
  ExceptionResponseResponse,
  InvalidInputResponseResponse,
  NotFoundResponseResponse,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/attempt/save_stats',
    describeRoute({
      operationId: 'saveStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'For worker to set sync stats of a running attempt.',
      tags: ['attempt', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SaveStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_sync_config',
    describeRoute({
      operationId: 'saveSyncConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'For worker to save the AttemptSyncConfig for an attempt.',
      tags: ['attempt', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/set_workflow_in_attempt',
    describeRoute({
      operationId: 'setWorkflowInAttempt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'For worker to register the workflow id in attempt.',
      tags: ['attempt', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SetWorkflowInAttemptRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/create',
    describeRoute({
      operationId: 'createConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create a connection between a source and a destination',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/delete',
    describeRoute({
      operationId: 'deleteConnection',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a connection',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get',
    describeRoute({
      operationId: 'getConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a connection',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list',
    describeRoute({
      description: 'List connections for workspace. Does not return deleted connections.',
      operationId: 'listConnectionsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns all connections for a workspace.',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_all',
    describeRoute({
      description: 'List connections for workspace, including deleted connections.',
      operationId: 'listAllConnectionsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns all connections for a workspace, including deleted connections.',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset',
    describeRoute({
      operationId: 'resetConnection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/search',
    describeRoute({
      operationId: 'searchConnections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Search connections',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync',
    describeRoute({
      operationId: 'syncConnection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Trigger a manual sync of the connection',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update',
    describeRoute({
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'updateConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a connection',
      tags: ['connection'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    describeRoute({
      operationId: 'getDestinationDefinitionSpecification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema),
              ),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get specification for a destinationDefinition',
      tags: ['destination_definition_specification'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    describeRoute({
      operationId: 'createCustomDestinationDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Creates a custom destinationDefinition for the given workspace',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    describeRoute({
      operationId: 'deleteDestinationDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a destination definition',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get',
    describeRoute({
      operationId: 'getDestinationDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get destinationDefinition',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    describeRoute({
      operationId: 'getDestinationDefinitionForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a destinationDefinition that is configured for the given workspace',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    describeRoute({
      operationId: 'grantDestinationDefinitionToWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'grant a private, non-custom destinationDefinition to a given workspace',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list',
    describeRoute({
      operationId: 'listDestinationDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'List all the destinationDefinitions the current Airbyte deployment is configured to use',
      tags: ['destination_definition'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    describeRoute({
      operationId: 'listDestinationDefinitionsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all the destinationDefinitions the given workspace is configured to use',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_latest',
    describeRoute({
      description: 'Guaranteed to retrieve the latest information on supported destinations.',
      operationId: 'listLatestDestinationDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the latest destinationDefinitions Airbyte supports',
      tags: ['destination_definition'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_private',
    describeRoute({
      operationId: 'listPrivateDestinationDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadListSchema),
              ),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    describeRoute({
      operationId: 'revokeDestinationDefinitionFromWorkspace',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'revoke a grant to a private, non-custom destinationDefinition from a given workspace',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    describeRoute({
      operationId: 'updateDestinationDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update destinationDefinition',
      tags: ['destination_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    describeRoute({
      operationId: 'completeDestinationOAuth',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Given a destination def ID generate an access/refresh token etc.',
      tags: ['destination_oauth'],
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    describeRoute({
      operationId: 'getDestinationOAuthConsent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
      tags: ['destination_oauth'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    describeRoute({
      operationId: 'setInstancewideDestinationOauthParams',
      responses: {
        '200': { description: 'Successful' },
        '400': ExceptionResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      tags: ['destination_oauth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection',
    describeRoute({
      operationId: 'checkConnectionToDestination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Check connection to the destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    describeRoute({
      operationId: 'checkConnectionToDestinationForUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Check connection for a proposed update to a destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/clone',
    describeRoute({
      operationId: 'cloneDestination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Clone destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationCloneRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/create',
    describeRoute({
      operationId: 'createDestination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create a destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/delete',
    describeRoute({
      operationId: 'deleteDestination',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete the destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get',
    describeRoute({
      operationId: 'getDestination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get configured destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    describeRoute({
      operationId: 'listDestinationsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'List configured destinations for a workspace',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/search',
    describeRoute({
      operationId: 'searchDestinations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Search destinations',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/update',
    describeRoute({
      operationId: 'updateDestination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a destination',
      tags: ['destination'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health',
    describeRoute({
      operationId: 'getHealthCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthCheckReadSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      security: [],
      summary: 'Health Check',
      tags: ['health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancel',
    describeRoute({
      operationId: 'cancelJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Cancels a job',
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get',
    describeRoute({
      operationId: 'getJobInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get information about a job',
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_debug_info',
    describeRoute({
      operationId: 'getJobDebugInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobDebugInfoReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Gets all information needed to debug this job',
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    describeRoute({
      operationId: 'getLastReplicationJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobOptionalReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_light',
    describeRoute({
      operationId: 'getJobInfoLight',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobInfoLightReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get information about a job excluding attempt info and logs',
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_normalization_status',
    describeRoute({
      operationId: 'getAttemptNormalizationStatusesForJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttemptNormalizationStatusReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get normalization status to determine if we can bypass normalization phase',
      tags: ['jobs', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/list',
    describeRoute({
      operationId: 'listJobsFor',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobReadListSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      tags: ['jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/logs/get',
    describeRoute({
      operationId: 'getLogs',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Returns the log file',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get logs',
      tags: ['logs'],
    }),
    validator('json', Schema.toStandardSchemaV1(LogsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try',
    describeRoute({
      operationId: 'tryNotificationConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Try sending a notifications',
      tags: ['notifications'],
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/openapi',
    describeRoute({
      operationId: 'getOpenApiSpec',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Returns the openapi specification file',
        },
      },
      summary: 'Returns the openapi specification',
      tags: ['openapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/check',
    describeRoute({
      operationId: 'checkOperation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckOperationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Check if an operation to be created is valid',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(OperatorConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/create',
    describeRoute({
      operationId: 'createOperation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create an operation to be applied as part of a connection pipeline',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(OperationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/delete',
    describeRoute({
      operationId: 'deleteOperation',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete an operation',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/get',
    describeRoute({
      operationId: 'getOperation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns an operation',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/list',
    describeRoute({
      description: 'List operations for connection.',
      operationId: 'listOperationsForConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns all operations for a connection.',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/update',
    describeRoute({
      operationId: 'updateOperation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update an operation',
      tags: ['operation'],
    }),
    validator('json', Schema.toStandardSchemaV1(OperationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/destinations/check_connection',
    describeRoute({
      operationId: 'executeDestinationCheckConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Run check connection for a given destination configuration',
      tags: ['scheduler'],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    describeRoute({
      operationId: 'executeSourceCheckConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Run check connection for a given source configuration',
      tags: ['scheduler'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    describeRoute({
      operationId: 'executeSourceDiscoverSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Run discover schema for a given source a source configuration',
      tags: ['scheduler'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    describeRoute({
      operationId: 'getSourceDefinitionSpecification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get specification for a SourceDefinition.',
      tags: ['source_definition_specification'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    describeRoute({
      operationId: 'createCustomSourceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Creates a custom sourceDefinition for the given workspace',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    describeRoute({
      operationId: 'deleteSourceDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a source definition',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get',
    describeRoute({
      operationId: 'getSourceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get source',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    describeRoute({
      operationId: 'getSourceDefinitionForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a sourceDefinition that is configured for the given workspace',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    describeRoute({
      operationId: 'grantSourceDefinitionToWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'grant a private, non-custom sourceDefinition to a given workspace',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list',
    describeRoute({
      operationId: 'listSourceDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
      tags: ['source_definition'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    describeRoute({
      operationId: 'listSourceDefinitionsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all the sourceDefinitions the given workspace is configured to use',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_latest',
    describeRoute({
      description: 'Guaranteed to retrieve the latest information on supported sources.',
      operationId: 'listLatestSourceDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the latest sourceDefinitions Airbyte supports',
      tags: ['source_definition'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_private',
    describeRoute({
      operationId: 'listPrivateSourceDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    describeRoute({
      operationId: 'revokeSourceDefinitionFromWorkspace',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'revoke a grant to a private, non-custom sourceDefinition from a given workspace',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    describeRoute({
      operationId: 'updateSourceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a sourceDefinition',
      tags: ['source_definition'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    describeRoute({
      operationId: 'completeSourceOAuth',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Given a source def ID generate an access/refresh token etc.',
      tags: ['source_oauth'],
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    describeRoute({
      operationId: 'getSourceOAuthConsent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
      tags: ['source_oauth'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    describeRoute({
      operationId: 'setInstancewideSourceOauthParams',
      responses: {
        '200': { description: 'Successful' },
        '400': ExceptionResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      tags: ['source_oauth'],
    }),
    validator('json', Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection',
    describeRoute({
      operationId: 'checkConnectionToSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Check connection to the source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection_for_update',
    describeRoute({
      operationId: 'checkConnectionToSourceForUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Check connection for a proposed update to a source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/clone',
    describeRoute({
      operationId: 'cloneSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Clone source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCloneRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/create',
    describeRoute({
      operationId: 'createSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create a source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/delete',
    describeRoute({
      operationId: 'deleteSource',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/discover_schema',
    describeRoute({
      operationId: 'discoverSchemaForSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Discover the schema catalog of the source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get',
    describeRoute({
      operationId: 'getSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list',
    describeRoute({
      description: 'List sources for workspace. Does not return deleted sources.',
      operationId: 'listSourcesForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'List sources for workspace',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    describeRoute({
      operationId: 'getMostRecentSourceActorCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActorCatalogWithUpdatedAtSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get most recent ActorCatalog for source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/search',
    describeRoute({
      operationId: 'searchSources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Search sources',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/update',
    describeRoute({
      operationId: 'updateSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a source',
      tags: ['source'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    describeRoute({
      operationId: 'writeDiscoverCatalogResult',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Should only called from worker, to write result from discover activity back to DB.',
      tags: ['source', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    describeRoute({
      operationId: 'createOrUpdateState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create or update the state for a connection.',
      tags: ['state', 'internal'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/get',
    describeRoute({
      operationId: 'getState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Fetch the current state for a connection.',
      tags: ['state'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/check_updates',
    describeRoute({
      operationId: 'webBackendCheckUpdates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendCheckUpdatesReadSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns a summary of source and destination definitions that could be updated.',
      tags: ['web_backend'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/create',
    describeRoute({
      operationId: 'webBackendCreateConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Create a connection',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    describeRoute({
      operationId: 'webBackendGetConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a connection',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    describeRoute({
      operationId: 'webBackendListConnectionsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns all non-deleted connections for a workspace.',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    describeRoute({
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'webBackendUpdateConnection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a connection',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/geographies/list',
    describeRoute({
      description: 'Returns all available geographies in which a data sync can run.',
      operationId: 'webBackendListGeographies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendGeographiesListResultSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "Returns available geographies can be selected to run data syncs in a particular geography.\nThe 'auto' entry indicates that the sync will be automatically assigned to a geography according\nto the platform default behavior. Entries other than 'auto' are two-letter country codes that\nfollow the ISO 3166-1 alpha-2 standard.\n",
      tags: ['web_backend'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/state/get_type',
    describeRoute({
      operationId: 'getStateType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateTypeSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Fetch the current state type for a connection.',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/workspace/state',
    describeRoute({
      operationId: 'webBackendGetWorkspaceState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendWorkspaceStateResultSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Returns the current state of a workspace',
      tags: ['web_backend'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create',
    describeRoute({
      operationId: 'createWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Creates a workspace',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/delete',
    describeRoute({
      operationId: 'deleteWorkspace',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Deletes a workspace',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get',
    describeRoute({
      operationId: 'getWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Find workspace by ID',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    describeRoute({
      operationId: 'getWorkspaceByConnectionId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Find workspace by connection id',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_slug',
    describeRoute({
      operationId: 'getWorkspaceBySlug',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Find workspace by slug',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(SlugRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list',
    describeRoute({
      operationId: 'listWorkspaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all workspaces registered in the current Airbyte deployment',
      tags: ['workspace'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    describeRoute({
      operationId: 'updateWorkspaceFeedback',
      responses: {
        '204': { description: 'The feedback state has been properly updated' },
        '404': NotFoundResponseResponse,
      },
      summary: 'Update workspace feedback state',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update',
    describeRoute({
      operationId: 'updateWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update workspace state',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update_name',
    describeRoute({
      operationId: 'updateWorkspaceName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update workspace name',
      tags: ['workspace'],
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
