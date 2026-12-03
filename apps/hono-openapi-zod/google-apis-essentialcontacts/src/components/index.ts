import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleCloudEssentialcontactsV1ContactSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
      })
      .exactOptional(),
    languageTag: z
      .string()
      .meta({
        description:
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
        readOnly: true,
      })
      .exactOptional(),
    notificationCategorySubscriptions: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Required. The categories of notifications that the contact will receive communications for.',
      })
      .exactOptional(),
    validateTime: z
      .string()
      .meta({
        description:
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
      })
      .exactOptional(),
    validationState: z
      .enum(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID'])
      .meta({
        description:
          'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A contact that will receive notifications from Google Cloud.' })
  .meta({ ref: 'GoogleCloudEssentialcontactsV1Contact' })

export type GoogleCloudEssentialcontactsV1Contact = z.infer<
  typeof GoogleCloudEssentialcontactsV1ContactSchema
>

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = z
  .object({
    contacts: z
      .array(GoogleCloudEssentialcontactsV1ContactSchema)
      .meta({
        description:
          'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ComputeContacts method.' })
  .meta({ ref: 'GoogleCloudEssentialcontactsV1ComputeContactsResponse' })

export type GoogleCloudEssentialcontactsV1ComputeContactsResponse = z.infer<
  typeof GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = z
  .object({
    contacts: z
      .array(GoogleCloudEssentialcontactsV1ContactSchema)
      .meta({ description: 'The contacts for the specified resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListContacts method.' })
  .meta({ ref: 'GoogleCloudEssentialcontactsV1ListContactsResponse' })

export type GoogleCloudEssentialcontactsV1ListContactsResponse = z.infer<
  typeof GoogleCloudEssentialcontactsV1ListContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = z
  .object({
    contacts: z
      .array(z.string())
      .meta({
        description:
          'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
      })
      .exactOptional(),
    notificationCategory: z
      .enum([
        'NOTIFICATION_CATEGORY_UNSPECIFIED',
        'ALL',
        'SUSPENSION',
        'SECURITY',
        'TECHNICAL',
        'BILLING',
        'LEGAL',
        'PRODUCT_UPDATES',
        'TECHNICAL_INCIDENTS',
      ])
      .meta({
        description:
          'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the SendTestMessage method.' })
  .meta({ ref: 'GoogleCloudEssentialcontactsV1SendTestMessageRequest' })

export type GoogleCloudEssentialcontactsV1SendTestMessageRequest = z.infer<
  typeof GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'GoogleProtobufEmpty' })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
