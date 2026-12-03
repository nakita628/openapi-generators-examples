import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhookV2EventSchema,
  WebhookV2StatusSchema,
  GetTeamFoldersResponseResponse,
  GetFolderFoldersResponseResponse,
  GetFolderMetaResponseResponse,
  GetFolderFilesResponseResponse,
  PostWebhookResponseResponse,
  GetWebhookResponseResponse,
  GetWebhooksResponseResponse,
  PutWebhookResponseResponse,
  DeleteWebhookResponseResponse,
  GetTeamWebhooksResponseResponse,
  GetWebhookRequestsResponseResponse,
  BadRequestErrorResponseWithErrorBooleanResponse,
  ForbiddenErrorResponseWithErrMessageResponse,
  NotFoundErrorResponseWithErrMessageResponse,
  NotFoundErrorResponseWithErrorBooleanResponse,
  TooManyRequestsErrorResponseWithErrMessageResponse,
  InternalServerErrorResponseWithErrMessageResponse,
  InternalServerErrorResponseWithErrorBooleanResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get top-level folders in a team',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
      description:
        'Get a list of the top-level folders (previously called "projects") within the specified team. Subfolders can be traversed with the GET /v2/folders/{folder_id}/folders endpoint. It is not possible to programmatically obtain team IDs. To obtain a team ID, navigate to the team page in the Figma file browser. The team ID is present in the URL after the word team. For example, in `https://www.figma.com/files/181033233908053158/team/1535685101263221741`, the team ID is `1535685101263221741`.',
      operationId: 'getTeamFolders',
      responses: {
        '200': GetTeamFoldersResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ team_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/folders',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get subfolders in a folder',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
      description: 'Get a list of the direct subfolders within the specified folder.',
      operationId: 'getFolderFolders',
      responses: {
        '200': GetFolderFoldersResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get files in a folder',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['folders:read'] },
      ],
      description: 'Get a list of the files directly within the specified folder.',
      operationId: 'getFolderFiles',
      responses: {
        '200': GetFolderFilesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          branch_data: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/meta',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get folder metadata',
      security: [{ PlanAccessToken: [] }, { OAuth2: ['folder_metadata:read'] }],
      description:
        'Get metadata for a folder (name, thumbnail, file count, timestamps) without enumerating its files.',
      operationId: 'getFolderMeta',
      responses: {
        '200': GetFolderMetaResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get webhooks by context or plan',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read'] },
      ],
      description:
        'Returns a list of webhooks corresponding to the context or plan provided, if they exist. For plan, the webhooks for all contexts that you have access to will be returned, and theresponse is paginated',
      operationId: 'getWebhooks',
      responses: {
        '200': GetWebhooksResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(Type.String()),
          context_id: Type.Optional(Type.String()),
          plan_api_id: Type.Optional(Type.String()),
          cursor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
      description:
        'Create a new webhook which will call the specified endpoint when the event triggers. By default, this webhook will automatically send a PING event to the endpoint when it is created. If this behavior is not desired, you can create the webhook and set the status to PAUSED and reactivate it later.',
      operationId: 'postWebhook',
      responses: {
        '200': PostWebhookResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          event_type: WebhookV2EventSchema,
          team_id: Type.Optional(
            Type.String({
              description:
                "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
              deprecated: true,
            }),
          ),
          context: Type.String({
            description: 'Context to create the webhook for. Must be "team", "project", or "file".',
          }),
          context_id: Type.String({
            description: 'The id of the context you want to receive updates about.',
          }),
          endpoint: Type.String({
            description:
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          }),
          passcode: Type.String({
            description:
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          }),
          status: Type.Optional(WebhookV2StatusSchema),
          description: Type.Optional(
            Type.String({
              description:
                'User provided description or name for the webhook. Max length 150 characters.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
      description: 'Get a webhook by ID.',
      operationId: 'getWebhook',
      responses: {
        '200': GetWebhookResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
      description: 'Update a webhook by ID.',
      operationId: 'putWebhook',
      responses: {
        '200': PutWebhookResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          event_type: WebhookV2EventSchema,
          endpoint: Type.String({
            description:
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          }),
          passcode: Type.String({
            description:
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          }),
          status: Type.Optional(WebhookV2StatusSchema),
          description: Type.Optional(
            Type.String({
              description:
                'User provided description or name for the webhook. Max length 150 characters.',
            }),
          ),
          team_id: Type.Unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:write'] },
      ],
      description: 'Deletes the specified webhook. This operation cannot be reversed.',
      operationId: 'deleteWebhook',
      responses: {
        '200': DeleteWebhookResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      summary: '[Deprecated] Get team webhooks',
      deprecated: true,
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
      description: 'Returns all webhooks registered under the specified team.',
      operationId: 'getTeamWebhooks',
      responses: {
        '200': GetTeamWebhooksResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ team_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get webhook requests',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['webhooks:read', 'files:read'] },
      ],
      description: 'Returns all webhook requests sent within the last week. Useful for debugging.',
      operationId: 'getWebhookRequests',
      responses: {
        '200': GetWebhookRequestsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
