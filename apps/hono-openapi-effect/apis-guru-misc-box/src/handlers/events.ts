import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, EventsSchema, RealtimeServersSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description:
        'Returns up to a year of past events for a given user\nor for the entire enterprise.\n\nBy default this returns events for the authenticated user. To retrieve events\nfor the entire enterprise, set the `stream_type` to `admin_logs_streaming`\nfor live monitoring of new events, or `admin_logs` for querying across\nhistorical events. The user making the API call will\nneed to have admin privileges, and the application will need to have the\nscope `manage enterprise properties` checked.',
      operationId: 'get_events',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventsSchema)) },
          },
          description:
            'Returns a list of event objects.\n\nEvents objects are returned in pages, with each page (chunk)\nincluding a list of event objects. The response includes a\n`chunk_size` parameter indicating how many events were returned in this\nchunk, as well as the next `stream_position` that can be\nqueried.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List user and enterprise events',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_type: Schema.Literals([
            'all',
            'changes',
            'sync',
            'admin_logs',
            'admin_logs_streaming',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          stream_position: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          event_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'ACCESS_GRANTED',
                    'ACCESS_REVOKED',
                    'ADD_DEVICE_ASSOCIATION',
                    'ADD_LOGIN_ACTIVITY_DEVICE',
                    'ADMIN_LOGIN',
                    'APPLICATION_CREATED',
                    'APPLICATION_PUBLIC_KEY_ADDED',
                    'APPLICATION_PUBLIC_KEY_DELETED',
                    'CHANGE_ADMIN_ROLE',
                    'CHANGE_FOLDER_PERMISSION',
                    'COLLABORATION_ACCEPT',
                    'COLLABORATION_EXPIRATION',
                    'COLLABORATION_INVITE',
                    'COLLABORATION_REMOVE',
                    'COLLABORATION_ROLE_CHANGE',
                    'COMMENT_CREATE',
                    'COMMENT_DELETE',
                    'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY',
                    'CONTENT_WORKFLOW_AUTOMATION_ADD',
                    'CONTENT_WORKFLOW_AUTOMATION_DELETE',
                    'CONTENT_WORKFLOW_POLICY_ADD',
                    'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION',
                    'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION',
                    'COPY',
                    'DATA_RETENTION_CREATE_RETENTION',
                    'DATA_RETENTION_REMOVE_RETENTION',
                    'DELETE',
                    'DELETE_USER',
                    'DEVICE_TRUST_CHECK_FAILED',
                    'DOWNLOAD',
                    'EDIT',
                    'EDIT_USER',
                    'EMAIL_ALIAS_CONFIRM',
                    'EMAIL_ALIAS_REMOVE',
                    'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
                    'EXTERNAL_COLLAB_SECURITY_SETTINGS',
                    'FAILED_LOGIN',
                    'FILE_MARKED_MALICIOUS',
                    'FILE_WATERMARKED_DOWNLOAD',
                    'GROUP_ADD_ITEM',
                    'GROUP_ADD_USER',
                    'GROUP_CREATION',
                    'GROUP_DELETION',
                    'GROUP_EDITED',
                    'GROUP_REMOVE_ITEM',
                    'GROUP_REMOVE_USER',
                    'ITEM_MODIFY',
                    'ITEM_OPEN',
                    'ITEM_SHARED_UPDATE',
                    'ITEM_SYNC',
                    'ITEM_UNSYNC',
                    'LEGAL_HOLD_ASSIGNMENT_CREATE',
                    'LEGAL_HOLD_ASSIGNMENT_DELETE',
                    'LEGAL_HOLD_POLICY_CREATE',
                    'LEGAL_HOLD_POLICY_DELETE',
                    'LEGAL_HOLD_POLICY_UPDATE',
                    'LOCK',
                    'LOGIN',
                    'METADATA_INSTANCE_CREATE',
                    'METADATA_INSTANCE_DELETE',
                    'METADATA_INSTANCE_UPDATE',
                    'METADATA_TEMPLATE_CREATE',
                    'METADATA_TEMPLATE_DELETE',
                    'METADATA_TEMPLATE_UPDATE',
                    'MOVE',
                    'NEW_USER',
                    'OAUTH2_ACCESS_TOKEN_REVOKE',
                    'PREVIEW',
                    'REMOVE_DEVICE_ASSOCIATION',
                    'REMOVE_LOGIN_ACTIVITY_DEVICE',
                    'RENAME',
                    'RETENTION_POLICY_ASSIGNMENT_ADD',
                    'SHARE',
                    'SHARE_EXPIRATION',
                    'SHIELD_ALERT',
                    'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
                    'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
                    'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
                    'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
                    'SHIELD_JUSTIFICATION_APPROVAL',
                    'SIGN_DOCUMENT_ASSIGNED',
                    'SIGN_DOCUMENT_CANCELLED',
                    'SIGN_DOCUMENT_COMPLETED',
                    'SIGN_DOCUMENT_CONVERTED',
                    'SIGN_DOCUMENT_CREATED',
                    'SIGN_DOCUMENT_DECLINED',
                    'SIGN_DOCUMENT_EXPIRED',
                    'SIGN_DOCUMENT_SIGNED',
                    'SIGN_DOCUMENT_VIEWED_BY_SIGNED',
                    'SIGNER_DOWNLOADED',
                    'SIGNER_FORWARDED',
                    'STORAGE_EXPIRATION',
                    'TASK_ASSIGNMENT_CREATE',
                    'TASK_ASSIGNMENT_DELETE',
                    'TASK_ASSIGNMENT_UPDATE',
                    'TASK_CREATE',
                    'TASK_UPDATE',
                    'TERMS_OF_SERVICE_ACCEPT',
                    'TERMS_OF_SERVICE_REJECT',
                    'UNDELETE',
                    'UNLOCK',
                    'UNSHARE',
                    'UPDATE_COLLABORATION_EXPIRATION',
                    'UPDATE_SHARE_EXPIRATION',
                    'UPLOAD',
                    'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE',
                    'WATERMARK_LABEL_CREATE',
                    'WATERMARK_LABEL_DELETE',
                  ]).annotate({ description: 'An event type that can be filtered by' }),
                ),
              ),
            ),
          ),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/events',
    describeRoute({
      description:
        'Returns a list of real-time servers that can be used for long-polling updates\nto the [event stream](#get-events).\n\nLong polling is the concept where a HTTP request is kept open until the\nserver sends a response, then repeating the process over and over to receive\nupdated responses.\n\nLong polling the event stream can only be used for user events, not for\nenterprise events.\n\nTo use long polling, first use this endpoint to retrieve a list of long poll\nURLs. Next, make a long poll request to any of the provided URLs.\n\nWhen an event occurs in monitored account a response with the value\n`new_change` will be sent. The response contains no other details as\nit only serves as a prompt to take further action such as sending a\nrequest to the [events endpoint](#get-events) with the last known\n`stream_position`.\n\nAfter the server sends this response it closes the connection. You must now\nrepeat the long poll process to begin listening for events again.\n\nIf no events occur for a while and the connection times out you will\nreceive a response with the value `reconnect`. When you receive this response\nyou’ll make another call to this endpoint to restart the process.\n\nIf you receive no events in `retry_timeout` seconds then you will need to\nmake another request to the real-time server (one of the URLs in the response\nfor this endpoint). This might be necessary due to network errors.\n\nFinally, if you receive a `max_retries` error when making a request to the\nreal-time server, you should start over by making a call to this endpoint\nfirst.',
      operationId: 'options_events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RealtimeServersSchema)),
            },
          },
          description:
            'Returns a paginated array of servers that can be used\ninstead of the regular endpoints for long-polling events.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get events long poll endpoint',
      tags: ['Events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
