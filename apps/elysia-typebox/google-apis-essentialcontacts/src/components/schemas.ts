import { t } from 'elysia'

export const GoogleCloudEssentialcontactsV1ContactSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Required. The email address to send notifications to. The email address does not need to be a Google Account.',
      }),
    ),
    languageTag: t.Optional(
      t.String({
        description:
          'Required. The preferred language for notifications, as a ISO 639-1 language code. See [Supported languages](https://cloud.google.com/resource-manager/docs/managing-notification-contacts#supported-languages) for a list of supported languages.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The identifier for the contact. Format: {resource_type}/{resource_id}/contacts/{contact_id}',
        readOnly: true,
      }),
    ),
    notificationCategorySubscriptions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'NOTIFICATION_CATEGORY_UNSPECIFIED',
            'ALL',
            'SUSPENSION',
            'SECURITY',
            'TECHNICAL',
            'BILLING',
            'LEGAL',
            'PRODUCT_UPDATES',
            'TECHNICAL_INCIDENTS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Required. The categories of notifications that the contact will receive communications for.',
        },
      ),
    ),
    validateTime: t.Optional(
      t.String({
        description:
          'The last time the validation_state was updated, either manually or automatically. A contact is considered stale if its validation state was updated more than 1 year ago.',
      }),
    ),
    validationState: t.Optional(
      t.UnionEnum(['VALIDATION_STATE_UNSPECIFIED', 'VALID', 'INVALID'], {
        description:
          'The validity of the contact. A contact is considered valid if it is the correct recipient for notifications for a particular resource.',
        default: undefined,
      }),
    ),
  },
  { description: 'A contact that will receive notifications from Google Cloud.' },
)

export const GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema = t.Object(
  {
    contacts: t.Optional(
      t.Array(GoogleCloudEssentialcontactsV1ContactSchema, {
        description:
          'All contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      }),
    ),
  },
  { description: 'Response message for the ComputeContacts method.' },
)

export const GoogleCloudEssentialcontactsV1ListContactsResponseSchema = t.Object(
  {
    contacts: t.Optional(
      t.Array(GoogleCloudEssentialcontactsV1ContactSchema, {
        description: 'The contacts for the specified resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token` and the rest of the parameters the same as the original request.',
      }),
    ),
  },
  { description: 'Response message for the ListContacts method.' },
)

export const GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema = t.Object(
  {
    contacts: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The list of names of the contacts to send a test message to. Format: organizations/{organization_id}/contacts/{contact_id}, folders/{folder_id}/contacts/{contact_id} or projects/{project_id}/contacts/{contact_id}',
      }),
    ),
    notificationCategory: t.Optional(
      t.UnionEnum(
        [
          'NOTIFICATION_CATEGORY_UNSPECIFIED',
          'ALL',
          'SUSPENSION',
          'SECURITY',
          'TECHNICAL',
          'BILLING',
          'LEGAL',
          'PRODUCT_UPDATES',
          'TECHNICAL_INCIDENTS',
        ],
        {
          description:
            'Required. The notification category to send the test message for. All contacts must be subscribed to this category.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Request message for the SendTestMessage method.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
