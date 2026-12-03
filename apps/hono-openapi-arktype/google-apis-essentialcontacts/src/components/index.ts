import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleCloudEssentialcontactsV1ContactSchema = type({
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
})
  .describe('A contact that will receive notifications from Google Cloud.')
  .configure({ ref: 'GoogleCloudEssentialcontactsV1Contact' })

export type GoogleCloudEssentialcontactsV1Contact =
  typeof GoogleCloudEssentialcontactsV1ContactSchema.infer

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = type({
  'contacts?': type(GoogleCloudEssentialcontactsV1ContactSchema)
    .array()
    .describe(
      'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
    ),
  'nextPageToken?': type('string').describe(
    'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
  ),
})
  .describe('Response message for the ComputeContacts method.')
  .configure({ ref: 'GoogleCloudEssentialcontactsV1ComputeContactsResponse' })

export type GoogleCloudEssentialcontactsV1ComputeContactsResponse =
  typeof GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema.infer

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = type({
  'contacts?': type(GoogleCloudEssentialcontactsV1ContactSchema)
    .array()
    .describe('The contacts for the specified resource.'),
  'nextPageToken?': type('string').describe(
    'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
  ),
})
  .describe('Response message for the ListContacts method.')
  .configure({ ref: 'GoogleCloudEssentialcontactsV1ListContactsResponse' })

export type GoogleCloudEssentialcontactsV1ListContactsResponse =
  typeof GoogleCloudEssentialcontactsV1ListContactsResponseSchema.infer

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = type({
  'contacts?': type('string[]').describe(
    'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
  ),
  'notificationCategory?': type(
    "'NOTIFICATION_CATEGORY_UNSPECIFIED' | 'ALL' | 'SUSPENSION' | 'SECURITY' | 'TECHNICAL' | 'BILLING' | 'LEGAL' | 'PRODUCT_UPDATES' | 'TECHNICAL_INCIDENTS'",
  ).describe(
    'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
  ),
})
  .describe('Request message for the SendTestMessage method.')
  .configure({ ref: 'GoogleCloudEssentialcontactsV1SendTestMessageRequest' })

export type GoogleCloudEssentialcontactsV1SendTestMessageRequest =
  typeof GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema.infer

export const GoogleProtobufEmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'GoogleProtobufEmpty' })

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
