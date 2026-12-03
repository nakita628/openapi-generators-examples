import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const GoogleCloudEssentialcontactsV1ContactSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
      }),
    ),
    languageTag: Type.Optional(
      Type.String({
        description:
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
        readOnly: true,
      }),
    ),
    notificationCategorySubscriptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NOTIFICATION_CATEGORY_UNSPECIFIED'),
          Type.Literal('ALL'),
          Type.Literal('SUSPENSION'),
          Type.Literal('SECURITY'),
          Type.Literal('TECHNICAL'),
          Type.Literal('BILLING'),
          Type.Literal('LEGAL'),
          Type.Literal('PRODUCT_UPDATES'),
          Type.Literal('TECHNICAL_INCIDENTS'),
        ]),
        {
          description:
            'Required. The categories of notifications that the contact will receive communications for.',
        },
      ),
    ),
    validateTime: Type.Optional(
      Type.String({
        description:
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
      }),
    ),
    validationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('VALIDATION_STATE_UNSPECIFIED'),
          Type.Literal('VALID'),
          Type.Literal('INVALID'),
        ],
        {
          description:
            'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudEssentialcontactsV1Contact',
    description: 'A contact that will receive notifications from Google Cloud.',
  },
)

export type GoogleCloudEssentialcontactsV1Contact = Static<
  typeof GoogleCloudEssentialcontactsV1ContactSchema
>

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Array(GoogleCloudEssentialcontactsV1ContactSchema, {
        description:
          'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudEssentialcontactsV1ComputeContactsResponse',
    description: 'Response message for the ComputeContacts method.',
  },
)

export type GoogleCloudEssentialcontactsV1ComputeContactsResponse = Static<
  typeof GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Array(GoogleCloudEssentialcontactsV1ContactSchema, {
        description: 'The contacts for the specified resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudEssentialcontactsV1ListContactsResponse',
    description: 'Response message for the ListContacts method.',
  },
)

export type GoogleCloudEssentialcontactsV1ListContactsResponse = Static<
  typeof GoogleCloudEssentialcontactsV1ListContactsResponseSchema
>

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
      }),
    ),
    notificationCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOTIFICATION_CATEGORY_UNSPECIFIED'),
          Type.Literal('ALL'),
          Type.Literal('SUSPENSION'),
          Type.Literal('SECURITY'),
          Type.Literal('TECHNICAL'),
          Type.Literal('BILLING'),
          Type.Literal('LEGAL'),
          Type.Literal('PRODUCT_UPDATES'),
          Type.Literal('TECHNICAL_INCIDENTS'),
        ],
        {
          description:
            'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudEssentialcontactsV1SendTestMessageRequest',
    description: 'Request message for the SendTestMessage method.',
  },
)

export type GoogleCloudEssentialcontactsV1SendTestMessageRequest = Static<
  typeof GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
