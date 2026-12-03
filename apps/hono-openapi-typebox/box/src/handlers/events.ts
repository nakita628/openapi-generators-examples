import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, EventsSchema, RealtimeServersSchema } from '../components'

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

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'get_events',
      summary: 'List user and enterprise events',
      description:
        'Returns up to a year of past events for a given user\nor for the entire enterprise.\n\nBy default this returns events for the authenticated user. To retrieve events\nfor the entire enterprise, set the `stream_type` to `admin_logs_streaming`\nfor live monitoring of new events, or `admin_logs` for querying across\nhistorical events. The user making the API call will\nneed to have admin privileges, and the application will need to have the\nscope `manage enterprise properties` checked.',
      responses: {
        '200': {
          description:
            'Returns a list of event objects.\n\nEvents objects are returned in pages, with each page (chunk)\nincluding a list of event objects. The response includes a\n`chunk_size` parameter indicating how many events were returned in this\nchunk, as well as the next `stream_position` that can be\nqueried.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventsSchema)) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stream_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('changes'),
                Type.Literal('sync'),
                Type.Literal('admin_logs'),
                Type.Literal('admin_logs_streaming'),
              ],
              { default: 'all' },
            ),
          ),
          stream_position: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          event_type: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('ACCESS_GRANTED'),
                  Type.Literal('ACCESS_REVOKED'),
                  Type.Literal('ADD_DEVICE_ASSOCIATION'),
                  Type.Literal('ADD_LOGIN_ACTIVITY_DEVICE'),
                  Type.Literal('ADMIN_LOGIN'),
                  Type.Literal('ADVANCED_FOLDER_SETTINGS_UPDATE'),
                  Type.Literal('APPLICATION_CREATED'),
                  Type.Literal('APPLICATION_PUBLIC_KEY_ADDED'),
                  Type.Literal('APPLICATION_PUBLIC_KEY_DELETED'),
                  Type.Literal('CHANGE_ADMIN_ROLE'),
                  Type.Literal('CHANGE_FOLDER_PERMISSION'),
                  Type.Literal('COLLABORATION_ACCEPT'),
                  Type.Literal('COLLABORATION_EXPIRATION'),
                  Type.Literal('COLLABORATION_INVITE'),
                  Type.Literal('COLLABORATION_REMOVE'),
                  Type.Literal('COLLABORATION_ROLE_CHANGE'),
                  Type.Literal('COMMENT_CREATE'),
                  Type.Literal('COMMENT_DELETE'),
                  Type.Literal('COMMENT_EDIT'),
                  Type.Literal('CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY'),
                  Type.Literal('CONTENT_WORKFLOW_AUTOMATION_ADD'),
                  Type.Literal('CONTENT_WORKFLOW_AUTOMATION_DELETE'),
                  Type.Literal('CONTENT_WORKFLOW_POLICY_ADD'),
                  Type.Literal('CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION'),
                  Type.Literal('CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION'),
                  Type.Literal('COPY'),
                  Type.Literal('DATA_RETENTION_CREATE_RETENTION'),
                  Type.Literal('DATA_RETENTION_REMOVE_RETENTION'),
                  Type.Literal('DELETE'),
                  Type.Literal('DELETE_USER'),
                  Type.Literal('DEVICE_TRUST_CHECK_FAILED'),
                  Type.Literal('DOWNLOAD'),
                  Type.Literal('EDIT'),
                  Type.Literal('EDIT_USER'),
                  Type.Literal('EMAIL_ALIAS_CONFIRM'),
                  Type.Literal('EMAIL_ALIAS_PRIMARY'),
                  Type.Literal('EMAIL_ALIAS_REMOVE'),
                  Type.Literal('EMAIL_UPLOAD_DISABLED'),
                  Type.Literal('EMAIL_UPLOAD_ENABLED'),
                  Type.Literal('ENTERPRISE_APP_AUTHORIZATION_UPDATE'),
                  Type.Literal('EXTERNAL_COLLAB_SECURITY_SETTINGS'),
                  Type.Literal('FAILED_LOGIN'),
                  Type.Literal('FAVORITE'),
                  Type.Literal('FILE_MARKED_MALICIOUS'),
                  Type.Literal('FILE_REQUEST_CREATE'),
                  Type.Literal('FILE_REQUEST_DELETE'),
                  Type.Literal('FILE_REQUEST_UPDATE'),
                  Type.Literal('FILE_VERSION_RESTORE'),
                  Type.Literal('FILE_WATERMARKED_DOWNLOAD'),
                  Type.Literal('GROUP_ADD_ITEM'),
                  Type.Literal('GROUP_ADD_USER'),
                  Type.Literal('GROUP_CREATION'),
                  Type.Literal('GROUP_DELETION'),
                  Type.Literal('GROUP_EDITED'),
                  Type.Literal('GROUP_REMOVE_ITEM'),
                  Type.Literal('GROUP_REMOVE_USER'),
                  Type.Literal('ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER'),
                  Type.Literal('ITEM_EMAIL_SEND'),
                  Type.Literal('ITEM_MODIFY'),
                  Type.Literal('ITEM_OPEN'),
                  Type.Literal('ITEM_SHARED_UPDATE'),
                  Type.Literal('ITEM_SYNC'),
                  Type.Literal('ITEM_UNSYNC'),
                  Type.Literal('LEGAL_HOLD_ASSIGNMENT_CREATE'),
                  Type.Literal('LEGAL_HOLD_ASSIGNMENT_DELETE'),
                  Type.Literal('LEGAL_HOLD_POLICY_CREATE'),
                  Type.Literal('LEGAL_HOLD_POLICY_DELETE'),
                  Type.Literal('LEGAL_HOLD_POLICY_UPDATE'),
                  Type.Literal('LOCK'),
                  Type.Literal('LOGIN'),
                  Type.Literal('METADATA_CASCADE_POLICY_APPLY'),
                  Type.Literal('METADATA_CASCADE_POLICY_CREATE'),
                  Type.Literal('METADATA_INSTANCE_COPY'),
                  Type.Literal('METADATA_INSTANCE_CREATE'),
                  Type.Literal('METADATA_INSTANCE_DELETE'),
                  Type.Literal('METADATA_INSTANCE_UPDATE'),
                  Type.Literal('METADATA_TEMPLATE_CREATE'),
                  Type.Literal('METADATA_TEMPLATE_DELETE'),
                  Type.Literal('METADATA_TEMPLATE_UPDATE'),
                  Type.Literal('MOVE'),
                  Type.Literal('NEW_USER'),
                  Type.Literal('OAUTH2_ACCESS_TOKEN_REVOKE'),
                  Type.Literal('OAUTH2_REFRESH_TOKEN_REVOKE'),
                  Type.Literal('PREVIEW'),
                  Type.Literal('REMOVE_DEVICE_ASSOCIATION'),
                  Type.Literal('REMOVE_LOGIN_ACTIVITY_DEVICE'),
                  Type.Literal('RENAME'),
                  Type.Literal('RETENTION_POLICY_ASSIGNMENT_ADD'),
                  Type.Literal('SHARE'),
                  Type.Literal('SHARED_LINK_ONE_TIME_PASSCODE_ACCESS'),
                  Type.Literal('SHARED_LINK_ONE_TIME_PASSCODE_CHALLENGE'),
                  Type.Literal('SHARED_LINK_SEND'),
                  Type.Literal('SHARE_EXPIRATION'),
                  Type.Literal('SHIELD_ALERT'),
                  Type.Literal('SHIELD_DOWNLOAD_BLOCKED'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION'),
                  Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED'),
                  Type.Literal('SHIELD_JUSTIFICATION_APPROVAL'),
                  Type.Literal('SHIELD_PREVIEW_BLOCKED'),
                  Type.Literal('SHIELD_SHARED_LINK_ACCESS_BLOCKED'),
                  Type.Literal('SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_CREATE'),
                  Type.Literal('SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_UPDATE'),
                  Type.Literal('SIGN_DOCUMENT_ASSIGNED'),
                  Type.Literal('SIGN_DOCUMENT_CANCELLED'),
                  Type.Literal('SIGN_DOCUMENT_COMPLETED'),
                  Type.Literal('SIGN_DOCUMENT_CONVERTED'),
                  Type.Literal('SIGN_DOCUMENT_CREATED'),
                  Type.Literal('SIGN_DOCUMENT_DECLINED'),
                  Type.Literal('SIGN_DOCUMENT_EXPIRED'),
                  Type.Literal('SIGN_DOCUMENT_SIGNED'),
                  Type.Literal('SIGN_DOCUMENT_VIEWED_BY_SIGNED'),
                  Type.Literal('SIGNER_DOWNLOADED'),
                  Type.Literal('SIGNER_FORWARDED'),
                  Type.Literal('STORAGE_EXPIRATION'),
                  Type.Literal('TASK_ASSIGNMENT_CREATE'),
                  Type.Literal('TASK_ASSIGNMENT_DELETE'),
                  Type.Literal('TASK_ASSIGNMENT_UPDATE'),
                  Type.Literal('TASK_CREATE'),
                  Type.Literal('TASK_UPDATE'),
                  Type.Literal('TERMS_OF_SERVICE_ACCEPT'),
                  Type.Literal('TERMS_OF_SERVICE_REJECT'),
                  Type.Literal('UNDELETE'),
                  Type.Literal('UNFAVORITE'),
                  Type.Literal('UNLOCK'),
                  Type.Literal('UNSHARE'),
                  Type.Literal('UPDATE_COLLABORATION_EXPIRATION'),
                  Type.Literal('UPDATE_SHARE_EXPIRATION'),
                  Type.Literal('UPLOAD'),
                  Type.Literal('USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE'),
                  Type.Literal('WATERMARK_LABEL_CREATE'),
                  Type.Literal('WATERMARK_LABEL_DELETE'),
                  Type.Literal('WORKFLOW_AUTOMATION_CREATE'),
                  Type.Literal('WORKFLOW_AUTOMATION_DELETE'),
                  Type.Literal('WORKFLOW_AUTOMATION_UPDATE'),
                ],
                { description: 'An event type that can be filtered by.' },
              ),
            ),
          ),
          created_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/events',
    describeRoute({
      operationId: 'options_events',
      summary: 'Get events long poll endpoint',
      tags: ['Events'],
      description:
        'Returns a list of real-time servers that can be used for long-polling updates\nto the [event stream](https://developer.box.com/reference/get-events).\n\nLong polling is the concept where a HTTP request is kept open until the\nserver sends a response, then repeating the process over and over to receive\nupdated responses.\n\nLong polling the event stream can only be used for user events, not for\nenterprise events.\n\nTo use long polling, first use this endpoint to retrieve a list of long poll\nURLs. Next, make a long poll request to any of the provided URLs.\n\nWhen an event occurs in monitored account a response with the value\n`new_change` will be sent. The response contains no other details as\nit only serves as a prompt to take further action such as sending a\nrequest to the [events endpoint](https://developer.box.com/reference/get-events) with the last known\n`stream_position`.\n\nAfter the server sends this response it closes the connection. You must now\nrepeat the long poll process to begin listening for events again.\n\nIf no events occur for a while and the connection times out you will\nreceive a response with the value `reconnect`. When you receive this response\nyou’ll make another call to this endpoint to restart the process.\n\nIf you receive no events in `retry_timeout` seconds then you will need to\nmake another request to the real-time server (one of the URLs in the response\nfor this endpoint). This might be necessary due to network errors.\n\nFinally, if you receive a `max_retries` error when making a request to the\nreal-time server, you should start over by making a call to this endpoint\nfirst.',
      responses: {
        '200': {
          description:
            'Returns a paginated array of servers that can be used\ninstead of the regular endpoints for long-polling events.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RealtimeServersSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
