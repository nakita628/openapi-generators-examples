import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudEssentialcontactsV1ContactSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
    }),
  ),
  languageTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
      readOnly: true,
    }),
  ),
  notificationCategorySubscriptions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'NOTIFICATION_CATEGORY_UNSPECIFIED',
        'ALL',
        'SUSPENSION',
        'SECURITY',
        'TECHNICAL',
        'BILLING',
        'LEGAL',
        'PRODUCT_UPDATES',
        'TECHNICAL_INCIDENTS',
      ]),
    ).annotate({
      description:
        'Required. The categories of notifications that the contact will receive communications for.',
    }),
  ),
  validateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
    }),
  ),
  validationState: Schema.optionalKey(
    Schema.Literals(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID']).annotate({
      description:
        'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
    }),
  ),
})
  .annotate({ description: 'A contact that will receive notifications from Google Cloud.' })
  .annotate({ identifier: 'GoogleCloudEssentialcontactsV1Contact' })

export type GoogleCloudEssentialcontactsV1Contact = Schema.Schema.Type<
  typeof GoogleCloudEssentialcontactsV1ContactSchema
>

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(GoogleCloudEssentialcontactsV1ContactSchema).annotate({
      description:
        'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
    }),
  ),
})
  .annotate({ description: 'Response message for the ComputeContacts method.' })
  .annotate({ identifier: 'GoogleCloudEssentialcontactsV1ComputeContactsResponse' })

export type GoogleCloudEssentialcontactsV1ComputeContactsResponse = Schema.Schema.Type<
  typeof GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(GoogleCloudEssentialcontactsV1ContactSchema).annotate({
      description: 'The contacts for the specified resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
    }),
  ),
})
  .annotate({ description: 'Response message for the ListContacts method.' })
  .annotate({ identifier: 'GoogleCloudEssentialcontactsV1ListContactsResponse' })

export type GoogleCloudEssentialcontactsV1ListContactsResponse = Schema.Schema.Type<
  typeof GoogleCloudEssentialcontactsV1ListContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
    }),
  ),
  notificationCategory: Schema.optionalKey(
    Schema.Literals([
      'NOTIFICATION_CATEGORY_UNSPECIFIED',
      'ALL',
      'SUSPENSION',
      'SECURITY',
      'TECHNICAL',
      'BILLING',
      'LEGAL',
      'PRODUCT_UPDATES',
      'TECHNICAL_INCIDENTS',
    ]).annotate({
      description:
        'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
    }),
  ),
})
  .annotate({ description: 'Request message for the SendTestMessage method.' })
  .annotate({ identifier: 'GoogleCloudEssentialcontactsV1SendTestMessageRequest' })

export type GoogleCloudEssentialcontactsV1SendTestMessageRequest = Schema.Schema.Type<
  typeof GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'GoogleProtobufEmpty' })

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
