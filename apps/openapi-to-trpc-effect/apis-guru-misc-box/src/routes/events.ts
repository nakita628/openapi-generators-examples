import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { EventsSchema, RealtimeServersSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_type: Schema.Literals([
            'all',
            'changes',
            'sync',
            'admin_logs',
            'admin_logs_streaming',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          stream_position: Schema.optionalKey(Schema.String),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          event_type: Schema.optionalKey(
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
    )
    .output(Schema.toStandardSchemaV1(EventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsEvents: t.procedure
    .output(Schema.toStandardSchemaV1(RealtimeServersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
