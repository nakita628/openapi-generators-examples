import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudEssentialcontactsV1ContactSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
        ),
      ),
      languageTag: v.pipe(
        v.string(),
        v.description(
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      notificationCategorySubscriptions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Required. The categories of notifications that the contact will receive communications for.',
        ),
      ),
      validateTime: v.pipe(
        v.string(),
        v.description(
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
        ),
      ),
      validationState: v.pipe(
        v.picklist(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID']),
        v.description(
          'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
        ),
      ),
    }),
  ),
  v.description('A contact that will receive notifications from Google Cloud.'),
)

export type GoogleCloudEssentialcontactsV1Contact = v.InferOutput<
  typeof GoogleCloudEssentialcontactsV1ContactSchema
>

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      contacts: v.pipe(
        v.array(GoogleCloudEssentialcontactsV1ContactSchema),
        v.description(
          'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
        ),
      ),
    }),
  ),
  v.description('Response message for the ComputeContacts method.'),
)

export type GoogleCloudEssentialcontactsV1ComputeContactsResponse = v.InferOutput<
  typeof GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      contacts: v.pipe(
        v.array(GoogleCloudEssentialcontactsV1ContactSchema),
        v.description('The contacts for the specified resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
        ),
      ),
    }),
  ),
  v.description('Response message for the ListContacts method.'),
)

export type GoogleCloudEssentialcontactsV1ListContactsResponse = v.InferOutput<
  typeof GoogleCloudEssentialcontactsV1ListContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = v.pipe(
  v.partial(
    v.object({
      contacts: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
        ),
      ),
      notificationCategory: v.pipe(
        v.picklist([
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
        v.description(
          'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
        ),
      ),
    }),
  ),
  v.description('Request message for the SendTestMessage method.'),
)

export type GoogleCloudEssentialcontactsV1SendTestMessageRequest = v.InferOutput<
  typeof GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudEssentialcontactsV1ContactSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudEssentialcontactsV1ContactSchema,
  response: GoogleCloudEssentialcontactsV1ContactSchema,
})

export const getV1ParentContactsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
})

export const postV1ParentContactsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudEssentialcontactsV1ContactSchema,
  response: GoogleCloudEssentialcontactsV1ContactSchema,
})

export const getV1ParentContactsComputeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      notificationCategories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
        ),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
})

export const postV1ResourceContactsSendTestMessageHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema,
  response: GoogleProtobufEmptySchema,
})
