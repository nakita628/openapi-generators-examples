import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
  GoogleCloudEssentialcontactsV1ContactSchema,
  GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'email?': type('string').describe(
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
        ),
        'languageTag?': type('string').describe(
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
        ),
        'notificationCategorySubscriptions?': type(
          "'NOTIFICATION_CATEGORY_UNSPECIFIED' | 'ALL' | 'SUSPENSION' | 'SECURITY' | 'TECHNICAL' | 'BILLING' | 'LEGAL' | 'PRODUCT_UPDATES' | 'TECHNICAL_INCIDENTS'",
        )
          .array()
          .describe(
            'Required. The categories of notifications that the contact will receive communications for.',
          ),
        'validateTime?': type('string').describe(
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
        ),
        'validationState?': type("'VALIDATION_STATE_UNSPECIFIED' | 'VALID' | 'INVALID'").describe(
          'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
        ),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContacts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ListContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContacts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'email?': type('string').describe(
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
        ),
        'languageTag?': type('string').describe(
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
        ),
        'name?': type('string').describe(
          'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
        ),
        'notificationCategorySubscriptions?': type(
          "'NOTIFICATION_CATEGORY_UNSPECIFIED' | 'ALL' | 'SUSPENSION' | 'SECURITY' | 'TECHNICAL' | 'BILLING' | 'LEGAL' | 'PRODUCT_UPDATES' | 'TECHNICAL_INCIDENTS'",
        )
          .array()
          .describe(
            'Required. The categories of notifications that the contact will receive communications for.',
          ),
        'validateTime?': type('string').describe(
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
        ),
        'validationState?': type("'VALIDATION_STATE_UNSPECIFIED' | 'VALID' | 'INVALID'").describe(
          'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
        ),
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContactsCompute: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'notificationCategories?': type(
          "'NOTIFICATION_CATEGORY_UNSPECIFIED' | 'ALL' | 'SUSPENSION' | 'SECURITY' | 'TECHNICAL' | 'BILLING' | 'LEGAL' | 'PRODUCT_UPDATES' | 'TECHNICAL_INCIDENTS'",
        ).array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceContactsSendTestMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'contacts?': type('string[]').describe(
          'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
        ),
        'notificationCategory?': type(
          "'NOTIFICATION_CATEGORY_UNSPECIFIED' | 'ALL' | 'SUSPENSION' | 'SECURITY' | 'TECHNICAL' | 'BILLING' | 'LEGAL' | 'PRODUCT_UPDATES' | 'TECHNICAL_INCIDENTS'",
        ).describe(
          'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
