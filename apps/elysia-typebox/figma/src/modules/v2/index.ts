import { Elysia } from 'elysia'
import {
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
  FolderSchema,
  ResponsePaginationSchema,
  WebhookV2Schema,
  WebhookV2EventSchema,
  WebhookV2RequestSchema,
  WebhookV2RequestInfoSchema,
  WebhookV2ResponseInfoSchema,
  WebhookV2StatusSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ErrorResponsePayloadWithErrMessage: ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBoolean: ErrorResponsePayloadWithErrorBooleanSchema,
    Folder: FolderSchema,
    ResponsePagination: ResponsePaginationSchema,
    WebhookV2: WebhookV2Schema,
    WebhookV2Event: WebhookV2EventSchema,
    WebhookV2Request: WebhookV2RequestSchema,
    WebhookV2RequestInfo: WebhookV2RequestInfoSchema,
    WebhookV2ResponseInfo: WebhookV2ResponseInfoSchema,
    WebhookV2Status: WebhookV2StatusSchema,
  })
  .get('/v2/teams/:team_id/folders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTeamFoldersParams,
    response: {
      200: V2Model.getTeamFoldersResponse200,
      400: V2Model.getTeamFoldersResponse400,
      403: V2Model.getTeamFoldersResponse403,
      404: V2Model.getTeamFoldersResponse404,
      429: V2Model.getTeamFoldersResponse429,
      500: V2Model.getTeamFoldersResponse500,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get top-level folders in a team',
      description:
        'Get a list of the top-level folders (previously called "projects") within the specified team. Subfolders can be traversed with the GET /v2/folders/{folder_id}/folders endpoint. It is not possible to programmatically obtain team IDs. To obtain a team ID, navigate to the team page in the Figma file browser. The team ID is present in the URL after the word team. For example, in `https://www.figma.com/files/181033233908053158/team/1535685101263221741`, the team ID is `1535685101263221741`.',
      operationId: 'getTeamFolders',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
    },
  })
  .get('/v2/folders/:folder_id/folders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFolderFoldersParams,
    response: {
      200: V2Model.getFolderFoldersResponse200,
      400: V2Model.getFolderFoldersResponse400,
      403: V2Model.getFolderFoldersResponse403,
      404: V2Model.getFolderFoldersResponse404,
      429: V2Model.getFolderFoldersResponse429,
      500: V2Model.getFolderFoldersResponse500,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get subfolders in a folder',
      description: 'Get a list of the direct subfolders within the specified folder.',
      operationId: 'getFolderFolders',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
    },
  })
  .get('/v2/folders/:folder_id/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFolderFilesParams,
    query: V2Model.getFolderFilesQuery,
    response: {
      200: V2Model.getFolderFilesResponse200,
      400: V2Model.getFolderFilesResponse400,
      403: V2Model.getFolderFilesResponse403,
      404: V2Model.getFolderFilesResponse404,
      429: V2Model.getFolderFilesResponse429,
      500: V2Model.getFolderFilesResponse500,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get files in a folder',
      description: 'Get a list of the files directly within the specified folder.',
      operationId: 'getFolderFiles',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
    },
  })
  .get('/v2/folders/:folder_id/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFolderMetaParams,
    response: {
      200: V2Model.getFolderMetaResponse200,
      403: V2Model.getFolderMetaResponse403,
      404: V2Model.getFolderMetaResponse404,
      429: V2Model.getFolderMetaResponse429,
      500: V2Model.getFolderMetaResponse500,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder metadata',
      description:
        'Get metadata for a folder (name, thumbnail, file count, timestamps) without enumerating its files.',
      operationId: 'getFolderMeta',
      security: [{ PlanAccessToken: [] }, { OAuth2: ['folder_metadata:read'] }],
    },
  })
  .get('/v2/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getWebhooksQuery,
    response: {
      200: V2Model.getWebhooksResponse200,
      400: V2Model.getWebhooksResponse400,
      403: V2Model.getWebhooksResponse403,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhooks by context or plan',
      description:
        'Returns a list of webhooks corresponding to the context or plan provided, if they exist. For plan, the webhooks for all contexts that you have access to will be returned, and theresponse is paginated',
      operationId: 'getWebhooks',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read'] },
      ],
    },
  })
  .post('/v2/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.postWebhookBody,
    response: {
      200: 'WebhookV2',
      400: V2Model.postWebhookResponse400,
      403: V2Model.postWebhookResponse403,
      429: V2Model.postWebhookResponse429,
      500: V2Model.postWebhookResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Create a new webhook which will call the specified endpoint when the event triggers. By default, this webhook will automatically send a PING event to the endpoint when it is created. If this behavior is not desired, you can create the webhook and set the status to PAUSED and reactivate it later.',
      operationId: 'postWebhook',
      callbacks: {
        ping: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'Ping event',
              description:
                'Triggers when a webhook is created. Used for debugging. Cannot be subscribed to, all webhooks will receive `PING` events.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'The webhook will send a PING event to the endpoint when it is created.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookPingPayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        fileUpdate: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'File update event',
              description: 'Triggers within 30 minutes of editing inactivity in a file.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'This is useful when you want to stay up-to-date with the contents of a file. For example, you could generate a static website from your Figma document and keep it always up-to-date with this webhook.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookFileUpdatePayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        fileVersionUpdate: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'File version update event',
              description:
                'Triggers whenever a named version is created in the version history of a file.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'This is useful for workflow integrations. For example, suppose you have a Figma document with icon assets. When the design for an asset is updated and ready to publish, you can have a member of the team tag that version in the version history and then use this webhook event to generate and deploy your new asset version.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookFileVersionUpdatePayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        fileDelete: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'File delete event',
              description:
                'Triggers whenever a file has been deleted. If you subscribe to `FILE_UPDATE`, you automatically get these notifications. Note that this does not trigger on all files within a folder, if the folder is deleted.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'Note if a folder is deleted, this event will not trigger for files within the folder.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookFileDeletePayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        libraryPublish: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'Library publish event',
              description: 'Triggers whenever a library file is published.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'This is useful for workflow integrations. This webhook could integrate with Slack, Asana or Jira, notifying designers to modify their assets when new components are published.\n\nNote: when a library is published, a separate `LIBRARY_PUBLISH` event will be triggered for each type of library asset (components, styles, and variables) that has changes.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookLibraryPublishPayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        fileComment: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'File comment event',
              description: 'Triggers when someone comments on a file.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'This webhook could integrate with Asana or Jira and automatically create tasks whenever a user comments. It could also integrate with Slack and notify mentioned users.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookFileCommentPayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code\n                    if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
        devModeStatusUpdate: {
          '{$request.body#/endpoint}': {
            post: {
              summary: 'Dev mode status update event',
              description: 'Triggers whenever the Dev Mode status for a layer in a file changes.',
              security: [{ PersonalAccessToken: [] }, { OAuth2: ['webhooks:write'] }],
              requestBody: {
                description:
                  'This is useful for task management integrations. For example, you could use this webhook to update a task in Jira or Asana when the Dev Mode status of a layer changes.',
                required: true,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookDevModeStatusUpdatePayload' },
                  },
                },
              },
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this HTTP status code if the data was received successfully',
                },
                '400': {
                  description:
                    'If your server returns a non-200 status code, or takes too long, the Figma API will treat this as an error. Figma retries failed requests 3 times with an exponential backoff strategy.',
                },
              },
            },
          },
        },
      },
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
    },
  })
  .get('/v2/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getWebhookParams,
    response: {
      200: 'WebhookV2',
      400: V2Model.getWebhookResponse400,
      403: V2Model.getWebhookResponse403,
      404: V2Model.getWebhookResponse404,
      429: V2Model.getWebhookResponse429,
      500: V2Model.getWebhookResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description: 'Get a webhook by ID.',
      operationId: 'getWebhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
    },
  })
  .put('/v2/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putWebhookParams,
    body: V2Model.putWebhookBody,
    response: {
      200: 'WebhookV2',
      400: V2Model.putWebhookResponse400,
      403: V2Model.putWebhookResponse403,
      404: V2Model.putWebhookResponse404,
      429: V2Model.putWebhookResponse429,
      500: V2Model.putWebhookResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description: 'Update a webhook by ID.',
      operationId: 'putWebhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
    },
  })
  .delete('/v2/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteWebhookParams,
    response: {
      200: 'WebhookV2',
      400: V2Model.deleteWebhookResponse400,
      403: V2Model.deleteWebhookResponse403,
      404: V2Model.deleteWebhookResponse404,
      429: V2Model.deleteWebhookResponse429,
      500: V2Model.deleteWebhookResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Deletes the specified webhook. This operation cannot be reversed.',
      operationId: 'deleteWebhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
    },
  })
  .get('/v2/teams/:team_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTeamWebhooksParams,
    response: {
      200: V2Model.getTeamWebhooksResponse200,
      403: V2Model.getTeamWebhooksResponse403,
      404: V2Model.getTeamWebhooksResponse404,
      429: V2Model.getTeamWebhooksResponse429,
      500: V2Model.getTeamWebhooksResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: '[Deprecated] Get team webhooks',
      description: 'Returns all webhooks registered under the specified team.',
      operationId: 'getTeamWebhooks',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
    },
  })
  .get('/v2/webhooks/:webhook_id/requests', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getWebhookRequestsParams,
    response: {
      200: V2Model.getWebhookRequestsResponse200,
      400: V2Model.getWebhookRequestsResponse400,
      403: V2Model.getWebhookRequestsResponse403,
      404: V2Model.getWebhookRequestsResponse404,
      429: V2Model.getWebhookRequestsResponse429,
      500: V2Model.getWebhookRequestsResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook requests',
      description: 'Returns all webhook requests sent within the last week. Useful for debugging.',
      operationId: 'getWebhookRequests',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
    },
  })
