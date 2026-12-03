import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const InAppFeedChannelSettingsSchema = Schema.Struct({
  link_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to track link clicks on in-app feed notifications.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
  jsonSchemaExamples: [{ link_tracking: true }],
})

export type InAppFeedChannelSettings = Schema.Schema.Type<typeof InAppFeedChannelSettingsSchema>

export const TranslationSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
  }),
  format: Schema.Literals(['json', 'po']).annotate({
    description:
      'Indicates whether content is a JSON encoded object string or a string in the PO format.',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the translation was created.' }),
  locale_code: Schema.String.annotate({
    description: 'The locale code for the translation object.',
  }),
  namespace: Schema.String.annotate({
    description: 'An optional namespace for the translation to help categorize your translations.',
  }),
  tenant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional tenant identifier to scope the translation to a specific tenant.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the translation was last updated.' }),
}).annotate({
  description: 'A translation object.',
  jsonSchemaExamples: [
    {
      content: '{"hello":"Hello, world!"}',
      format: 'json',
      inserted_at: '2021-01-01T00:00:00Z',
      locale_code: 'en',
      namespace: 'my_app',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const FeedbackSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the feedback was received.' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the feedback.',
  }),
}).annotate({
  description: 'Feedback received by Knock.',
  jsonSchemaExamples: [
    { created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' },
  ],
})

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const SourceProvidersResponseSchema = Schema.Struct({
  entries: Schema.Array(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Provider key.' }),
      provider: Schema.Struct({
        description: Schema.String.annotate({ description: 'Provider display description.' }),
        name: Schema.String.annotate({ description: 'Provider display name.' }),
      }).annotate({ description: 'Provider display metadata.' }),
      version: Schema.String.annotate({ description: 'Provider version.' }),
    }).annotate({ description: 'A source provider summary.' }),
  ).annotate({ description: 'Source providers.' }),
}).annotate({
  description: 'Source providers available for creating sources.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          key: 'segment',
          provider: { description: 'Receive customer events from Segment.', name: 'Segment' },
          version: '1.0.0',
        },
      ],
    },
  ],
})

export type SourceProvidersResponse = Schema.Schema.Type<typeof SourceProvidersResponseSchema>

export const SmsChannelSettingsSchema = Schema.Struct({
  link_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to track link clicks on SMS notifications.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'SMS channel settings. Only used as configuration as part of a workflow channel step.',
  jsonSchemaExamples: [{ link_tracking: true }],
})

export type SmsChannelSettings = Schema.Schema.Type<typeof SmsChannelSettingsSchema>

export const AssetSchema = Schema.Struct({
  asset_type: Schema.String.annotate({ description: 'The type of asset.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when this asset was created.' }),
  filename: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The human-readable filename for this asset.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID for this asset.',
  }),
  mime_type: Schema.String.annotate({ description: 'The MIME type for this asset.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when this asset was last updated.' }),
  url: Schema.String.annotate({ description: 'The public URL for this asset.' }),
}).annotate({
  description: 'An uploaded asset file for an account.',
  jsonSchemaExamples: [
    {
      asset_type: 'library_asset',
      created_at: '2021-01-01T00:00:00Z',
      filename: 'logo.png',
      id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
      mime_type: 'image/png',
      updated_at: '2021-01-01T00:00:00Z',
      url: 'https://assets.example.com/acc_123/proj_123/asset.png',
    },
  ],
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const PageInfoSchema = Schema.Struct({
  after: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
    }),
  ),
  before: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
    }),
  ),
  page_size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of entries to fetch per-page.',
  }),
}).annotate({
  description: 'The information about a paginated result.',
  jsonSchemaExamples: [{ after: null, before: null, page_size: 25 }],
})

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const PaginatedAssetResponseSchema = Schema.Struct({
  entries: Schema.Array(AssetSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Asset. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          asset_type: 'library_asset',
          created_at: '2021-01-01T00:00:00Z',
          filename: 'logo.png',
          id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
          mime_type: 'image/png',
          updated_at: '2021-01-01T00:00:00Z',
          url: 'https://assets.example.com/acc_123/proj_123/asset.png',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedAssetResponse = Schema.Schema.Type<typeof PaginatedAssetResponseSchema>

export const ConditionSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
      jsonSchemaExamples: ['some_property'],
    }),
  ),
  operator: Schema.Literals([
    'equal_to',
    'not_equal_to',
    'greater_than',
    'less_than',
    'greater_than_or_equal_to',
    'less_than_or_equal_to',
    'contains',
    'not_contains',
    'contains_all',
    'not_contains_all',
    'is_timestamp_before',
    'is_timestamp_on_or_after',
    'is_timestamp_between',
    'is_between',
    'empty',
    'not_empty',
    'exists',
    'not_exists',
    'is_timestamp',
    'is_timestamp_before_now',
    'is_timestamp_on_or_after_now',
    'is_audience_member',
    'is_not_audience_member',
  ]).annotate({
    description: 'The operator to use in the evaluation of the condition.',
    jsonSchemaExamples: ['equal_to'],
  }),
  variable: Schema.String.annotate({
    description:
      'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
    jsonSchemaExamples: ['recipient.property'],
  }),
}).annotate({
  description: 'A condition to be evaluated.',
  jsonSchemaExamples: [
    { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
  ],
})

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const ConditionGroupAllMatchSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
  ),
}).annotate({
  description: 'A group of conditions that must all be met.',
  jsonSchemaExamples: [
    { all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }] },
  ],
})

export type ConditionGroupAllMatch = Schema.Schema.Type<typeof ConditionGroupAllMatchSchema>

export const ConditionGroupAnyMatchSchema = Schema.Struct({
  any: Schema.optionalKey(
    Schema.Array(Schema.Union([ConditionSchema, ConditionGroupAllMatchSchema])).annotate({
      description: 'An array of conditions or nested condition groups to evaluate.',
    }),
  ),
}).annotate({
  description: 'A group of conditions that any must be met. Can contain nested alls.',
  jsonSchemaExamples: [
    {
      any: [
        {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
      ],
    },
  ],
})

export type ConditionGroupAnyMatch = Schema.Schema.Type<typeof ConditionGroupAnyMatchSchema>

export const ConditionGroupSchema = Schema.Union([
  ConditionGroupAllMatchSchema,
  ConditionGroupAnyMatchSchema,
]).annotate({
  description: 'A group of conditions to be evaluated.',
  jsonSchemaExamples: [
    { all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }] },
  ],
})

export type ConditionGroup = Schema.Schema.Type<typeof ConditionGroupSchema>

export const ReusableRequestSettingsSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the request. Only used for POST or PUT requests.',
      jsonSchemaExamples: ['{"key": "value"}'],
    }),
  ),
  data_input_schema: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'A JSON schema for inputs the request accepts.',
    }),
  ),
  data_input_values_str: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A JSON string of input values for the request.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'A template string that should resolve to a JSON object representing the headers.',
        jsonSchemaExamples: ['{{ data.request_headers }}'],
      }),
      Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({
            description: 'The key of the header.',
            jsonSchemaExamples: ['X-API-Key'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the header.',
            jsonSchemaExamples: ['1234567890'],
          }),
        }),
      ).annotate({
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      }),
    ]).annotate({
      description:
        'The headers of the request. Can be a template string or a list of key-value pairs.',
      jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
    }),
  ),
  method: Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
    description: 'The HTTP method of the request.',
    jsonSchemaExamples: ['post'],
  }),
  query_params: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'A template string that should resolve to a JSON object representing the query params.',
        jsonSchemaExamples: ['{{ data.request_query_params }}'],
      }),
      Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({
            description: 'The key of the query param.',
            jsonSchemaExamples: ['key'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the query param.',
            jsonSchemaExamples: ['value'],
          }),
        }),
      ).annotate({
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
      }),
    ]).annotate({
      description:
        'The query params of the request. Can be a template string or a list of key-value pairs.',
      jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
    }),
  ),
  response_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A JSON path into the response that is merged into the workflow data.',
    }),
  ),
  signing_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The signing key used to sign the request.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the request.',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
}).annotate({
  description: 'The HTTP request a reusable request runs.',
  jsonSchemaExamples: [
    {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      response_path: null,
      signing_key: null,
      url: 'https://example.com',
    },
  ],
})

export type ReusableRequestSettings = Schema.Schema.Type<typeof ReusableRequestSettingsSchema>

export const ReusableRequestSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)])).annotate({
      description: 'Conditions that must be met before the request runs.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the reusable request was created.' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An internal note about the reusable request.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the reusable request exists.',
  }),
  key: Schema.String.annotate({
    description:
      'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
  }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A name for the reusable request.' }),
  ),
  settings: ReusableRequestSettingsSchema,
  sha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The SHA hash of the reusable request.' }),
  ),
  type: Schema.Literal('http_fetch').annotate({
    description: 'The reusable request type. Only http_fetch is supported.',
    jsonSchemaExamples: ['http_fetch'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the reusable request was last updated.' }),
}).annotate({
  description: 'A reusable HTTP request that workflows can link to.',
  jsonSchemaExamples: [
    {
      created_at: '2021-01-01T00:00:00Z',
      description: 'Loads a user from the API.',
      environment: 'development',
      key: 'fetch-user',
      name: 'Fetch user',
      settings: {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        response_path: null,
        signing_key: null,
        url: 'https://example.com',
      },
      sha: 'abc123',
      type: 'http_fetch',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type ReusableRequest = Schema.Schema.Type<typeof ReusableRequestSchema>

export const WrappedReusableRequestResponseSchema = Schema.Struct({
  reusable_request: ReusableRequestSchema,
}).annotate({
  description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
  jsonSchemaExamples: [
    {
      reusable_request: {
        created_at: '2021-01-01T00:00:00Z',
        description: 'Loads a user from the API.',
        environment: 'development',
        key: 'fetch-user',
        name: 'Fetch user',
        settings: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          response_path: null,
          signing_key: null,
          url: 'https://example.com',
        },
        sha: 'abc123',
        type: 'http_fetch',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedReusableRequestResponse = Schema.Schema.Type<
  typeof WrappedReusableRequestResponseSchema
>

export const PushTemplateSchema = Schema.Struct({
  settings: Schema.Struct({
    delivery_type: Schema.Literals(['silent', 'content']).annotate({
      description:
        'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
      jsonSchemaExamples: ['content'],
    }),
    payload_overrides: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A JSON object that overrides the payload sent to the push provider.',
        jsonSchemaExamples: ['{"name": "John"}'],
      }),
    ),
  }).annotate({
    description:
      'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
  }),
  text_body: Schema.String.annotate({
    description: 'The body of the push notification.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
  title: Schema.String.annotate({
    description: 'The title of the push notification.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
}).annotate({
  description: 'A push notification template.',
  jsonSchemaExamples: [
    {
      settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
      text_body: 'Hello, world!',
      title: 'Hello, world!',
    },
  ],
})

export type PushTemplate = Schema.Schema.Type<typeof PushTemplateSchema>

export const TranslationCommitResourceMetadataSchema = Schema.Struct({
  locale_code: Schema.String.annotate({
    description: 'The locale code of the translation.',
    jsonSchemaExamples: ['en'],
  }),
  namespace: Schema.NullOr(Schema.String).annotate({
    description: 'The namespace of the translation, or null if it has none.',
    jsonSchemaExamples: ['courses'],
  }),
  tenant: Schema.NullOr(Schema.String).annotate({
    description: "The tenant the translation is scoped to, or null if it isn't tenant-scoped.",
    jsonSchemaExamples: ['acme'],
  }),
}).annotate({
  description: 'Details about the translation a commit changed.',
  jsonSchemaExamples: [{ locale_code: 'en', namespace: 'courses', tenant: null }],
})

export type TranslationCommitResourceMetadata = Schema.Schema.Type<
  typeof TranslationCommitResourceMetadataSchema
>

export const CommitResourceSchema = Schema.Struct({
  identifier: Schema.String.annotate({ description: 'The unique identifier for the resource.' }),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TranslationCommitResourceMetadataSchema])).annotate({
      description:
        'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
    }),
  ),
  type: Schema.Literals([
    'audience',
    'email_layout',
    'guide',
    'message_type',
    'partial',
    'reusable_request',
    'translation',
    'workflow',
  ]).annotate({
    description: 'The type of the resource object.',
    jsonSchemaExamples: ['workflow'],
  }),
}).annotate({
  description: 'The resource object associated with the commit.',
  jsonSchemaExamples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
})

export type CommitResource = Schema.Schema.Type<typeof CommitResourceSchema>

export const MessageTypeBooleanFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'The default value of the boolean field.',
          jsonSchemaExamples: [true],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the boolean field.' }),
  ),
  type: Schema.Literal('boolean').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['boolean'],
  }),
}).annotate({
  description: 'A boolean field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'boolean_field',
      label: 'Boolean Field',
      settings: {
        default: false,
        description: 'A description of the boolean field',
        required: true,
      },
      type: 'boolean',
    },
  ],
})

export type MessageTypeBooleanField = Schema.Schema.Type<typeof MessageTypeBooleanFieldSchema>

export const MessageTypeTextFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The default value of the text field.',
          jsonSchemaExamples: ['A placeholder'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      max_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
      ),
      min_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the text field.' }),
  ),
  type: Schema.Literal('text').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['text'],
  }),
}).annotate({
  description: 'A text field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'text_field',
      label: 'Text Field',
      settings: {
        description: 'A description of the text field',
        max_length: 100,
        min_length: 10,
        placeholder: 'A placeholder for the text field',
        required: true,
      },
      type: 'text',
    },
  ],
})

export type MessageTypeTextField = Schema.Schema.Type<typeof MessageTypeTextFieldSchema>

export const MessageTypeButtonFieldSchema = Schema.Struct({
  action: MessageTypeTextFieldSchema,
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the button field.' }),
  ),
  text: MessageTypeTextFieldSchema,
  type: Schema.Literal('button').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['button'],
  }),
}).annotate({
  description: 'A button field used in a message type.',
  jsonSchemaExamples: [
    {
      action: {
        key: 'action',
        label: 'Button Action',
        settings: {
          description: 'A description of the text field in the button action',
          required: true,
        },
        type: 'text',
      },
      key: 'button_field',
      label: 'Button Field',
      settings: { description: 'A description of the button field', required: true },
      text: {
        key: 'text',
        label: 'Button Text',
        settings: { description: 'A description of the text field in the button', required: true },
        type: 'text',
      },
      type: 'button',
    },
  ],
})

export type MessageTypeButtonField = Schema.Schema.Type<typeof MessageTypeButtonFieldSchema>

export const MessageTypeColorFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The default hex color value.',
          jsonSchemaExamples: ['#FF0000'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the color field.' }),
  ),
  type: Schema.Literal('color').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['color'],
  }),
}).annotate({
  description:
    'A hex color field (#RGB or #RRGGBB) used in a message type or partial input schema.',
  jsonSchemaExamples: [
    {
      key: 'accent_color',
      label: 'Accent color',
      settings: {
        default: '#FF0000',
        description: 'A hex color for the accent',
        placeholder: '#000000',
        required: true,
      },
      type: 'color',
    },
  ],
})

export type MessageTypeColorField = Schema.Schema.Type<typeof MessageTypeColorFieldSchema>

export const MessageTypeUrlFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The default value of the URL field.',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the url field.' }),
  ),
  type: Schema.Literal('url').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['url'],
  }),
}).annotate({
  description: 'A URL field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'url_field',
      label: 'URL Field',
      settings: {
        description: 'A description of the URL field',
        placeholder: 'A placeholder for the URL field',
        required: true,
      },
      type: 'url',
    },
  ],
})

export type MessageTypeUrlField = Schema.Schema.Type<typeof MessageTypeUrlFieldSchema>

export const MessageTypeImageFieldSchema = Schema.Struct({
  action: MessageTypeTextFieldSchema,
  alt: MessageTypeTextFieldSchema,
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the image field.' }),
  ),
  type: Schema.Literal('image').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['image'],
  }),
  url: MessageTypeUrlFieldSchema,
}).annotate({
  description: 'An image field used in a message type.',
  jsonSchemaExamples: [
    {
      action: {
        key: 'action',
        label: 'Image Action',
        settings: {
          description: 'A link to open when the paywall image is clicked',
          placeholder: 'A placeholder for the image action',
          required: true,
        },
        type: 'text',
      },
      alt: {
        key: 'alt',
        label: 'Alt Text',
        settings: {
          description: 'A description of the paywall image',
          placeholder: 'A placeholder for the alt text',
          required: true,
        },
        type: 'text',
      },
      key: 'image_field',
      label: 'Paywall Image',
      settings: { description: 'An image to display in the paywall', required: true },
      type: 'image',
      url: {
        key: 'url',
        label: 'Image URL',
        settings: {
          description: 'The URL of the paywall image',
          placeholder: 'A placeholder for the image URL',
          required: true,
        },
        type: 'url',
      },
    },
  ],
})

export type MessageTypeImageField = Schema.Schema.Type<typeof MessageTypeImageFieldSchema>

export const MessageTypeJsonFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The default value of the JSON field.',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
      schema: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
          jsonSchemaExamples: [{ properties: { key: { type: 'string' } } }],
        }),
      ),
    }).annotate({ description: 'Settings for the json field.' }),
  ),
  type: Schema.Literal('json').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['json'],
  }),
}).annotate({
  description: 'A JSON field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'json_field',
      label: 'JSON Field',
      settings: {
        default: { key: 'value' },
        description: 'A description of the JSON field',
        placeholder: 'A placeholder for the JSON field',
        required: true,
        schema: { properties: { key: { type: 'string' } }, required: ['key'] },
      },
      type: 'json',
    },
  ],
})

export type MessageTypeJsonField = Schema.Schema.Type<typeof MessageTypeJsonFieldSchema>

export const MessageTypeListFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
          description: 'The default value of the list field.',
          jsonSchemaExamples: [[{ answer: 'A notification platform', question: 'What is Knock?' }]],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      item_schema: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
          jsonSchemaExamples: [
            {
              properties: { answer: { type: 'string' }, question: { type: 'string' } },
              type: 'object',
            },
          ],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the list field.' }),
  ),
  type: Schema.Literal('list').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['list'],
  }),
}).annotate({
  description: 'A list field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'faqs',
      label: 'FAQs',
      settings: {
        default: [],
        description: 'Frequently asked questions',
        item_schema: {
          properties: { answer: { type: 'string' }, question: { type: 'string' } },
          required: ['question', 'answer'],
          type: 'object',
        },
        placeholder: null,
        required: true,
      },
      type: 'list',
    },
  ],
})

export type MessageTypeListField = Schema.Schema.Type<typeof MessageTypeListFieldSchema>

export const MessageTypeMarkdownFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The default value of the markdown field.',
          jsonSchemaExamples: ['# Heading\n\nThis is **bold** and this is *italic*.'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the markdown field.' }),
  ),
  type: Schema.Literal('markdown').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['markdown'],
  }),
}).annotate({
  description: 'A markdown field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'markdown_field',
      label: 'Markdown Field',
      settings: {
        default: '# Heading\n\nThis is **bold** and this is *italic*.',
        description: 'A description of the markdown field',
        placeholder: 'A placeholder for the markdown field',
        required: true,
      },
      type: 'markdown',
    },
  ],
})

export type MessageTypeMarkdownField = Schema.Schema.Type<typeof MessageTypeMarkdownFieldSchema>

export const MessageTypeMultiSelectFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.Struct({
    default: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The default values for the multi-select field.',
        jsonSchemaExamples: [['option1', 'option3']],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
      }),
    ),
    options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display label for the option.',
              jsonSchemaExamples: ['Option 1'],
            }),
          ),
          value: Schema.String.annotate({
            description: 'The value for the option.',
            jsonSchemaExamples: ['option1'],
          }),
        }),
      ).annotate({ description: 'The available options for the multi-select field.' }),
    ),
    placeholder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['A placeholder for the field.'],
      }),
    ),
    required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field is required.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({ description: 'Settings for the multi_select field.' }),
  type: Schema.Literal('multi_select').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['multi_select'],
  }),
}).annotate({
  description: 'A multi-select field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'multi_select_field',
      label: 'Multi-Select Field',
      settings: {
        default: ['option1', 'option3'],
        description: 'A description of the multi-select field',
        options: [
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
          { label: 'Option 3', value: 'option3' },
        ],
        required: true,
      },
      type: 'multi_select',
    },
  ],
})

export type MessageTypeMultiSelectField = Schema.Schema.Type<
  typeof MessageTypeMultiSelectFieldSchema
>

export const MessageTypeNumberFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: 'The default numeric value.',
          jsonSchemaExamples: [42],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      max: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: 'Optional inclusive maximum allowed value.',
        }),
      ),
      min: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: 'Optional inclusive minimum allowed value.',
        }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
      unit_label: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional short label shown after the input (e.g. px, kg).',
        }),
      ),
    }).annotate({ description: 'Settings for the number field.' }),
  ),
  type: Schema.Literal('number').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['number'],
  }),
}).annotate({
  description:
    'A numeric field used in a message type or partial input schema, with optional min/max bounds and a unit label for display.',
  jsonSchemaExamples: [
    {
      key: 'ship_number',
      label: 'Ship number',
      settings: {
        default: 42,
        description: 'Displayed next to the hull ID',
        max: 999999,
        min: 0,
        placeholder: '0',
        required: true,
        unit_label: 'TEU',
      },
      type: 'number',
    },
  ],
})

export type MessageTypeNumberField = Schema.Schema.Type<typeof MessageTypeNumberFieldSchema>

export const MessageTypeSelectFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.Struct({
    default: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The default value for the select field.',
        jsonSchemaExamples: ['option1'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
      }),
    ),
    options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display label for the option.',
              jsonSchemaExamples: ['Option 1'],
            }),
          ),
          value: Schema.String.annotate({
            description: 'The value for the option.',
            jsonSchemaExamples: ['option1'],
          }),
        }),
      ).annotate({ description: 'The available options for the select field.' }),
    ),
    placeholder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['A placeholder for the field.'],
      }),
    ),
    required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field is required.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({ description: 'Settings for the select field.' }),
  type: Schema.Literal('select').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['select'],
  }),
}).annotate({
  description: 'A select field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'select_field',
      label: 'Select Field',
      settings: {
        default: 'option1',
        description: 'A description of the select field',
        options: [
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
          { label: 'Option 3', value: 'option3' },
        ],
        required: true,
      },
      type: 'select',
    },
  ],
})

export type MessageTypeSelectField = Schema.Schema.Type<typeof MessageTypeSelectFieldSchema>

export const MessageTypeTextareaFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The unique key of the field.',
    jsonSchemaExamples: ['key'],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The label of the field.',
    jsonSchemaExamples: ['Label'],
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      default: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The default value of the textarea field.',
          jsonSchemaExamples: ['A placeholder'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A description of the field, used in the UI as a hint text.'],
        }),
      ),
      max_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
      ),
      min_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
      ),
      placeholder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['A placeholder for the field.'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the field is required.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: 'Settings for the textarea field.' }),
  ),
  type: Schema.Literal('textarea').annotate({
    description: 'The type of the field.',
    jsonSchemaExamples: ['textarea'],
  }),
}).annotate({
  description: 'A textarea field used in a message type.',
  jsonSchemaExamples: [
    {
      key: 'textarea_field',
      label: 'Textarea Field',
      settings: {
        description: 'A description of the textarea field',
        max_length: 1000,
        min_length: 10,
        placeholder: 'A placeholder for the textarea field',
        required: true,
      },
      type: 'textarea',
    },
  ],
})

export type MessageTypeTextareaField = Schema.Schema.Type<typeof MessageTypeTextareaFieldSchema>

export const PartialRequestSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The partial content.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  icon_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the icon to be used in the visual editor.',
    }),
  ),
  input_schema: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        MessageTypeBooleanFieldSchema,
        MessageTypeButtonFieldSchema,
        MessageTypeColorFieldSchema,
        MessageTypeImageFieldSchema,
        MessageTypeJsonFieldSchema,
        MessageTypeListFieldSchema,
        MessageTypeMarkdownFieldSchema,
        MessageTypeMultiSelectFieldSchema,
        MessageTypeNumberFieldSchema,
        MessageTypeSelectFieldSchema,
        MessageTypeTextFieldSchema,
        MessageTypeTextareaFieldSchema,
        MessageTypeUrlFieldSchema,
      ]),
    ).annotate({ description: 'The field types available for the partial.' }),
  ),
  name: Schema.String.annotate({
    description: 'A name for the partial. Must be at maximum 255 characters in length.',
  }),
  type: Schema.Literals(['html', 'text', 'json', 'markdown']).annotate({
    description: "The partial type. One of 'html', 'json', 'markdown', 'text'.",
  }),
  visual_block_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
    }),
  ),
}).annotate({
  description: 'A partial object with attributes to update or create a partial.',
  jsonSchemaExamples: [
    {
      content: '<p>Hello, world!</p>',
      description: 'This is a test partial',
      input_schema: [
        {
          key: 'text_field',
          label: 'My text field',
          settings: {
            description: 'A description of the text field',
            max_length: 100,
            min_length: 10,
            required: true,
          },
          type: 'text',
        },
      ],
      name: 'My Partial',
      type: 'html',
      visual_block_enabled: true,
    },
  ],
})

export type PartialRequest = Schema.Schema.Type<typeof PartialRequestSchema>

export const RecipientReferenceSchema = Schema.Union([
  Schema.String.annotate({ description: 'A user ID.', jsonSchemaExamples: ['user_1'] }),
  Schema.Struct({
    collection: Schema.String.annotate({ description: 'The collection of the object.' }),
    id: Schema.String.annotate({ description: 'The ID of the object.' }),
  }).annotate({
    description: 'An object reference.',
    jsonSchemaExamples: [{ collection: 'projects', id: 'project_1' }],
  }),
]).annotate({
  description:
    'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
  jsonSchemaExamples: [{ collection: 'projects', id: 'project_1' }],
})

export type RecipientReference = Schema.Schema.Type<typeof RecipientReferenceSchema>

export const BrandingOverridesSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      dark_icon_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A URL for a dark mode icon override.',
        }),
      ),
      dark_logo_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A URL for a dark mode logo override.',
        }),
      ),
      dark_primary_color: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({ description: 'The dark mode primary brand color in hex format.' }),
      ),
      dark_primary_color_contrast: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({
          description: 'The dark mode contrast color for the primary brand color in hex format.',
        }),
      ),
      icon_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A URL for a light mode icon override.',
        }),
      ),
      logo_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A URL for a light mode logo override.',
        }),
      ),
      primary_color: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({ description: 'The light mode primary brand color in hex format.' }),
      ),
      primary_color_contrast: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({
          description: 'The light mode contrast color for the primary brand color in hex format.',
        }),
      ),
      primary_text_color: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({ description: 'The light mode primary text color in hex format.' }),
      ),
      secondary_text_color: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)),
        ).annotate({ description: 'The light mode secondary text color in hex format.' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dark_icon_url',
          'dark_logo_url',
          'dark_primary_color',
          'dark_primary_color_contrast',
          'icon_url',
          'logo_url',
          'primary_color',
          'primary_color_contrast',
          'primary_text_color',
          'secondary_text_color',
        ].includes(key),
      ),
    ),
  ),
).annotate({
  description:
    'Overrides to apply against account branding variables in an email layout, including dark mode-specific values.',
  jsonSchemaExamples: [
    {
      dark_icon_url: 'https://cdn.example.com/icon-dark.png',
      dark_logo_url: 'https://cdn.example.com/logo-dark.png',
      dark_primary_color: '#1A1A2E',
      dark_primary_color_contrast: '#FFFFFF',
      icon_url: 'https://cdn.example.com/icon-light.png',
      logo_url: 'https://cdn.example.com/logo-light.png',
      primary_color: '#4F46E5',
      primary_color_contrast: '#FFFFFF',
      primary_text_color: '#111827',
      secondary_text_color: '#6B7280',
    },
  ],
})

export type BrandingOverrides = Schema.Schema.Type<typeof BrandingOverridesSchema>

export const EmailLayoutRequestSchema = Schema.Struct({
  branding_overrides: Schema.optionalKey(BrandingOverridesSchema),
  footer_links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        text: Schema.String.annotate({ description: 'The text to display as the link.' }),
        url: Schema.String.annotate({ description: 'The URL to link to.' }),
      }),
    ).annotate({
      description: 'A list of one or more items to show in the footer of the email layout.',
    }),
  ),
  html_layout: Schema.String.annotate({
    description: 'The complete HTML or MJML content of the email layout.',
  }),
  is_mjml: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The friendly name of this email layout.' }),
  text_layout: Schema.String.annotate({
    description: 'The complete plain text content of the email layout.',
  }),
}).annotate({
  description: 'A request to update or create an email layout.',
  jsonSchemaExamples: [
    {
      branding_overrides: {
        dark_logo_url: 'https://cdn.example.com/logo-dark.png',
        dark_primary_color: '#1A1A2E',
        dark_primary_color_contrast: '#FFFFFF',
        primary_color: '#4F46E5',
        primary_color_contrast: '#FFFFFF',
      },
      footer_links: [{ text: 'Example', url: 'http://example.com' }],
      html_layout: '<html><body>Hello, world!</body></html>',
      name: 'Transactional',
      text_layout: 'Hello, world!',
    },
  ],
})

export type EmailLayoutRequest = Schema.Schema.Type<typeof EmailLayoutRequestSchema>

export const PreviewEmailLayoutRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'The actor to reference in the preview.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The data to pass to the layout for rendering.' }),
  ),
  email_layout: EmailLayoutRequestSchema,
  recipient: RecipientReferenceSchema,
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tenant to associate with the preview. Must not contain whitespace.',
    }),
  ),
  workflow: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        categories: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'Workflow categories.',
          }),
        ),
        key: Schema.String.annotate({ description: 'The workflow key.' }),
      }),
    ).annotate({
      description:
        'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
    }),
  ),
}).annotate({
  description:
    'A request to preview an email layout, without requiring a layout to be persisted within Knock.',
  jsonSchemaExamples: [
    {
      data: { order_id: 123 },
      email_layout: {
        html_layout: '<html><body>Hello {{ recipient.name }}! {{ content }}</body></html>',
        name: 'Transactional',
        text_layout: 'Hello {{ recipient.name }}! {{ content }}',
      },
      recipient: 'user_123',
    },
  ],
})

export type PreviewEmailLayoutRequest = Schema.Schema.Type<typeof PreviewEmailLayoutRequestSchema>

export const AssetUploadRequestSchema = Schema.Struct({
  content_length: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5000000),
  ).annotate({
    description:
      'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
  }),
  filename: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
    }),
  ),
  mime_type: Schema.String.annotate({
    description: 'The MIME type of the file. One of image/jpeg, image/png, or image/gif.',
    jsonSchemaExamples: ['image/png'],
  }),
}).annotate({
  description: 'A request for a time-limited URL the client uses to upload an asset file.',
  jsonSchemaExamples: [{ content_length: 20480, filename: 'logo.png', mime_type: 'image/png' }],
})

export type AssetUploadRequest = Schema.Schema.Type<typeof AssetUploadRequestSchema>

export const ChannelProviderSettingSchema = Schema.Struct({
  default: Schema.NullOr(Schema.Unknown).annotate({
    description:
      "The value the setting takes when a channel doesn't set it, or null when it has no default.",
  }),
  enum: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description: 'The values the setting accepts, or null when it accepts any value.',
  }),
  name: Schema.String.annotate({
    description: "The setting's key in a channel's provider settings.",
  }),
  required: Schema.Boolean.annotate({
    description: 'Whether the provider always requires the setting.',
  }),
  secret: Schema.Boolean.annotate({
    description:
      'Whether the setting is a secret. Secret values are write-only and never returned.',
  }),
  type: Schema.Literals(['string', 'boolean', 'integer', 'number', 'object', 'array']).annotate({
    description: "The JSON type of the setting's value.",
  }),
}).annotate({
  description: "A setting a channel provider takes in a channel's environment settings.",
  jsonSchemaExamples: [
    {
      default: null,
      enum: ['us', 'eu'],
      name: 'region',
      required: true,
      secret: false,
      type: 'string',
    },
  ],
})

export type ChannelProviderSetting = Schema.Schema.Type<typeof ChannelProviderSettingSchema>

export const ChannelProviderSchema = Schema.Struct({
  channel_type: Schema.Literals([
    'email',
    'in_app',
    'in_app_feed',
    'in_app_guide',
    'sms',
    'push',
    'chat',
    'http',
  ]).annotate({ description: 'The type of channel the provider sends messages through.' }),
  id: Schema.String.annotate({ description: "The provider's id, used as a channel's `provider`." }),
  name: Schema.String.annotate({ description: "The provider's display name." }),
  settings: Schema.Array(ChannelProviderSettingSchema).annotate({
    description: "The settings the provider takes in a channel's environment settings.",
  }),
}).annotate({
  description: 'A channel provider, with the settings it takes.',
  jsonSchemaExamples: [
    {
      channel_type: 'email',
      id: 'email_mailgun',
      name: 'Mailgun',
      settings: [
        {
          default: null,
          enum: null,
          name: 'api_key',
          required: true,
          secret: true,
          type: 'string',
        },
        {
          default: null,
          enum: null,
          name: 'domain',
          required: true,
          secret: false,
          type: 'string',
        },
        {
          default: null,
          enum: ['us', 'eu'],
          name: 'region',
          required: true,
          secret: false,
          type: 'string',
        },
        {
          default: false,
          enum: null,
          name: 'open_tracking',
          required: false,
          secret: false,
          type: 'boolean',
        },
        {
          default: false,
          enum: null,
          name: 'link_tracking',
          required: false,
          secret: false,
          type: 'boolean',
        },
      ],
    },
  ],
})

export type ChannelProvider = Schema.Schema.Type<typeof ChannelProviderSchema>

export const ChannelProvidersResponseSchema = Schema.Struct({
  entries: Schema.Array(ChannelProviderSchema).annotate({ description: 'Channel providers.' }),
}).annotate({
  description: 'Channel providers available for creating channels.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          channel_type: 'email',
          id: 'email_sendgrid',
          name: 'SendGrid',
          settings: [
            {
              default: null,
              enum: null,
              name: 'api_key',
              required: true,
              secret: true,
              type: 'string',
            },
          ],
        },
      ],
    },
  ],
})

export type ChannelProvidersResponse = Schema.Schema.Type<typeof ChannelProvidersResponseSchema>

export const AuditLogSchema = Schema.Struct({
  action: Schema.String.annotate({
    description: 'The action that was performed, such as `workflow.updated` or `seat.removed`.',
    jsonSchemaExamples: ['workflow.updated'],
  }),
  actor: Schema.NullOr(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'The email address of the user.' }),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique identifier for the user.',
      }),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The name of the user.' }),
      ),
    }),
  ).annotate({
    description: 'The Knock user who performed the action.',
    jsonSchemaExamples: [
      {
        email: 'ada@example.com',
        id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
        name: 'Ada Lovelace',
      },
    ],
  }),
  agent_session_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The agent session that performed the action, when the source is an agent.',
  }),
  environment: Schema.NullOr(Schema.String).annotate({
    description:
      'The slug of the environment or branch where the action happened. Null for account-level actions.',
    jsonSchemaExamples: ['development'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the audit log entry.',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the action happened.' }),
  ip_address: Schema.NullOr(Schema.String).annotate({
    description: 'The IP address of the request that performed the action.',
  }),
  location: Schema.NullOr(
    Schema.Struct({
      city: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'The city.' })),
      country_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The country code.' }),
      ),
      region_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The region code.' }),
      ),
    }),
  ).annotate({
    description: 'The location derived from the request IP address.',
    jsonSchemaExamples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
  }),
  project_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The project the action belongs to. Null for account-level actions.',
  }),
  request_id: Schema.NullOr(Schema.String).annotate({
    description: 'The id of the request that performed the action.',
  }),
  request_source: Schema.NullOr(Schema.Literals(['dashboard', 'mapi', 'agent'])).annotate({
    description: 'Where the action originated.',
  }),
  resource: Schema.Struct({
    id: Schema.String.annotate({
      description: 'The stored id of the resource. External user and object ids are not UUIDs.',
    }),
    identifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
        jsonSchemaExamples: ['welcome'],
      }),
    ),
    type: Schema.Literals([
      'account',
      'account_user',
      'api_key',
      'asset',
      'audience',
      'broadcast',
      'channel',
      'channel_group',
      'email_layout',
      'environment',
      'environment_defaults',
      'event_action_mapping',
      'external_audience',
      'goal',
      'guide',
      'guide_group',
      'invite',
      'member',
      'message_type',
      'object',
      'partial',
      'permission_group',
      'preference_category',
      'preference_center',
      'preference_center_domain',
      'reusable_request',
      'service_token',
      'signing_key',
      'source',
      'subscription',
      'tag',
      'translation',
      'user',
      'variable',
      'view',
      'webhook',
      'workflow',
      'unknown',
    ]).annotate({ description: 'The type of the resource.', jsonSchemaExamples: ['workflow'] }),
  }).annotate({
    description:
      'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
    jsonSchemaExamples: [
      { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
    ],
  }),
}).annotate({
  description:
    'An account audit log entry. Commit rows are returned by the commits endpoint. The entry does not include the stored change diff.',
  jsonSchemaExamples: [
    {
      action: 'workflow.updated',
      actor: {
        email: 'ada@example.com',
        id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
        name: 'Ada Lovelace',
      },
      agent_session_id: null,
      environment: 'development',
      id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
      inserted_at: '2026-10-15T18:04:00Z',
      ip_address: '203.0.113.10',
      location: { city: 'New York', country_code: 'US', region_code: 'NY' },
      project_id: '11111111-2222-3333-4444-555555555555',
      request_id: 'req_01HZX',
      request_source: 'dashboard',
      resource: {
        id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
        identifier: 'welcome',
        type: 'workflow',
      },
    },
  ],
})

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const RequestTemplateHeadersSchema = Schema.Union([
  Schema.String.annotate({
    description: 'A template string that should resolve to a JSON object representing the headers.',
    jsonSchemaExamples: ['{{ data.request_headers }}'],
  }),
  Schema.Array(
    Schema.Struct({
      key: Schema.String.annotate({
        description: 'The key of the header.',
        jsonSchemaExamples: ['X-API-Key'],
      }),
      value: Schema.String.annotate({
        description: 'The value of the header.',
        jsonSchemaExamples: ['1234567890'],
      }),
    }),
  ).annotate({
    description:
      'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
    jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
  }),
]).annotate({
  description: 'The headers of the request. Can be a template string or a list of key-value pairs.',
  jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
})

export type RequestTemplateHeaders = Schema.Schema.Type<typeof RequestTemplateHeadersSchema>

export const SendWindowSchema = Schema.Struct({
  day: Schema.Literals([
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ]).annotate({ description: 'The day of the week.' }),
  from: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The start time of the send window.',
      jsonSchemaExamples: ['09:00'],
    }),
  ),
  type: Schema.Literals(['send', 'do_not_send']).annotate({
    description: 'The type of send window.',
    jsonSchemaExamples: ['send'],
  }),
  until: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The end time of the send window.',
      jsonSchemaExamples: ['17:00'],
    }),
  ),
}).annotate({
  description: 'A send window time for a notification. Describes a single day.',
  jsonSchemaExamples: [{ day: 'monday', from: '09:00', type: 'send', until: '17:00' }],
})

export type SendWindow = Schema.Schema.Type<typeof SendWindowSchema>

export const WebhookTemplateSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the request. Only used for POST or PUT requests.',
      jsonSchemaExamples: ['{"key": "value"}'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.String.annotate({
          description: 'The key of the header.',
          jsonSchemaExamples: ['X-API-Key'],
        }),
        value: Schema.String.annotate({
          description: 'The value of the header.',
          jsonSchemaExamples: ['1234567890'],
        }),
      }),
    ).annotate({
      description:
        'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
    }),
  ),
  method: Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
    description: 'The HTTP method of the webhook.',
    jsonSchemaExamples: ['post'],
  }),
  query_params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.String.annotate({
          description: 'The key of the query param.',
          jsonSchemaExamples: ['key'],
        }),
        value: Schema.String.annotate({
          description: 'The value of the query param.',
          jsonSchemaExamples: ['value'],
        }),
      }),
    ).annotate({
      description:
        'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
    }),
  ),
  url: Schema.String.annotate({
    description: 'The URL of the webhook.',
    jsonSchemaExamples: ['https://example.com'],
  }),
}).annotate({
  description:
    'A webhook template. By default, a webhook step will use the request settings you configured in your webhook channel. You can override this as you see fit on a per-step basis.',
  jsonSchemaExamples: [
    {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      url: 'https://example.com',
    },
  ],
})

export type WebhookTemplate = Schema.Schema.Type<typeof WebhookTemplateSchema>

export const WorkflowWebhookStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('http').annotate({
      description: 'The type of the channel step. Always `http` for webhook steps.',
      jsonSchemaExamples: ['http'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: WebhookTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'A webhook step within a workflow to send an HTTP request to a generic channel. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'pagerduty',
      channel_type: 'http',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'Webhook channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowWebhookStep = Schema.Schema.Type<typeof WorkflowWebhookStepSchema>

export const InAppFeedTemplateSchema = Schema.Struct({
  action_buttons: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        action: Schema.String.annotate({
          description: 'The URI for this action.',
          jsonSchemaExamples: ['https://example.com'],
        }),
        label: Schema.String.annotate({
          description: 'The label of the action button.',
          jsonSchemaExamples: ['Button 1'],
        }),
      }).annotate({ description: 'A single-action button to be rendered in an in-app feed cell.' }),
    ).annotate({ description: 'The action buttons of the in-app feed message.' }),
  ),
  action_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  markdown_body: Schema.String.annotate({
    description: 'The markdown body of the in-app feed.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
}).annotate({
  description: 'An in-app feed template.',
  jsonSchemaExamples: [
    {
      action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
      action_url: 'https://example.com',
      markdown_body: 'Hello, world!',
    },
  ],
})

export type InAppFeedTemplate = Schema.Schema.Type<typeof InAppFeedTemplateSchema>

export const WorkflowInAppFeedStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_overrides: Schema.optionalKey(
    Schema.Union([InAppFeedChannelSettingsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A map of channel overrides for the channel step.',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('in_app_feed').annotate({
      description: 'The type of the channel step. Always `in_app_feed` for in-app feed steps.',
      jsonSchemaExamples: ['in_app_feed'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: InAppFeedTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'An in-app feed step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'knock-in-app',
      channel_overrides: null,
      channel_type: 'in_app_feed',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'In-app feed channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
        action_url: 'https://example.com',
        markdown_body: 'Hello, world!',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowInAppFeedStep = Schema.Schema.Type<typeof WorkflowInAppFeedStepSchema>

export const WorkflowInAppGuideStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_type: Schema.Literal('in_app_guide').annotate({
    description: 'The type of the channel step. Always `in_app_guide` for in-app guide steps.',
    jsonSchemaExamples: ['in_app_guide'],
  }),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  guide_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
      jsonSchemaExamples: ['onboarding'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'An in-app guide step within a workflow. References a guide that will be shown to recipients who execute this step. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'in-app-guide',
      channel_type: 'in_app_guide',
      conditions: null,
      description: 'Show the onboarding guide to recipients who execute this step',
      guide_key: 'onboarding',
      name: 'In-app guide step',
      ref: 'in_app_guide_step',
      send_windows: null,
      type: 'channel',
    },
  ],
})

export type WorkflowInAppGuideStep = Schema.Schema.Type<typeof WorkflowInAppGuideStepSchema>

export const ChatChannelSettingsSchema = Schema.Struct({
  email_based_user_id_resolution: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
      jsonSchemaExamples: [true],
    }),
  ),
  link_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to track link clicks on chat notifications.',
      jsonSchemaExamples: [true],
    }),
  ),
  link_tracking_uses_short_links: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'Chat channel settings. Only used as configuration as part of a workflow channel step.',
  jsonSchemaExamples: [
    {
      email_based_user_id_resolution: true,
      link_tracking: true,
      link_tracking_uses_short_links: true,
    },
  ],
})

export type ChatChannelSettings = Schema.Schema.Type<typeof ChatChannelSettingsSchema>

export const ChatTemplateSchema = Schema.Struct({
  json_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
      jsonSchemaExamples: ['{"type": "text", "text": "Hello, world!"}'],
    }),
  ),
  markdown_body: Schema.String.annotate({
    description: 'The markdown body of the chat template.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The summary of the chat template. Used by some chat apps in their push notifications.',
      jsonSchemaExamples: ['Hello, world!'],
    }),
  ),
}).annotate({
  description: 'A chat template.',
  jsonSchemaExamples: [
    { json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' },
  ],
})

export type ChatTemplate = Schema.Schema.Type<typeof ChatTemplateSchema>

export const WorkflowChatStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_overrides: Schema.optionalKey(
    Schema.Union([ChatChannelSettingsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A map of channel overrides for the channel step.',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('chat').annotate({
      description: 'The type of the channel step. Always `chat` for chat steps.',
      jsonSchemaExamples: ['chat'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: ChatTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'A chat step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'slack',
      channel_overrides: null,
      channel_type: 'chat',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'Chat channel step',
      ref: 'channel_step',
      send_windows: null,
      template: { json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' },
      type: 'channel',
    },
  ],
})

export type WorkflowChatStep = Schema.Schema.Type<typeof WorkflowChatStepSchema>

export const SmsTemplateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        payload_overrides: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A JSON object that overrides the payload sent to the SMS provider.',
            jsonSchemaExamples: ['{"name": "John"}'],
          }),
        ),
        to_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
            jsonSchemaExamples: ['+1234567890'],
          }),
        ),
      }).annotate({
        description:
          'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({ description: 'The settings for the SMS template. Can be omitted.' }),
  ),
  text_body: Schema.String.annotate({
    description: 'The message of the SMS.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
}).annotate({
  description: 'An SMS template.',
  jsonSchemaExamples: [
    {
      settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
      text_body: 'Hello, world!',
    },
  ],
})

export type SmsTemplate = Schema.Schema.Type<typeof SmsTemplateSchema>

export const WorkflowSmsStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_overrides: Schema.optionalKey(
    Schema.Union([SmsChannelSettingsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A map of channel overrides for the channel step.',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('sms').annotate({
      description: 'The type of the channel step. Always `sms` for SMS steps.',
      jsonSchemaExamples: ['sms'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: SmsTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'A SMS step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'twilio',
      channel_overrides: null,
      channel_type: 'sms',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'SMS channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
        text_body: 'Hello, world!',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowSmsStep = Schema.Schema.Type<typeof WorkflowSmsStepSchema>

export const PushChannelSettingsSchema = Schema.Struct({
  token_deregistration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'Push channel settings. Only used as configuration as part of a workflow channel step.',
  jsonSchemaExamples: [{ token_deregistration: true }],
})

export type PushChannelSettings = Schema.Schema.Type<typeof PushChannelSettingsSchema>

export const WorkflowPushStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_overrides: Schema.optionalKey(
    Schema.Union([PushChannelSettingsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A map of channel overrides for the channel step.',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('push').annotate({
      description: 'The type of the channel step. Always `push` for push steps.',
      jsonSchemaExamples: ['push'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: PushTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'A push step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'apns',
      channel_overrides: null,
      channel_type: 'push',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'Push channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
        text_body: 'Hello, world!',
        title: 'Hello, world!',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowPushStep = Schema.Schema.Type<typeof WorkflowPushStepSchema>

export const EmailChannelSettingsSchema = Schema.Struct({
  bcc_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The BCC address on email notifications. Supports liquid.',
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
  cc_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The CC address on email notifications. Supports liquid.',
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
  from_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address from which this channel will send. Supports liquid.',
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
  from_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name from which this channel will send. Supports liquid.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  json_overrides: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
      jsonSchemaExamples: ['{"some_override": true}'],
    }),
  ),
  link_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to track link clicks on email notifications.',
      jsonSchemaExamples: [true],
    }),
  ),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to track opens on email notifications.',
      jsonSchemaExamples: [true],
    }),
  ),
  reply_to_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Reply-to address on email notifications. Supports liquid.',
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
  to_address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
}).annotate({
  description:
    'Email channel settings. Only used as configuration as part of a workflow channel step.',
  jsonSchemaExamples: [
    {
      bcc_address: null,
      cc_address: null,
      from_address: 'hello@example.com',
      from_name: 'John Doe',
      json_overrides: '{"some_override": true}',
      link_tracking: true,
      open_tracking: true,
      reply_to_address: null,
      to_address: 'hello@example.com',
    },
  ],
})

export type EmailChannelSettings = Schema.Schema.Type<typeof EmailChannelSettingsSchema>

export const EmailButtonSetBlockButtonSchema = Schema.Struct({
  action: Schema.String.annotate({ description: 'The action of the button.' }),
  label: Schema.String.annotate({ description: 'The label of the button.' }),
  size_attrs: Schema.optionalKey(
    Schema.Struct({
      is_fullwidth: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the button is full width.' }),
      ),
      size: Schema.optionalKey(
        Schema.Literals(['sm', 'md', 'lg']).annotate({ description: 'The size of the button.' }),
      ),
    }).annotate({ description: 'The size attributes of the button.' }),
  ),
  style_attrs: Schema.optionalKey(
    Schema.Struct({
      background_color: Schema.optionalKey(
        Schema.String.annotate({ description: 'The background color of the button.' }),
      ),
      border_color: Schema.optionalKey(
        Schema.String.annotate({ description: 'The border color of the button.' }),
      ),
      border_radius: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The border radius of the button.',
        }),
      ),
      border_width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The border width of the button.',
        }),
      ),
      text_color: Schema.optionalKey(
        Schema.String.annotate({ description: 'The text color of the button.' }),
      ),
    }).annotate({ description: 'The style attributes of the button.' }),
  ),
  variant: Schema.Literals(['solid', 'outline']).annotate({
    description: 'The variant of the button.',
    jsonSchemaExamples: ['solid'],
  }),
}).annotate({
  description: 'A button in a button set block.',
  jsonSchemaExamples: [
    {
      action: 'https://example.com/button-action',
      label: 'Click me',
      size_attrs: { is_fullwidth: false, size: 'sm' },
      style_attrs: {
        background_color: '#000000',
        border_color: '#000000',
        border_radius: 6,
        border_width: 1,
        text_color: '#FFFFFF',
      },
      variant: 'solid',
    },
  ],
})

export type EmailButtonSetBlockButton = Schema.Schema.Type<typeof EmailButtonSetBlockButtonSchema>

export const EmailButtonSetBlockSchema = Schema.Struct({
  buttons: Schema.Array(EmailButtonSetBlockButtonSchema).annotate({
    description: 'A list of buttons in the button set.',
  }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      column_gap: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The column_gap layout attribute of the block.',
      }),
      horizontal_align: Schema.Literals(['left', 'center', 'right']).annotate({
        description: 'The horizontal alignment of the block.',
      }),
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  type: Schema.Literal('button_set').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['button_set'],
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'A button set block in an email template.',
  jsonSchemaExamples: [
    {
      buttons: [
        {
          action: 'https://example.com/button-action',
          label: 'Click me',
          size_attrs: { is_fullwidth: false, size: 'sm' },
          style_attrs: {
            background_color: '#000000',
            border_color: '#000000',
            border_radius: 6,
            border_width: 1,
            text_color: '#FFFFFF',
          },
          variant: 'solid',
        },
      ],
      layout_attrs: {
        column_gap: 8,
        horizontal_align: 'left',
        padding_bottom: 8,
        padding_left: 4,
        padding_right: 4,
        padding_top: 8,
      },
      type: 'button_set',
    },
  ],
})

export type EmailButtonSetBlock = Schema.Schema.Type<typeof EmailButtonSetBlockSchema>

export const EmailDividerBlockSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  type: Schema.Literal('divider').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['divider'],
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'A divider block in an email template.',
  jsonSchemaExamples: [
    {
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'divider',
    },
  ],
})

export type EmailDividerBlock = Schema.Schema.Type<typeof EmailDividerBlockSchema>

export const EmailHtmlBlockSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  type: Schema.Literal('html').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['html'],
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'An HTML block in an email template.',
  jsonSchemaExamples: [
    {
      content: '<p>Hello, world!</p>',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'html',
    },
  ],
})

export type EmailHtmlBlock = Schema.Schema.Type<typeof EmailHtmlBlockSchema>

export const EmailImageBlockSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional action URL for the image.' }),
  ),
  alt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Alt text for the image.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      horizontal_align: Schema.Literals(['left', 'center', 'right']).annotate({
        description: 'The horizontal alignment of the block.',
      }),
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  style_attrs: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The width of the image.',
          jsonSchemaExamples: ['100%'],
        }),
      ),
    }).annotate({ description: 'The style attributes of the image.' }),
  ),
  type: Schema.Literal('image').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['image'],
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the image to display.',
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'An image block in an email template.',
  jsonSchemaExamples: [
    {
      alt: 'Example image',
      layout_attrs: {
        horizontal_align: 'center',
        padding_bottom: 4,
        padding_left: 0,
        padding_right: 0,
        padding_top: 4,
      },
      style_attrs: { width: '25%' },
      type: 'image',
      url: 'https://example.com/image.jpg',
    },
  ],
})

export type EmailImageBlock = Schema.Schema.Type<typeof EmailImageBlockSchema>

export const EmailMarkdownBlockSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
  }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  type: Schema.Literal('markdown').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['markdown'],
  }),
  variant: Schema.optionalKey(
    Schema.Literal('default').annotate({
      description: 'The flavor of markdown to use for the block.',
      jsonSchemaExamples: ['default'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'A markdown block in an email template.',
  jsonSchemaExamples: [
    {
      content: '# Hello, world!',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      type: 'markdown',
    },
  ],
})

export type EmailMarkdownBlock = Schema.Schema.Type<typeof EmailMarkdownBlockSchema>

export const EmailPartialBlockSchema = Schema.Struct({
  attrs: Schema.Unknown.annotate({ description: 'The attributes to pass to the partial block.' }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the block.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  key: Schema.String.annotate({ description: 'The key of the partial block to invoke.' }),
  layout_attrs: Schema.optionalKey(
    Schema.Struct({
      padding_bottom: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_bottom layout attribute of the block.',
      }),
      padding_left: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_left layout attribute of the block.',
      }),
      padding_right: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_right layout attribute of the block.',
      }),
      padding_top: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The padding_top layout attribute of the block.',
      }),
    }).annotate({ description: 'The layout attributes of the block.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the partial block.' }),
  type: Schema.Literal('partial').annotate({
    description: 'The type of the block.',
    jsonSchemaExamples: ['partial'],
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: 'A partial block in an email template, used to render a reusable partial component.',
  jsonSchemaExamples: [
    {
      attrs: { foo: 'bar' },
      key: 'my_partial',
      layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
      name: 'my_partial',
      type: 'partial',
    },
  ],
})

export type EmailPartialBlock = Schema.Schema.Type<typeof EmailPartialBlockSchema>

export const EmailVisualBlocksSchema = Schema.Array(
  Schema.Union([
    EmailButtonSetBlockSchema,
    EmailDividerBlockSchema,
    EmailHtmlBlockSchema,
    EmailImageBlockSchema,
    EmailMarkdownBlockSchema,
    EmailPartialBlockSchema,
  ]),
).annotate({
  description: 'The visual blocks that make up the email template.',
  jsonSchemaExamples: [
    [
      {
        content:
          '# Hello, {{ recipient.name }}!\n\nWelcome to **{{ vars.app_name }}**. [Get started here]({{ data.sign_in_url }}).',
        type: 'markdown',
      },
      {
        content:
          "<p>Hello, {{ recipient.name }}!</p><p>Welcome to <strong>{{ vars.app_name }}</strong>. <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        type: 'html',
      },
      { type: 'divider' },
      { attrs: { foo: 'bar' }, key: 'my-partial', name: 'My partial', type: 'partial' },
      { type: 'image', url: 'https://example.com/image.png' },
      {
        buttons: [
          {
            action: 'https://example.com/button-action',
            label: 'Click me',
            type: 'button',
            variant: 'solid',
          },
        ],
        type: 'button_set',
      },
    ],
  ],
})

export type EmailVisualBlocks = Schema.Schema.Type<typeof EmailVisualBlocksSchema>

export const EmailTemplateSchema = Schema.Struct({
  html_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      jsonSchemaExamples: ['<p>Hello, world!</p>'],
    }),
  ),
  is_mjml: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
    }),
  ),
  settings: Schema.Struct({
    attachment_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
        jsonSchemaExamples: ['attachments'],
      }),
    ),
    layout_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
        jsonSchemaExamples: ['default'],
      }),
    ),
    pre_content: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
      }),
    ),
  }).annotate({
    description:
      'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
    jsonSchemaExamples: [{ layout_key: 'default' }],
  }),
  subject: Schema.String.annotate({
    description:
      'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
  text_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
      jsonSchemaExamples: ['Hello, world!'],
    }),
  ),
  visual_blocks: Schema.optionalKey(
    Schema.Union([EmailVisualBlocksSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
    }),
  ),
}).annotate({
  description: 'An email message template.',
  jsonSchemaExamples: [
    {
      html_body:
        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
      settings: { layout_key: 'default' },
      subject: 'Welcome to {{ vars.app_name }}',
      text_body:
        'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
    },
  ],
})

export type EmailTemplate = Schema.Schema.Type<typeof EmailTemplateSchema>

export const WorkflowEmailStepSchema = Schema.Struct({
  channel_group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  channel_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
      jsonSchemaExamples: ['postmark'],
    }),
  ),
  channel_overrides: Schema.optionalKey(
    Schema.Union([EmailChannelSettingsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A map of channel overrides for the channel step.',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Literal('email').annotate({
      description:
        'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this channel step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Send a message to the channel'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['channel_step'],
  }),
  send_windows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendWindowSchema)).annotate({
      description:
        'A list of send window objects. Must include one send window object per day of the week.',
    }),
  ),
  template: EmailTemplateSchema,
  type: Schema.Literal('channel').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['channel'],
  }),
}).annotate({
  description:
    'An email step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'postmark',
      channel_overrides: null,
      channel_type: 'email',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'Email channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        html_body:
          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        settings: { layout_key: 'default' },
        subject: 'Welcome to {{ vars.app_name }}',
        text_body:
          'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowEmailStep = Schema.Schema.Type<typeof WorkflowEmailStepSchema>

export const WorkflowAIAgentStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['AI agent step description'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['AI agent step'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['ai_1'],
  }),
  settings: Schema.Struct({
    halt_on_error: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether to halt the workflow if the AI fetch fails.',
        jsonSchemaExamples: [true],
      }),
    ),
    model: Schema.Literals([
      'anthropic:claude-haiku-4-5',
      'anthropic:claude-sonnet-5',
      'anthropic:claude-opus-5',
      'anthropic:claude-sonnet-4-5',
      'anthropic:claude-sonnet-4-6',
      'anthropic:claude-opus-4-5',
      'anthropic:claude-opus-4-6',
      'openai:gpt-5.6-sol',
      'openai:gpt-5.6-terra',
      'openai:gpt-5.6-luna',
      'openai:gpt-5.2-chat-latest',
      'openai:gpt-5.2',
      'openai:gpt-5.2-pro',
    ]).annotate({
      description: 'The AI model to use in `provider:model` format.',
      jsonSchemaExamples: ['anthropic:claude-haiku-4-5'],
    }),
    request_prompt: Schema.String.annotate({
      description: 'The prompt template for the AI request. Supports Liquid templating.',
      jsonSchemaExamples: ['You are a helpful assistant.'],
    }),
    response_schema: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
        jsonSchemaExamples: ['{"type": "object", "properties": {"summary": {"type": "string"}}}'],
      }),
    ),
    response_type: Schema.Literals(['text', 'json']).annotate({
      description: 'The type of response to expect from the AI model.',
      jsonSchemaExamples: ['text'],
    }),
    web_search_enabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether to enable web search for the AI request.',
        jsonSchemaExamples: [false],
      }),
    ),
  }).annotate({ description: 'The settings for the AI agent step.' }),
  type: Schema.Literal('ai_agent').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['ai_agent'],
  }),
}).annotate({
  description:
    "An AI agent function step. Fetches data from an AI model and merges it into the workflow's `data` scope for use in later steps. Supports Liquid templating in the prompt. Read more in the [docs](https://docs.knock.app/designing-workflows/ai-agent-function).",
  jsonSchemaExamples: [
    {
      name: 'AI agent step',
      ref: 'ai_agent_step',
      settings: {
        model: 'anthropic:claude-haiku-4-5',
        request_prompt: 'You are a helpful assistant.',
        response_type: 'text',
      },
      type: 'ai_agent',
    },
  ],
})

export type WorkflowAIAgentStep = Schema.Schema.Type<typeof WorkflowAIAgentStepSchema>

export const DurationSchema = Schema.Struct({
  unit: Schema.Literals(['minutes', 'hours', 'days', 'weeks', 'months']).annotate({
    description: 'The unit of time.',
    jsonSchemaExamples: ['minutes'],
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The value of the duration.',
    jsonSchemaExamples: [10],
  }),
}).annotate({
  description: 'A duration of time, represented as a unit and a value.',
  jsonSchemaExamples: [{ unit: 'minutes', value: 10 }],
})

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const DelayTimeWindowSchema = Schema.Struct({
  day: Schema.Literals([
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ]).annotate({ description: 'The day of the week.' }),
  from: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The time the window opens. When blank, the window is open all day.',
      jsonSchemaExamples: ['09:00'],
    }),
  ),
  type: Schema.Literals(['open', 'closed']).annotate({
    description:
      'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
    jsonSchemaExamples: ['open'],
  }),
  until: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time the window closes. When blank, the window is open until the end of the day.',
      jsonSchemaExamples: ['17:00'],
    }),
  ),
}).annotate({
  description:
    'A time window for a delay step. Describes a single day and when the delay can resume on it.',
  jsonSchemaExamples: [{ day: 'monday', from: '09:00', type: 'open', until: '17:00' }],
})

export type DelayTimeWindow = Schema.Schema.Type<typeof DelayTimeWindowSchema>

export const WorkflowDelayStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this delay step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Delay for 10 seconds'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Delay'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['delay_step'],
  }),
  settings: Schema.Struct({
    delay_for: Schema.optionalKey(
      Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
        description:
          'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
      }),
    ),
    delay_until_field_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
        jsonSchemaExamples: ['recipient.delay_until'],
      }),
    ),
    delay_until_time_windows: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DelayTimeWindowSchema)).annotate({
        description:
          'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
      }),
    ),
    workflow_version_mode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['pinned', 'latest'])).annotate({
        description:
          'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
        jsonSchemaExamples: ['latest'],
      }),
    ),
  }).annotate({
    description:
      'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
  }),
  type: Schema.Literal('delay').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['delay'],
  }),
}).annotate({
  description:
    'A delay function step. Read more in the [docs](https://docs.knock.app/designing-workflows/delay-function).',
  jsonSchemaExamples: [
    {
      conditions: {},
      description: 'Delay for 10 seconds',
      name: 'Delay',
      ref: 'delay_step',
      settings: { delay_for: { unit: 'seconds', value: 10 } },
      type: 'delay',
    },
  ],
})

export type WorkflowDelayStep = Schema.Schema.Type<typeof WorkflowDelayStepSchema>

export const WorkflowWaitForEventIntegrationSourceEventSchema = Schema.Struct({
  event_key: Schema.String.annotate({
    description: 'The name of the event to wait for.',
    jsonSchemaExamples: ['order.updated'],
  }),
  event_type: Schema.Literal('integration_source').annotate({
    description: 'The type of event to wait for.',
    jsonSchemaExamples: ['integration_source'],
  }),
  integration_source_key: Schema.String.annotate({
    description: 'The key of the integration source that emits the event to wait for.',
    jsonSchemaExamples: ['segment'],
  }),
  recipient_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
      jsonSchemaExamples: ['body.userId'],
    }),
  ),
}).annotate({
  description: 'An integration source event to wait for.',
  jsonSchemaExamples: [
    {
      event_key: 'order.updated',
      event_type: 'integration_source',
      integration_source_key: 'segment',
      recipient_path: 'userId',
    },
  ],
})

export type WorkflowWaitForEventIntegrationSourceEvent = Schema.Schema.Type<
  typeof WorkflowWaitForEventIntegrationSourceEventSchema
>

export const WorkflowWaitForEventMessageEventSchema = Schema.Struct({
  event_key: Schema.Literals([
    'created',
    'queued',
    'sent',
    'not_sent',
    'delivered',
    'delivery_attempted',
    'undelivered',
    'bounced',
    'complaint',
    'read',
    'unread',
    'seen',
    'unseen',
    'archived',
    'unarchived',
    'interacted',
    'link_clicked',
  ]).annotate({
    description: 'The message lifecycle event to wait for.',
    jsonSchemaExamples: ['interacted'],
  }),
  event_type: Schema.Literal('message').annotate({
    description: 'The type of event to wait for.',
    jsonSchemaExamples: ['message'],
  }),
  source_key: Schema.String.annotate({
    description: 'The key of the message source to scope the wait to.',
    jsonSchemaExamples: ['engagement-workflow'],
  }),
  source_type: Schema.Literals(['workflow', 'broadcast', 'guide']).annotate({
    description: 'The type of message source to scope the wait to.',
    jsonSchemaExamples: ['workflow'],
  }),
}).annotate({
  description: 'A message event to wait for from a message source.',
  jsonSchemaExamples: [
    {
      event_key: 'interacted',
      event_type: 'message',
      source_key: 'engagement-workflow',
      source_type: 'workflow',
    },
  ],
})

export type WorkflowWaitForEventMessageEvent = Schema.Schema.Type<
  typeof WorkflowWaitForEventMessageEventSchema
>

export const WorkflowWaitForEventWorkflowEventSchema = Schema.Struct({
  event_key: Schema.Literals(['started', 'completed']).annotate({
    description: 'The workflow lifecycle event to wait for.',
    jsonSchemaExamples: ['completed'],
  }),
  event_type: Schema.Literal('workflow').annotate({
    description: 'The type of event to wait for.',
    jsonSchemaExamples: ['workflow'],
  }),
  source_key: Schema.String.annotate({
    description: 'The key of the workflow whose lifecycle event should match this wait.',
    jsonSchemaExamples: ['onboarding'],
  }),
}).annotate({
  description:
    'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
  jsonSchemaExamples: [
    { event_key: 'completed', event_type: 'workflow', source_key: 'onboarding' },
  ],
})

export type WorkflowWaitForEventWorkflowEvent = Schema.Schema.Type<
  typeof WorkflowWaitForEventWorkflowEventSchema
>

export const WorkflowWaitForEventAudienceEventSchema = Schema.Struct({
  audience_key: Schema.String.annotate({
    description: 'The key of the audience to wait for membership changes.',
    jsonSchemaExamples: ['vip-users'],
  }),
  event_key: Schema.Literals(['enter', 'exit']).annotate({
    description: 'The audience membership transition to wait for.',
    jsonSchemaExamples: ['enter'],
  }),
  event_type: Schema.Literal('audience').annotate({
    description: 'The type of event to wait for.',
    jsonSchemaExamples: ['audience'],
  }),
}).annotate({
  description:
    'An audience membership event to wait for when a recipient enters or exits an audience.',
  jsonSchemaExamples: [{ audience_key: 'vip-users', event_key: 'enter', event_type: 'audience' }],
})

export type WorkflowWaitForEventAudienceEvent = Schema.Schema.Type<
  typeof WorkflowWaitForEventAudienceEventSchema
>

export const WorkflowWaitForEventRecipientEventSchema = Schema.Struct({
  event_key: Schema.optionalKey(
    Schema.Literal('updated').annotate({
      description: 'Recipient lifecycle event to wait for. Always "updated" today.',
      jsonSchemaExamples: ['updated'],
    }),
  ),
  event_type: Schema.Literal('recipient').annotate({
    description: 'The type of event to wait for.',
    jsonSchemaExamples: ['recipient'],
  }),
}).annotate({
  description: 'A recipient updated event to wait for from the workflow recipient.',
  jsonSchemaExamples: [{ event_key: 'updated', event_type: 'recipient' }],
})

export type WorkflowWaitForEventRecipientEvent = Schema.Schema.Type<
  typeof WorkflowWaitForEventRecipientEventSchema
>

export const WorkflowWaitForEventStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Wait for the order to be updated.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Wait for event'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['wait_for_event_1'],
  }),
  settings: Schema.Union([
    Schema.Struct({
      event: WorkflowWaitForEventIntegrationSourceEventSchema,
      expires_after: Schema.optionalKey(
        Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A duration object that describes how long to wait for a matching event before timing out.',
        }),
      ),
      match_conditions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            conditions: Schema.optionalKey(
              Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
            ),
            operator: Schema.optionalKey(
              Schema.Literal('and').annotate({
                description: 'The operator used to join the conditions in the group.',
                jsonSchemaExamples: ['and'],
              }),
            ),
          }),
        ).annotate({
          description:
            'A list of condition groups the incoming event must match to resolve the wait.',
        }),
      ),
      on_match: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when a matching event is received.',
          jsonSchemaExamples: ['continue'],
        }),
      ),
      on_timeout: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when the wait expires before a match.',
          jsonSchemaExamples: ['halt'],
        }),
      ),
    }).annotate({ description: 'Settings for waiting on an integration source event.' }),
    Schema.Struct({
      event: WorkflowWaitForEventMessageEventSchema,
      expires_after: Schema.optionalKey(
        Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A duration object that describes how long to wait for a matching event before timing out.',
        }),
      ),
      match_conditions: Schema.Array(
        Schema.Struct({
          conditions: Schema.optionalKey(
            Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
          ),
          operator: Schema.optionalKey(
            Schema.Literal('and').annotate({
              description: 'The operator used to join the conditions in the group.',
              jsonSchemaExamples: ['and'],
            }),
          ),
        }),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
        }),
      on_match: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when a matching event is received.',
          jsonSchemaExamples: ['continue'],
        }),
      ),
      on_timeout: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when the wait expires before a match.',
          jsonSchemaExamples: ['halt'],
        }),
      ),
    }).annotate({ description: 'Settings for waiting on a message event.' }),
    Schema.Struct({
      event: WorkflowWaitForEventWorkflowEventSchema,
      expires_after: Schema.optionalKey(
        Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A duration object that describes how long to wait for a matching event before timing out.',
        }),
      ),
      match_conditions: Schema.Array(
        Schema.Struct({
          conditions: Schema.optionalKey(
            Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
          ),
          operator: Schema.optionalKey(
            Schema.Literal('and').annotate({
              description: 'The operator used to join the conditions in the group.',
              jsonSchemaExamples: ['and'],
            }),
          ),
        }),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
        }),
      on_match: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when a matching event is received.',
          jsonSchemaExamples: ['continue'],
        }),
      ),
      on_timeout: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when the wait expires before a match.',
          jsonSchemaExamples: ['halt'],
        }),
      ),
    }).annotate({ description: 'Settings for waiting on a workflow event.' }),
    Schema.Struct({
      event: WorkflowWaitForEventAudienceEventSchema,
      expires_after: Schema.optionalKey(
        Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A duration object that describes how long to wait for a matching event before timing out.',
        }),
      ),
      match_conditions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            conditions: Schema.optionalKey(
              Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
            ),
            operator: Schema.optionalKey(
              Schema.Literal('and').annotate({
                description: 'The operator used to join the conditions in the group.',
                jsonSchemaExamples: ['and'],
              }),
            ),
          }),
        ).annotate({
          description:
            'A list of condition groups the incoming event must match to resolve the wait.',
        }),
      ),
      on_match: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when a matching event is received.',
          jsonSchemaExamples: ['continue'],
        }),
      ),
      on_timeout: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when the wait expires before a match.',
          jsonSchemaExamples: ['halt'],
        }),
      ),
    }).annotate({ description: 'Settings for waiting on an audience membership event.' }),
    Schema.Struct({
      event: WorkflowWaitForEventRecipientEventSchema,
      expires_after: Schema.optionalKey(
        Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A duration object that describes how long to wait for a matching event before timing out.',
        }),
      ),
      match_conditions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            conditions: Schema.optionalKey(
              Schema.Array(ConditionSchema).annotate({ description: 'A list of conditions.' }),
            ),
            operator: Schema.optionalKey(
              Schema.Literal('and').annotate({
                description: 'The operator used to join the conditions in the group.',
                jsonSchemaExamples: ['and'],
              }),
            ),
          }),
        ).annotate({
          description:
            'A list of condition groups the incoming event must match to resolve the wait.',
        }),
      ),
      on_match: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when a matching event is received.',
          jsonSchemaExamples: ['continue'],
        }),
      ),
      on_timeout: Schema.optionalKey(
        Schema.Literals(['continue', 'halt']).annotate({
          description: 'The action to take when the wait expires before a match.',
          jsonSchemaExamples: ['halt'],
        }),
      ),
    }).annotate({ description: 'Settings for waiting on a recipient change event.' }),
  ]).annotate({
    description:
      'The settings for the wait for event step. When `event.event_type` is `message` or `workflow`, `match_conditions` is required.',
  }),
  type: Schema.Literal('wait_for_event').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['wait_for_event'],
  }),
}).annotate({
  description:
    'A wait for event function step that pauses a workflow until a matching event is received.',
  jsonSchemaExamples: [
    {
      name: 'Wait for message event',
      ref: 'wait_for_event_1',
      settings: {
        event: {
          event_key: 'interacted',
          event_type: 'message',
          source_key: 'engagement-workflow',
          source_type: 'workflow',
        },
        expires_after: { unit: 'days', value: 1 },
        match_conditions: [
          {
            conditions: [
              { argument: 'msg_123', operator: 'equal_to', variable: 'event.message_id' },
            ],
            operator: 'and',
          },
        ],
        on_match: 'continue',
        on_timeout: 'halt',
      },
      type: 'wait_for_event',
    },
  ],
})

export type WorkflowWaitForEventStep = Schema.Schema.Type<typeof WorkflowWaitForEventStepSchema>

export const WorkflowBatchStepSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Batch step description'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Batch step'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['batch_step'],
  }),
  settings: Schema.Struct({
    batch_execution_mode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['accumulate', 'flush_leading'])).annotate({
        description:
          'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
        jsonSchemaExamples: ['accumulate'],
      }),
    ),
    batch_items_max_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
        jsonSchemaExamples: [1000],
      }),
    ),
    batch_items_render_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
        jsonSchemaExamples: [10],
      }),
    ),
    batch_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The data property to use to batch notifications per recipient.',
        jsonSchemaExamples: ['data.project_id'],
      }),
    ),
    batch_order: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['asc', 'desc'])).annotate({
        description:
          'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
        jsonSchemaExamples: ['asc'],
      }),
    ),
    batch_until_field_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
        jsonSchemaExamples: ['recipient.batch_until'],
      }),
    ),
    batch_window: Schema.optionalKey(
      Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
        description: 'The window of time to collect events in the batch. Must be 90 days or less.',
      }),
    ),
    batch_window_extension_limit: Schema.optionalKey(
      Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)]).annotate({
        description:
          'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
      }),
    ),
    batch_window_type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['fixed', 'sliding'])).annotate({
        description: 'The type of the batch window used. One of: `fixed` or `sliding`.',
        jsonSchemaExamples: ['fixed'],
      }),
    ),
    workflow_version_mode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['pinned', 'latest'])).annotate({
        description:
          'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
        jsonSchemaExamples: ['latest'],
      }),
    ),
  }).annotate({ description: 'The settings for the batch step.' }),
  type: Schema.Literal('batch').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['batch'],
  }),
}).annotate({
  description:
    'A batch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/batch-function).',
  jsonSchemaExamples: [
    {
      description: 'Batch step description',
      name: 'Batch step',
      ref: 'batch_step',
      settings: { batch_key: 'data.project_id', batch_window: { unit: 'minutes', value: 10 } },
      type: 'batch',
    },
  ],
})

export type WorkflowBatchStep = Schema.Schema.Type<typeof WorkflowBatchStepSchema>

export const RequestTemplateSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the request. Only used for POST or PUT requests.',
      jsonSchemaExamples: ['{"key": "value"}'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'A template string that should resolve to a JSON object representing the headers.',
        jsonSchemaExamples: ['{{ data.request_headers }}'],
      }),
      Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({
            description: 'The key of the header.',
            jsonSchemaExamples: ['X-API-Key'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the header.',
            jsonSchemaExamples: ['1234567890'],
          }),
        }),
      ).annotate({
        description:
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
      }),
    ]).annotate({
      description:
        'The headers of the request. Can be a template string or a list of key-value pairs.',
      jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
    }),
  ),
  method: Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
    description: 'The HTTP method of the request.',
    jsonSchemaExamples: ['post'],
  }),
  query_params: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'A template string that should resolve to a JSON object representing the query params.',
        jsonSchemaExamples: ['{{ data.request_query_params }}'],
      }),
      Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({
            description: 'The key of the query param.',
            jsonSchemaExamples: ['key'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the query param.',
            jsonSchemaExamples: ['value'],
          }),
        }),
      ).annotate({
        description:
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
      }),
    ]).annotate({
      description:
        'The query params of the request. Can be a template string or a list of key-value pairs.',
      jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
    }),
  ),
  url: Schema.String.annotate({
    description: 'The URL of the request.',
    jsonSchemaExamples: ['https://example.com'],
  }),
}).annotate({
  description: 'A request template for a fetch function step.',
  jsonSchemaExamples: [
    {
      body: null,
      headers: [{ key: 'X-API-Key', value: '1234567890' }],
      method: 'get',
      query_params: [{ key: 'key', value: 'value' }],
      url: 'https://example.com',
    },
  ],
})

export type RequestTemplate = Schema.Schema.Type<typeof RequestTemplateSchema>

export const WorkflowFetchStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Fetch step description'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Fetch step'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['fetch_step'],
  }),
  settings: RequestTemplateSchema,
  type: Schema.Literal('http_fetch').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['http_fetch'],
  }),
}).annotate({
  description:
    "A fetch function step. Retrieves data from an external source and merges it into the workflow's `data` scope for use in later steps. Read more in the [docs](https://docs.knock.app/designing-workflows/fetch-function).",
  jsonSchemaExamples: [
    {
      name: 'Fetch step',
      ref: 'fetch_1',
      settings: {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
      type: 'http_fetch',
    },
  ],
})

export type WorkflowFetchStep = Schema.Schema.Type<typeof WorkflowFetchStepSchema>

export const WorkflowUpdateDataStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Update data step description.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Update data'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['update_data_1'],
  }),
  settings: Schema.Struct({
    data: Schema.String.annotate({
      description:
        "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
      jsonSchemaExamples: ['{"key": "value"}'],
    }),
  }).annotate({ description: 'The settings for the update data step.' }),
  type: Schema.Literal('update_data').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['update_data'],
  }),
}).annotate({
  description:
    "An update data function step. Merges data into the workflow's `data` scope for use in subsequent steps.",
  jsonSchemaExamples: [
    {
      description: 'Update data step description.',
      name: 'Update data',
      ref: 'update_data_1',
      settings: { data: '{"key": "value"}' },
      type: 'update_data',
    },
  ],
})

export type WorkflowUpdateDataStep = Schema.Schema.Type<typeof WorkflowUpdateDataStepSchema>

export const WorkflowUpdateObjectStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Update object step description.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Update object'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['update_object_1'],
  }),
  settings: Schema.Struct({
    recipient_gid: Schema.String.annotate({
      description:
        'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
      jsonSchemaExamples: ['gid://Object/projects/123'],
    }),
    update_properties: Schema.String.annotate({
      description:
        'A JSON string or Liquid template that evaluates to the properties to update on the object.',
      jsonSchemaExamples: ['{"status": "active", "updated_at": "{{ timestamp }}"}'],
    }),
  }).annotate({ description: 'The settings for the update object step.' }),
  type: Schema.Literal('update_object').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['update_object'],
  }),
}).annotate({
  description:
    'An update object step. Updates properties of a specific object referenced in the workflow.',
  jsonSchemaExamples: [
    {
      description: 'Update object step description.',
      name: 'Update object',
      ref: 'update_object_1',
      settings: {
        recipient_gid: 'gid://Object/projects/123',
        update_properties: '{"status": "active"}',
      },
      type: 'update_object',
    },
  ],
})

export type WorkflowUpdateObjectStep = Schema.Schema.Type<typeof WorkflowUpdateObjectStepSchema>

export const WorkflowUpdateTenantStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Update tenant step description.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Update tenant'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['update_tenant_1'],
  }),
  settings: Schema.Struct({
    recipient_gid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
        jsonSchemaExamples: ['gid://Object/$tenants/tenant-123'],
      }),
    ),
    recipient_mode: Schema.Literals(['current', 'reference']).annotate({
      description:
        "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
      jsonSchemaExamples: ['reference'],
    }),
    update_properties: Schema.String.annotate({
      description:
        'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
      jsonSchemaExamples: ['{"name": "Updated Tenant", "status": "active"}'],
    }),
  }).annotate({ description: 'The settings for the update tenant step.' }),
  type: Schema.Literal('update_tenant').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['update_tenant'],
  }),
}).annotate({
  description:
    'An update tenant step. Updates properties of a specific tenant referenced in the workflow.',
  jsonSchemaExamples: [
    {
      description: 'Update tenant step description.',
      name: 'Update tenant',
      ref: 'update_tenant_1',
      settings: {
        recipient_gid: 'gid://Object/$tenants/tenant-123',
        recipient_mode: 'reference',
        update_properties: '{"name": "Updated Tenant"}',
      },
      type: 'update_tenant',
    },
  ],
})

export type WorkflowUpdateTenantStep = Schema.Schema.Type<typeof WorkflowUpdateTenantStepSchema>

export const WorkflowUpdateUserStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Update user step description.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Update user'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['update_user_1'],
  }),
  settings: Schema.Struct({
    recipient_gid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
        jsonSchemaExamples: ['gid://Object/$users/user-123'],
      }),
    ),
    recipient_mode: Schema.Literals(['current', 'reference']).annotate({
      description:
        "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
      jsonSchemaExamples: ['reference'],
    }),
    update_properties: Schema.String.annotate({
      description:
        'A JSON string or Liquid template that evaluates to the properties to update on the user.',
      jsonSchemaExamples: ['{"name": "Updated User", "email": "user@example.com"}'],
    }),
  }).annotate({ description: 'The settings for the update user step.' }),
  type: Schema.Literal('update_user').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['update_user'],
  }),
}).annotate({
  description:
    'An update user step. Updates properties of a specific user referenced in the workflow.',
  jsonSchemaExamples: [
    {
      description: 'Update user step description.',
      name: 'Update user',
      ref: 'update_user_1',
      settings: {
        recipient_gid: 'gid://Object/$users/user-123',
        recipient_mode: 'reference',
        update_properties: '{"name": "Updated User"}',
      },
      type: 'update_user',
    },
  ],
})

export type WorkflowUpdateUserStep = Schema.Schema.Type<typeof WorkflowUpdateUserStepSchema>

export const WorkflowThrottleStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
      jsonSchemaExamples: ['Throttle step description'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Throttle step'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['throttle_step'],
  }),
  settings: Schema.Struct({
    throttle_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The data property to use to throttle notifications per recipient.',
        jsonSchemaExamples: ['data.project_id'],
      }),
    ),
    throttle_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The maximum number of workflows to allow within the duration window. Defaults to 1.',
        jsonSchemaExamples: [1],
      }),
    ),
    throttle_window: Schema.optionalKey(
      Schema.NullOr(Schema.Union([DurationSchema, Schema.NullOr(Schema.Unknown)])).annotate({
        description: 'The duration of the throttle window.',
      }),
    ),
    throttle_window_field_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
        jsonSchemaExamples: ['recipient.throttle_window'],
      }),
    ),
  }).annotate({ description: 'The settings for the throttle step.' }),
  type: Schema.Literal('throttle').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['throttle'],
  }),
}).annotate({
  description:
    'A throttle function step. Read more in the [docs](https://docs.knock.app/designing-workflows/throttle-function).',
  jsonSchemaExamples: [
    {
      name: 'Throttle step',
      ref: 'throttle_step',
      settings: {
        throttle_key: 'data.project_id',
        throttle_limit: 1,
        throttle_window: { unit: 'minutes', value: 10 },
      },
      type: 'throttle',
    },
  ],
})

export type WorkflowThrottleStep = Schema.Schema.Type<typeof WorkflowThrottleStepSchema>

export const WorkflowTriggerWorkflowStepSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this trigger workflow step.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description for the workflow step.',
      jsonSchemaExamples: ['Trigger workflow step description'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A name for the workflow step.',
      jsonSchemaExamples: ['Trigger workflow step'],
    }),
  ),
  ref: Schema.String.annotate({
    description: 'The reference key of the workflow step. Must be unique per workflow.',
    jsonSchemaExamples: ['trigger_workflow_step'],
  }),
  settings: Schema.Struct({
    actor: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The actor to trigger the workflow with. Supports liquid.',
        jsonSchemaExamples: ['{{ actor.id }}'],
      }),
    ),
    cancellation_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The cancellation key to trigger the workflow with. Supports liquid.',
        jsonSchemaExamples: ['{{ workflow.cancellation_key }}'],
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The data to be supplied to the workflow. Supports liquid.',
        jsonSchemaExamples: ['{{ data | json }}'],
      }),
    ),
    recipients: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The recipients or recipient to trigger the workflow for. Supports liquid.',
        jsonSchemaExamples: ['{{ recipient.id }}'],
      }),
    ),
    tenant: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tenant to trigger the workflow with. Supports liquid.',
        jsonSchemaExamples: ['{{ tenant.id }}'],
      }),
    ),
    workflow_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the workflow to trigger. Supports liquid.',
        jsonSchemaExamples: ['dinosaurs-loose'],
      }),
    ),
  }).annotate({ description: 'The settings for the workflow trigger workflow step.' }),
  type: Schema.Literal('trigger_workflow').annotate({
    description: 'The type of the workflow step.',
    jsonSchemaExamples: ['trigger_workflow'],
  }),
}).annotate({
  description:
    'A workflow trigger function step. Read more in the [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).',
  jsonSchemaExamples: [
    {
      name: 'Trigger workflow step',
      ref: 'trigger_workflow_step',
      settings: {
        actor: '{{ actor.id }}',
        cancellation_key: '{{ workflow.cancellation_key }}',
        data: '{{ data | json }}',
        recipients: '{{ recipient.id }}',
        tenant: '{{ tenant.id }}',
        workflow_key: 'dinosaurs-loose',
      },
      type: 'trigger_workflow',
    },
  ],
})

export type WorkflowTriggerWorkflowStep = Schema.Schema.Type<
  typeof WorkflowTriggerWorkflowStepSchema
>

type WorkflowRandomCohortStepType = {
  cohort_branches: readonly Schema.Schema.Type<typeof WorkflowRandomCohortStepBranchSchema>[]
  cohort_key?: string | null
  description?: string | null
  name?: string | null
  ref: string
  type: 'random_cohort'
}

export const WorkflowRandomCohortStepSchema: Schema.Codec<WorkflowRandomCohortStepType, unknown> =
  Schema.Struct({
    cohort_branches: Schema.Array(
      Schema.suspend(() => WorkflowRandomCohortStepBranchSchema),
    ).annotate({
      description:
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
    }),
    cohort_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
        jsonSchemaExamples: ['tenant.id'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        jsonSchemaExamples: ['Experiment step description.'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A name for the workflow step.',
        jsonSchemaExamples: ['Experiment'],
      }),
    ),
    ref: Schema.String.annotate({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      jsonSchemaExamples: ['experiment_1'],
    }),
    type: Schema.Literal('random_cohort').annotate({
      description: 'The type of step.',
      jsonSchemaExamples: ['random_cohort'],
    }),
  }).annotate({
    description:
      'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
    jsonSchemaExamples: [
      {
        cohort_branches: [
          { name: 'Control', percentage: '50', steps: [], terminates: false },
          { name: 'Variant', percentage: '50', steps: [], terminates: false },
        ],
        description: 'Experiment step description.',
        name: 'Experiment',
        ref: 'experiment_1',
        type: 'random_cohort',
      },
    ],
  })

export type WorkflowRandomCohortStep = Schema.Schema.Type<typeof WorkflowRandomCohortStepSchema>

type WorkflowRandomCohortStepBranchType = {
  name?: string
  percentage: string
  steps?: readonly Schema.Schema.Type<typeof WorkflowStepSchema>[]
  terminates?: boolean
}

export const WorkflowRandomCohortStepBranchSchema: Schema.Codec<
  WorkflowRandomCohortStepBranchType,
  unknown
> = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the cohort branch.',
      jsonSchemaExamples: ['Control'],
    }),
  ),
  percentage: Schema.String.annotate({
    description:
      'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
    jsonSchemaExamples: ['50'],
  }),
  steps: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => WorkflowStepSchema)).annotate({
      description: 'A list of steps that will be executed for recipients assigned to this cohort.',
    }),
  ),
  terminates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  description: 'A cohort branch in an experiment step.',
  jsonSchemaExamples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }],
})

export type WorkflowRandomCohortStepBranch = Schema.Schema.Type<
  typeof WorkflowRandomCohortStepBranchSchema
>

type WorkflowStepType =
  | Schema.Schema.Type<typeof WorkflowWebhookStepSchema>
  | Schema.Schema.Type<typeof WorkflowInAppFeedStepSchema>
  | Schema.Schema.Type<typeof WorkflowInAppGuideStepSchema>
  | Schema.Schema.Type<typeof WorkflowChatStepSchema>
  | Schema.Schema.Type<typeof WorkflowSmsStepSchema>
  | Schema.Schema.Type<typeof WorkflowPushStepSchema>
  | Schema.Schema.Type<typeof WorkflowEmailStepSchema>
  | Schema.Schema.Type<typeof WorkflowAIAgentStepSchema>
  | Schema.Schema.Type<typeof WorkflowDelayStepSchema>
  | Schema.Schema.Type<typeof WorkflowWaitForEventStepSchema>
  | Schema.Schema.Type<typeof WorkflowBatchStepSchema>
  | Schema.Schema.Type<typeof WorkflowFetchStepSchema>
  | Schema.Schema.Type<typeof WorkflowUpdateDataStepSchema>
  | Schema.Schema.Type<typeof WorkflowUpdateObjectStepSchema>
  | Schema.Schema.Type<typeof WorkflowUpdateTenantStepSchema>
  | Schema.Schema.Type<typeof WorkflowUpdateUserStepSchema>
  | Schema.Schema.Type<typeof WorkflowThrottleStepSchema>
  | Schema.Schema.Type<typeof WorkflowBranchStepSchema>
  | Schema.Schema.Type<typeof WorkflowRandomCohortStepSchema>
  | Schema.Schema.Type<typeof WorkflowTriggerWorkflowStepSchema>

export const WorkflowStepSchema: Schema.Codec<WorkflowStepType, unknown> = Schema.Union([
  WorkflowWebhookStepSchema,
  WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema,
  WorkflowChatStepSchema,
  WorkflowSmsStepSchema,
  WorkflowPushStepSchema,
  WorkflowEmailStepSchema,
  WorkflowAIAgentStepSchema,
  WorkflowDelayStepSchema,
  WorkflowWaitForEventStepSchema,
  WorkflowBatchStepSchema,
  WorkflowFetchStepSchema,
  WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema,
  WorkflowThrottleStepSchema,
  Schema.suspend(() => WorkflowBranchStepSchema),
  Schema.suspend(() => WorkflowRandomCohortStepSchema),
  WorkflowTriggerWorkflowStepSchema,
]).annotate({
  description:
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  jsonSchemaExamples: [
    {
      channel_group_key: null,
      channel_key: 'postmark',
      channel_overrides: null,
      channel_type: 'email',
      conditions: null,
      description: 'This is a description of the channel step',
      name: 'Email channel step',
      ref: 'channel_step',
      send_windows: null,
      template: {
        html_body:
          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        settings: { layout_key: 'default' },
        subject: 'Welcome to {{ vars.app_name }}',
        text_body:
          'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
      },
      type: 'channel',
    },
  ],
})

export type WorkflowStep = Schema.Schema.Type<typeof WorkflowStepSchema>

type WorkflowBranchStepType = {
  branches: readonly {
    conditions?:
      | Schema.Schema.Type<typeof ConditionGroupSchema>
      | ({ [key: string]: unknown } | null)
    name?: string
    steps?: readonly Schema.Schema.Type<typeof WorkflowStepSchema>[]
    terminates?: boolean
  }[]
  description?: string
  name?: string | null
  ref: string
  type: 'branch'
}

export const WorkflowBranchStepSchema: Schema.Codec<WorkflowBranchStepType, unknown> =
  Schema.Struct({
    branches: Schema.Array(
      Schema.Struct({
        conditions: Schema.optionalKey(
          Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
            description: 'A set of conditions to be evaluated for this branch.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the branch.',
            jsonSchemaExamples: ['The name of the branch.'],
          }),
        ),
        steps: Schema.optionalKey(
          Schema.Array(Schema.suspend(() => WorkflowStepSchema)).annotate({
            description: 'A list of steps that will be executed if the branch is chosen.',
          }),
        ),
        terminates: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({
        description: 'A branch in a branch step.',
        jsonSchemaExamples: [
          {
            conditions: {
              all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
            },
            name: 'Pro plan',
            steps: [],
            terminates: false,
          },
        ],
      }),
    ).annotate({ description: 'A list of workflow branches to be evaluated.' }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        jsonSchemaExamples: ['Branch description'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A name for the workflow step.',
        jsonSchemaExamples: ['Branch'],
      }),
    ),
    ref: Schema.String.annotate({
      description: 'The reference key of the workflow step. Must be unique per workflow.',
      jsonSchemaExamples: ['branch_step'],
    }),
    type: Schema.Literal('branch').annotate({
      description: 'The type of step.',
      jsonSchemaExamples: ['branch'],
    }),
  }).annotate({
    description:
      'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
    jsonSchemaExamples: [
      {
        branches: [
          {
            conditions: {
              all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
            },
            name: 'Pro plan',
            steps: [],
            terminates: false,
          },
          { conditions: null, name: 'Default', steps: [], terminates: false },
        ],
        description: 'Branch description',
        name: 'Branch 1',
        ref: 'branch_1',
        type: 'branch',
      },
    ],
  })

export type WorkflowBranchStep = Schema.Schema.Type<typeof WorkflowBranchStepSchema>

export const MessageTypeVariantSchema = Schema.Struct({
  fields: Schema.Array(
    Schema.Union([
      MessageTypeBooleanFieldSchema,
      MessageTypeButtonFieldSchema,
      MessageTypeColorFieldSchema,
      MessageTypeImageFieldSchema,
      MessageTypeJsonFieldSchema,
      MessageTypeListFieldSchema,
      MessageTypeMarkdownFieldSchema,
      MessageTypeMultiSelectFieldSchema,
      MessageTypeNumberFieldSchema,
      MessageTypeSelectFieldSchema,
      MessageTypeTextFieldSchema,
      MessageTypeTextareaFieldSchema,
      MessageTypeUrlFieldSchema,
    ]),
  ).annotate({ description: 'The field types available for the variant.' }),
  key: Schema.String.annotate({
    description:
      'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the variant. Must be at maximum 255 characters in length.',
  }),
}).annotate({
  description: 'A variant of a message type.',
  jsonSchemaExamples: [
    {
      fields: [
        {
          key: 'text_field',
          label: 'My text field',
          settings: {
            description: 'A description of the text field',
            max_length: 100,
            min_length: 10,
            required: true,
          },
          type: 'text',
        },
      ],
      key: 'default',
      name: 'Default',
    },
  ],
})

export type MessageTypeVariant = Schema.Schema.Type<typeof MessageTypeVariantSchema>

export const MessageTypeRequestSchema = Schema.Struct({
  description: Schema.NullOr(Schema.String).annotate({
    description:
      'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
  }),
  icon_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The icon name of the message type.' }),
  ),
  name: Schema.String.annotate({
    description: 'A name for the message type. Must be at maximum 255 characters in length.',
  }),
  preview: Schema.String.annotate({
    description: 'An HTML/liquid template for the message type preview.',
  }),
  semver: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The semantic version of the message type.',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(MessageTypeVariantSchema).annotate({
      description: 'The variants of the message type.',
    }),
  ),
}).annotate({
  description: 'A request to create a message type.',
  jsonSchemaExamples: [
    {
      description: 'This is a message type',
      name: 'My Message Type',
      preview: '<div>Hello, world!</div>',
      variants: [
        {
          fields: [
            {
              key: 'text_field',
              label: 'My text field',
              settings: {
                description: 'A description of the text field',
                max_length: 100,
                min_length: 10,
                required: true,
              },
              type: 'text',
            },
          ],
          key: 'default',
          name: 'Default',
        },
      ],
    },
  ],
})

export type MessageTypeRequest = Schema.Schema.Type<typeof MessageTypeRequestSchema>

export const VariableRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
    }),
  ),
  environment_values: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
      description:
        'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
    }),
  ),
  type: Schema.Literals(['public', 'secret']).annotate({
    description:
      'The type of the variable. Required, and it cannot be changed after the variable is created.',
  }),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
    }),
  ),
}).annotate({
  description: 'A request to create or update a variable.',
  jsonSchemaExamples: [
    {
      description: 'Source signing secret',
      environment_values: { development: 'my_dev_secret_value', production: '' },
      type: 'secret',
      value: 'my_secret_value',
    },
  ],
})

export type VariableRequest = Schema.Schema.Type<typeof VariableRequestSchema>

export const GoalConditionSchema = Schema.Struct({
  event: Schema.Union([
    WorkflowWaitForEventIntegrationSourceEventSchema,
    WorkflowWaitForEventAudienceEventSchema,
  ]).annotate({
    description: 'The event to track. Supports integration_source and audience event types.',
  }),
  match_conditions: Schema.optionalKey(
    Schema.Array(ConditionGroupSchema).annotate({
      description:
        'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
    }),
  ),
}).annotate({
  description: 'A goal condition consisting of a polymorphic event and optional match conditions.',
  jsonSchemaExamples: [
    {
      event: {
        event_key: 'order.completed',
        event_type: 'integration_source',
        integration_source_key: 'stripe',
        recipient_path: 'body.userId',
      },
      match_conditions: [
        {
          conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
          operator: 'and',
        },
      ],
    },
  ],
})

export type GoalCondition = Schema.Schema.Type<typeof GoalConditionSchema>

export const GoalSchema = Schema.Struct({
  condition: GoalConditionSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the goal was created. (read-only).' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for the goal. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the goal exists. (read-only).',
  }),
  key: Schema.String.annotate({
    description:
      'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  }),
  name: Schema.String.annotate({
    description:
      'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  }),
  sha: Schema.String.annotate({ description: 'The SHA hash of the goal data. (read-only).' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the goal was last updated. (read-only).' }),
}).annotate({
  description:
    'A goal defines an event condition that is tracked and attributed to messaging resources.',
  jsonSchemaExamples: [
    {
      condition: {
        event: {
          event_key: 'order.completed',
          event_type: 'integration_source',
          integration_source_key: 'stripe',
          recipient_path: 'body.userId',
        },
        match_conditions: [
          {
            conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
            operator: 'and',
          },
        ],
      },
      created_at: '2024-06-01T00:00:00Z',
      description: 'Tracks when a trial user converts to paid',
      environment: 'development',
      key: 'trial-conversion',
      name: 'Trial Conversion',
      sha: 'abc123def456',
      updated_at: '2024-06-01T00:00:00Z',
    },
  ],
})

export type Goal = Schema.Schema.Type<typeof GoalSchema>

export const PaginatedGoalResponseSchema = Schema.Struct({
  entries: Schema.Array(GoalSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Goal. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          condition: {
            event: {
              event_key: 'order.completed',
              event_type: 'integration_source',
              integration_source_key: 'stripe',
              recipient_path: 'body.userId',
            },
            match_conditions: [
              {
                conditions: [
                  { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                ],
                operator: 'and',
              },
            ],
          },
          created_at: '2024-06-01T00:00:00Z',
          description: 'Tracks when a trial user converts to paid',
          environment: 'development',
          key: 'trial-conversion',
          name: 'Trial Conversion',
          sha: 'abc123def456',
          updated_at: '2024-06-01T00:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedGoalResponse = Schema.Schema.Type<typeof PaginatedGoalResponseSchema>

export const GoalAttachmentRequestSchema = Schema.Struct({
  attribution_window_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(30),
    ).annotate({
      description:
        'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
    }),
  ),
}).annotate({
  description: 'Settings for the goal attachment.',
  jsonSchemaExamples: [{ attribution_window_days: 7 }],
})

export type GoalAttachmentRequest = Schema.Schema.Type<typeof GoalAttachmentRequestSchema>

export const SourceEventActionMappingSchema = Schema.Struct({
  action_parameters: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The action-specific parameters for the mapping.',
    }),
  ),
  action_type: Schema.Literals([
    'workflows_trigger',
    'users_identify',
    'users_delete',
    'objects_set',
    'objects_delete',
    'objects_subscribe',
    'objects_unsubscribe',
    'tenants_set',
    'tenants_delete',
    'audiences_add_member',
    'audiences_remove_member',
  ]).annotate({
    description: 'The action that is performed when this mapping matches a source event.',
  }),
  active: Schema.Boolean.annotate({
    description: 'Whether the mapping is active. Inactive mappings are skipped during execution.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the mapping was created.' }),
  event_type: Schema.String.annotate({
    description: 'The decoded event type that triggers the action.',
  }),
  is_deleted: Schema.Boolean.annotate({
    description:
      "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the mapping was last updated.' }),
}).annotate({
  description: 'An action mapping attached to a source event.',
  jsonSchemaExamples: [
    {
      action_parameters: null,
      action_type: 'workflows_trigger',
      active: true,
      created_at: '2021-01-01T00:00:00Z',
      event_type: 'Order Created',
      is_deleted: false,
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type SourceEventActionMapping = Schema.Schema.Type<typeof SourceEventActionMappingSchema>

export const SourcePreprocessScriptSchema = Schema.Struct({
  language: Schema.Literal('javascript').annotate({
    description: 'The programming language used by the preprocess script.',
  }),
  source: Schema.String.annotate({ description: 'The source code for the preprocess script.' }),
}).annotate({
  description: 'A script that runs before source events are mapped.',
  jsonSchemaExamples: [{ language: 'javascript', source: 'return event;' }],
})

export type SourcePreprocessScript = Schema.Schema.Type<typeof SourcePreprocessScriptSchema>

export const SourceEnvironmentSettingsSchema = Schema.Struct({
  mappings: Schema.Array(SourceEventActionMappingSchema).annotate({
    description: 'Event action mappings configured for this source in the environment.',
  }),
  settings: Schema.Struct({
    endpoint: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The public endpoint that receives source events for this environment.',
      }),
    ),
    enforce_idempotency: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the source processes events idempotently (CDP legacy sources only).',
      }),
    ),
    enforce_verification: Schema.optionalKey(Schema.Boolean),
    event_type_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    handle_identifies: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the source processes identify calls (CDP legacy sources only).',
      }),
    ),
    idempotency_key_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preprocess_script: Schema.optionalKey(
      Schema.NullOr(Schema.Union([SourcePreprocessScriptSchema])).annotate({
        description: 'The resolved preprocess script for this source environment, if configured.',
      }),
    ),
    timestamp_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }).annotate({
    description:
      'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp of when these environment settings were last updated.',
  }),
}).annotate({
  description: 'Environment-specific settings for a source.',
  jsonSchemaExamples: [
    {
      mappings: [],
      settings: {
        endpoint: 'https://api.knock.app/integrations/receive/src_123',
        enforce_verification: false,
        event_type_path: 'body.event',
        idempotency_key_path: 'body.messageId',
        preprocess_script: { language: 'javascript', source: 'return event;' },
        timestamp_path: 'body.timestamp',
      },
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type SourceEnvironmentSettings = Schema.Schema.Type<typeof SourceEnvironmentSettingsSchema>

export const SourceSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the source was created.' }),
  custom_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional URL for a custom image representing the source.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the source.',
    }),
  ),
  environment_settings: Schema.Record(Schema.String, SourceEnvironmentSettingsSchema).annotate({
    description: 'Per-environment settings keyed by environment slug.',
  }),
  key: Schema.String.annotate({ description: 'The unique key for the source within the project.' }),
  name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the source was last updated.' }),
}).annotate({
  description: 'A source that receives external events and maps them to Knock actions.',
  jsonSchemaExamples: [
    {
      created_at: '2021-01-01T00:00:00Z',
      custom_image_url: null,
      description: 'Receives events from Segment.',
      environment_settings: {
        development: {
          mappings: [],
          settings: {
            endpoint: 'https://api.knock.app/integrations/receive/src_123',
            enforce_idempotency: true,
            enforce_verification: false,
            event_type_path: 'body.event',
            handle_identifies: true,
            idempotency_key_path: 'body.messageId',
            preprocess_script: { language: 'javascript', source: 'return event;' },
            timestamp_path: 'body.timestamp',
          },
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      key: 'segment-source',
      name: 'Segment Source',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const WrappedSourceResponseSchema = Schema.Struct({ source: SourceSchema }).annotate({
  description: 'Wraps the Source response under the `source` key.',
  jsonSchemaExamples: [
    {
      source: {
        created_at: '2021-01-01T00:00:00Z',
        custom_image_url: null,
        description: 'Receives events from Segment.',
        environment_settings: {
          development: {
            mappings: [],
            settings: {
              endpoint: 'https://api.knock.app/integrations/receive/src_123',
              enforce_idempotency: true,
              enforce_verification: false,
              event_type_path: 'body.event',
              handle_identifies: true,
              idempotency_key_path: 'body.messageId',
              preprocess_script: { language: 'javascript', source: 'return event;' },
              timestamp_path: 'body.timestamp',
            },
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
        key: 'segment-source',
        name: 'Segment Source',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedSourceResponse = Schema.Schema.Type<typeof WrappedSourceResponseSchema>

export const RequestTemplateQueryParamsStringSchema = Schema.String.annotate({
  description:
    'A template string that should resolve to a JSON object representing the query params.',
  jsonSchemaExamples: ['{{ data.request_query_params }}'],
})

export type RequestTemplateQueryParamsString = Schema.Schema.Type<
  typeof RequestTemplateQueryParamsStringSchema
>

export const GuideActivationUrlPatternSchema = Schema.Struct({
  directive: Schema.Literals(['allow', 'block'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('allow')))
    .annotate({ description: 'Whether to allow or block the guide at the specified location.' }),
  pathname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL pathname pattern to match against. Must be a valid URI path.',
      jsonSchemaExamples: ['/dashboard/*'],
    }),
  ),
  search: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
      jsonSchemaExamples: ['tab=settings&*'],
    }),
  ),
}).annotate({
  description:
    "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
  jsonSchemaExamples: [{ directive: 'allow', pathname: '/dashboard/*', search: 'tab=settings' }],
})

export type GuideActivationUrlPattern = Schema.Schema.Type<typeof GuideActivationUrlPatternSchema>

export const GuideStepSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'A name for the step.' })),
  ref: Schema.String.annotate({
    description:
      'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
    jsonSchemaExamples: ['welcome-step'],
  }),
  schema_key: Schema.String.annotate({
    description: 'The key of the template schema to use for this step.',
    jsonSchemaExamples: ['tooltip'],
  }),
  schema_semver: Schema.String.annotate({
    description: 'The semantic version of the template schema to use.',
    jsonSchemaExamples: ['1.0.0'],
  }),
  schema_variant_key: Schema.String.annotate({
    description: 'The key of the template schema variant to use.',
    jsonSchemaExamples: ['default'],
  }),
  values: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
      jsonSchemaExamples: [{ text_field: 'value' }],
    }),
  ),
}).annotate({
  description: 'A step in a guide that corresponds to a piece of UI and its content.',
  jsonSchemaExamples: [
    {
      name: 'Welcome to the App',
      ref: 'welcome-step',
      schema_key: 'tooltip',
      schema_semver: '1.0.0',
      schema_variant_key: 'default',
      values: { text_field: 'value' },
    },
  ],
})

export type GuideStep = Schema.Schema.Type<typeof GuideStepSchema>

export const GuideRequestSchema = Schema.Struct({
  activation_url_patterns: Schema.optionalKey(
    Schema.Array(GuideActivationUrlPatternSchema).annotate({
      description:
        'A list of activation url patterns that describe when the guide should be shown.',
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the guide was archived.' }),
  ),
  channel_key: Schema.String.annotate({
    description: 'The key of the channel in which the guide exists.',
  }),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the guide was deleted.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  guide_audience_conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
    }),
  ),
  name: Schema.String.annotate({
    description: 'A name for the guide. Must be at maximum 255 characters in length.',
  }),
  steps: Schema.Array(GuideStepSchema).annotate({
    description: 'A list of guide step objects in the guide.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use tags to organize resources internally within your account. For example, by team or product area.',
    }),
  ),
  target_audience_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the target audience for the guide. When not set, will default to targeting all users.',
    }),
  ),
  target_property_conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
    }),
  ),
}).annotate({
  description: 'A request to create or update a guide.',
  jsonSchemaExamples: [
    {
      activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
      channel_key: 'in-app-guide',
      description: 'A guide to help users get started with the application',
      name: 'Getting Started Guide',
      steps: [
        {
          name: 'Welcome to the App',
          ref: 'welcome-step',
          schema_key: 'tooltip',
          schema_semver: '1.0.0',
          schema_variant_key: 'default',
          values: { text_field: 'value' },
        },
      ],
      target_property_conditions: {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    },
  ],
})

export type GuideRequest = Schema.Schema.Type<typeof GuideRequestSchema>

export const WebhookSchema = Schema.Struct({
  active: Schema.Boolean.annotate({ description: 'Whether the webhook is currently active.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the webhook was created.' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the webhook.',
    }),
  ),
  event_types: Schema.Array(Schema.String).annotate({
    description:
      'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the webhook.',
  }),
  secret_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the webhook was last updated.' }),
  url: Schema.String.annotate({ description: 'The URL that the webhook will send events to.' }),
}).annotate({
  description: 'An outbound webhook that receives event notifications.',
  jsonSchemaExamples: [
    {
      active: true,
      created_at: '2021-01-01T00:00:00Z',
      description: 'My webhook endpoint',
      event_types: ['message.sent', 'message.delivered'],
      id: '01234567-89ab-cdef-0123-456789abcdef',
      updated_at: '2021-01-01T00:00:00Z',
      url: 'https://example.com/webhooks',
    },
  ],
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const MemberUserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The URL of the user's avatar image." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the user was created.' }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The user's email address." }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The user's unique identifier.",
  }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The user's display name." }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the user was last updated.' }),
}).annotate({
  description:
    'Information about a user within the Knock dashboard. Not to be confused with an external user (recipient) of a workflow.',
  jsonSchemaExamples: [
    {
      avatar_url: 'https://www.gravatar.com/avatar/abc123',
      created_at: '2024-01-10T08:00:00Z',
      email: 'jane@example.com',
      id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
      name: 'Jane Doe',
      updated_at: '2024-06-18T12:00:00Z',
    },
  ],
})

export type MemberUser = Schema.Schema.Type<typeof MemberUserSchema>

export const GoalCompletedEventSchema = Schema.Struct({
  event_type: Schema.Literal('goal_completed').annotate({
    description: 'The type of event.',
    jsonSchemaExamples: ['goal_completed'],
  }),
}).annotate({
  description: "The workflow's attached goal completed.",
  jsonSchemaExamples: [{ event_type: 'goal_completed' }],
})

export type GoalCompletedEvent = Schema.Schema.Type<typeof GoalCompletedEventSchema>

export const ExitCriteriaIntegrationSourceEventSchema = Schema.Struct({
  event_key: Schema.String.annotate({
    description: 'The name of the event.',
    jsonSchemaExamples: ['order.updated'],
  }),
  event_type: Schema.Literal('integration_source').annotate({
    description: 'The type of event.',
    jsonSchemaExamples: ['integration_source'],
  }),
  integration_source_key: Schema.String.annotate({
    description: 'The key of the integration source that emits the event.',
    jsonSchemaExamples: ['segment'],
  }),
  recipient_path: Schema.String.annotate({
    description:
      'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
    jsonSchemaExamples: ['body.userId'],
  }),
}).annotate({
  description: 'An integration source event that exits the run.',
  jsonSchemaExamples: [
    {
      event_key: 'order.updated',
      event_type: 'integration_source',
      integration_source_key: 'segment',
      recipient_path: 'body.userId',
    },
  ],
})

export type ExitCriteriaIntegrationSourceEvent = Schema.Schema.Type<
  typeof ExitCriteriaIntegrationSourceEventSchema
>

export const ExitCriteriaSchema = Schema.NullOr(
  Schema.Array(
    Schema.Struct({
      event: Schema.Union([
        GoalCompletedEventSchema,
        ExitCriteriaIntegrationSourceEventSchema,
        WorkflowWaitForEventAudienceEventSchema,
      ]).annotate({
        description:
          'The event to track. Supports goal_completed, integration_source, and audience.',
      }),
      match_conditions: Schema.optionalKey(
        Schema.Array(ConditionGroupSchema).annotate({
          description:
            'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
        }),
      ),
    }).annotate({ description: 'A goal condition: an event plus optional match conditions.' }),
  ).check(Schema.isMaxLength(5)),
).annotate({
  description:
    'Exits in-flight workflow runs when any entry matches. Each entry is a goal condition. At most five entries.',
  jsonSchemaExamples: [
    [
      { event: { event_type: 'goal_completed' }, match_conditions: [] },
      {
        event: {
          event_key: 'payment.failed',
          event_type: 'integration_source',
          integration_source_key: 'shopify',
          recipient_path: 'body.userId',
        },
        match_conditions: [],
      },
    ],
  ],
})

export type ExitCriteria = Schema.Schema.Type<typeof ExitCriteriaSchema>

export const AudienceTriggerSchema = Schema.Struct({
  audience_action_type: Schema.Literal('member_added').annotate({
    description: 'The action type that triggers the workflow.',
  }),
  audience_key: Schema.String.annotate({
    description: 'The unique key of the audience that triggers the workflow.',
  }),
  type: Schema.Literal('audience').annotate({ description: 'The trigger event type.' }),
}).annotate({
  description:
    'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
  jsonSchemaExamples: [
    { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
  ],
})

export type AudienceTrigger = Schema.Schema.Type<typeof AudienceTriggerSchema>

export const TriggerParametersSchema = Schema.NullOr(
  Schema.Struct({
    actor: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A liquid template string that will be evaluated to determine the actor.',
      }),
    ),
    cancellation_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A liquid template string that will be evaluated to determine the cancellation key.',
      }),
    ),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A liquid template string that will be evaluated and passed as the data payload.',
      }),
    ),
    recipients: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A liquid template string that will be evaluated to determine recipients.',
      }),
    ),
    tenant: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A liquid template string that will be evaluated to determine the tenant.',
      }),
    ),
  }),
).annotate({
  description: 'Optional parameters to customize the triggered workflow run.',
  jsonSchemaExamples: [
    { actor: '{{ event.actorId }}', data: '{{ event.data }}', recipients: '[{{ event.userId }}]' },
  ],
})

export type TriggerParameters = Schema.Schema.Type<typeof TriggerParametersSchema>

export const SourceEventTriggerSchema = Schema.Struct({
  event_name: Schema.String.annotate({
    description: 'The name of the event that triggers the workflow.',
  }),
  event_type: Schema.Literal('track').annotate({
    description: "The type of event. Currently only 'track' is supported.",
  }),
  integration_source_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the integration source that emits the event.',
  }),
  trigger_parameters: Schema.optionalKey(TriggerParametersSchema),
  type: Schema.Literal('source_event').annotate({ description: 'The trigger event type.' }),
}).annotate({
  description:
    'A source event trigger that triggers the workflow when an event is received from an integration source. Read more in the [docs](https://docs.knock.app/integrations/sources/streams).',
  jsonSchemaExamples: [
    {
      event_name: 'user.signed_up',
      event_type: 'track',
      integration_source_id: '123e4567-e89b-12d3-a456-426614174000',
      trigger_parameters: { data: '{{ event.data }}', recipients: '[{{ event.userId }}]' },
      type: 'source_event',
    },
  ],
})

export type SourceEventTrigger = Schema.Schema.Type<typeof SourceEventTriggerSchema>

export const WorkflowTriggerEventsSchema = Schema.Union([
  (() => {
    const M0 = AudienceTriggerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('audience') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SourceEventTriggerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('source_event') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
  jsonSchemaExamples: [
    { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
  ],
})

export type WorkflowTriggerEvents = Schema.Schema.Type<typeof WorkflowTriggerEventsSchema>

export const ShowWorkflowResponseSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
  }),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the workflow was created. (read-only).' }),
  created_by: Schema.optionalKey(
    Schema.Union([MemberUserSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Information about the user who created the workflow. Only included in detailed views. (read-only).',
    }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the workflow was deleted. (read-only).' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the workflow exists. (read-only).',
  }),
  exit_criteria: Schema.optionalKey(ExitCriteriaSchema),
  key: Schema.String.annotate({
    description:
      'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the workflow. Must be at maximum 255 characters in length.',
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      is_commercial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the workflow is commercial. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
      override_preferences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'A map of workflow settings.' }),
  ),
  sha: Schema.String.annotate({ description: 'The SHA hash of the workflow data. (read-only).' }),
  steps: Schema.Array(WorkflowStepSchema).annotate({
    description: 'A list of workflow step objects in the workflow.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use tags to organize resources internally within your account. For example, by team or product area.',
    }),
  ),
  trigger_data_json_schema: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
    }),
  ),
  trigger_events: Schema.optionalKey(
    Schema.Array(WorkflowTriggerEventsSchema).annotate({
      description:
        'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    }),
  ),
  trigger_frequency: Schema.optionalKey(
    Schema.Literals([
      'every_trigger',
      'once_per_recipient',
      'once_per_recipient_per_tenant',
    ]).annotate({
      description:
        'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
      jsonSchemaExamples: ['every_trigger'],
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the workflow was last updated. (read-only).' }),
  updated_by: Schema.optionalKey(
    Schema.Union([MemberUserSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
    }),
  ),
  valid: Schema.Boolean.annotate({
    description: 'Whether the workflow and its steps are in a valid state. (read-only).',
  }),
}).annotate({
  description: 'A workflow object.',
  jsonSchemaExamples: [
    {
      active: false,
      categories: ['marketing', 'black-friday'],
      conditions: {
        all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
      },
      created_at: '2022-12-16T19:07:50.027113Z',
      created_by: { email: 'john@example.com', id: 'user_123', name: 'John Doe' },
      description: 'This is a dummy workflow for demo purposes.',
      environment: 'development',
      key: 'december-16-demo',
      name: 'december-16-demo',
      settings: { override_preferences: true },
      sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
      steps: [
        {
          channel_key: 'in-app-feed',
          description: 'Main in-app feed',
          name: 'In-app step',
          ref: 'in_app_feed_1',
          template: {
            action_url: '{{ vars.app_url }}',
            markdown_body: 'Hello **{{ recipient.name }}**',
          },
          type: 'channel',
        },
      ],
      trigger_data_json_schema: {
        properties: { name: { type: 'string' } },
        required: ['name'],
        type: 'object',
      },
      trigger_frequency: 'every_trigger',
      updated_at: '2023-02-08T22:15:19.846681Z',
      updated_by: { email: 'jane@example.com', id: 'user_456', name: 'Jane Smith' },
      valid: true,
    },
  ],
})

export type ShowWorkflowResponse = Schema.Schema.Type<typeof ShowWorkflowResponseSchema>

export const StaticAudienceRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'A description of the audience.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the audience.' }),
  type: Schema.Literal('static').annotate({
    description: 'The type of audience. Set to `static` for static audiences.',
  }),
}).annotate({
  description: 'Request body for creating/updating a static audience.',
  jsonSchemaExamples: [
    { description: 'Manually managed list of beta testers', name: 'Beta users', type: 'static' },
  ],
})

export type StaticAudienceRequest = Schema.Schema.Type<typeof StaticAudienceRequestSchema>

export const AudienceConditionSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
      jsonSchemaExamples: ['premium'],
    }),
  ),
  operator: Schema.Literals([
    'equal_to',
    'not_equal_to',
    'greater_than',
    'less_than',
    'greater_than_or_equal_to',
    'less_than_or_equal_to',
    'contains',
    'not_contains',
    'contains_all',
    'not_contains_all',
    'is_timestamp_before',
    'is_timestamp_on_or_after',
    'is_timestamp_between',
    'is_between',
    'empty',
    'not_empty',
    'exists',
    'not_exists',
    'is_timestamp',
    'is_timestamp_before_now',
    'is_timestamp_on_or_after_now',
    'is_audience_member',
    'is_not_audience_member',
  ]).annotate({
    description:
      "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
    jsonSchemaExamples: ['equal_to'],
  }),
  property: Schema.String.annotate({
    description:
      'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
    jsonSchemaExamples: ['recipient.plan'],
  }),
}).annotate({
  description: 'A condition to evaluate for audience membership.',
  jsonSchemaExamples: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
})

export type AudienceCondition = Schema.Schema.Type<typeof AudienceConditionSchema>

export const DynamicAudienceRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'A description of the audience.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the audience.' }),
  segments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        conditions: Schema.Array(AudienceConditionSchema)
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              'A list of conditions within this segment, joined by AND. At most 10 conditions.',
          }),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR. At most 10 segments.',
      }),
  ),
  type: Schema.Literal('dynamic').annotate({
    description: 'The type of audience. Set to `dynamic` for dynamic audiences.',
  }),
}).annotate({
  description: 'Request body for creating/updating a dynamic audience.',
  jsonSchemaExamples: [
    {
      description: 'Users on the premium plan',
      name: 'Premium users',
      segments: [
        { conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }] },
      ],
      type: 'dynamic',
    },
  ],
})

export type DynamicAudienceRequest = Schema.Schema.Type<typeof DynamicAudienceRequestSchema>

export const AudienceRequestSchema = Schema.Union([
  (() => {
    const M0 = StaticAudienceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DynamicAudienceRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dynamic') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'An audience object with attributes to create or update an audience. Use `type: static` for audiences with explicitly managed members, or `type: dynamic` for audiences with segment-based membership.',
  jsonSchemaExamples: [
    {
      description: 'Users on the premium plan',
      name: 'Premium users',
      segments: [
        { conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }] },
      ],
      type: 'dynamic',
    },
  ],
})

export type AudienceRequest = Schema.Schema.Type<typeof AudienceRequestSchema>

export const InlineIdentifyUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The email address to set on the user.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the user.' }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The display name to set on the user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
    jsonSchemaExamples: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
  })

export type InlineIdentifyUserRequest = Schema.Schema.Type<typeof InlineIdentifyUserRequestSchema>

export const WorkflowSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
  }),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the workflow was created. (read-only).' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the workflow was deleted. (read-only).' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the workflow exists. (read-only).',
  }),
  exit_criteria: Schema.optionalKey(ExitCriteriaSchema),
  key: Schema.String.annotate({
    description:
      'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the workflow. Must be at maximum 255 characters in length.',
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      is_commercial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the workflow is commercial. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
      override_preferences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'A map of workflow settings.' }),
  ),
  sha: Schema.String.annotate({ description: 'The SHA hash of the workflow data. (read-only).' }),
  steps: Schema.Array(WorkflowStepSchema).annotate({
    description: 'A list of workflow step objects in the workflow.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use tags to organize resources internally within your account. For example, by team or product area.',
    }),
  ),
  trigger_data_json_schema: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
    }),
  ),
  trigger_events: Schema.optionalKey(
    Schema.Array(WorkflowTriggerEventsSchema).annotate({
      description:
        'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    }),
  ),
  trigger_frequency: Schema.optionalKey(
    Schema.Literals([
      'every_trigger',
      'once_per_recipient',
      'once_per_recipient_per_tenant',
    ]).annotate({
      description:
        'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
      jsonSchemaExamples: ['every_trigger'],
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the workflow was last updated. (read-only).' }),
  valid: Schema.Boolean.annotate({
    description: 'Whether the workflow and its steps are in a valid state. (read-only).',
  }),
}).annotate({
  description:
    'A workflow object. Read more in the [docs](https://docs.knock.app/concepts/workflows).',
  jsonSchemaExamples: [
    {
      active: false,
      categories: ['marketing', 'black-friday'],
      conditions: {
        all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
      },
      created_at: '2022-12-16T19:07:50.027113Z',
      description: 'This is a dummy workflow for demo purposes.',
      environment: 'development',
      key: 'december-16-demo',
      name: 'december-16-demo',
      settings: { override_preferences: true },
      sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
      steps: [
        {
          channel_key: 'in-app-feed',
          channel_type: 'in_app_feed',
          description: 'Main in-app feed',
          name: 'In-app step',
          ref: 'in_app_feed_1',
          template: {
            action_url: '{{ data.onboarding_url }}',
            markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
          },
          type: 'channel',
        },
        { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
        {
          channel_key: 'postmark',
          channel_type: 'email',
          ref: 'email_1',
          template: {
            html_body:
              "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
            settings: { layout_key: 'default' },
            subject: 'Welcome to {{ vars.app_name }}!',
          },
          type: 'channel',
        },
      ],
      tags: ['onboarding', 'growth'],
      trigger_data_json_schema: {
        properties: { onboarding_url: { type: 'string' } },
        required: ['onboarding_url'],
        type: 'object',
      },
      trigger_events: [
        { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
      ],
      trigger_frequency: 'every_trigger',
      updated_at: '2023-02-08T22:15:19.846681Z',
      valid: true,
    },
  ],
})

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const WarehouseSyncChangeTrackingSchema = Schema.Struct({
  is_deleted_column: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
    }),
  ),
  last_modified_column: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
    }),
  ),
}).annotate({
  description: 'How the sync detects changed and deleted rows.',
  jsonSchemaExamples: [{ is_deleted_column: 'is_deleted', last_modified_column: 'updated_at' }],
})

export type WarehouseSyncChangeTracking = Schema.Schema.Type<
  typeof WarehouseSyncChangeTrackingSchema
>

export const WarehouseSyncMappingSchema = Schema.Struct({
  on_null: Schema.Literals(['set_null', 'preserve'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('set_null')))
    .annotate({
      description:
        'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
    }),
  source_column: Schema.String.annotate({
    description:
      'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
  }),
  target_field: Schema.String.annotate({ description: 'The Knock field to write the value to.' }),
}).annotate({
  description: 'Maps one column from the warehouse to one field in Knock.',
  jsonSchemaExamples: [{ on_null: 'set_null', source_column: 'email', target_field: 'email' }],
})

export type WarehouseSyncMapping = Schema.Schema.Type<typeof WarehouseSyncMappingSchema>

export const WarehouseSyncSourceSchema = Schema.Struct({
  mode: Schema.Literals(['relation', 'sql']).annotate({
    description: 'Whether the sync reads a table or view, or a SQL query.',
  }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the table or view. Required when `mode` is `relation`.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The SQL query to read. Required when `mode` is `sql`.',
    }),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The schema of the table or view. Required when `mode` is `relation`.',
    }),
  ),
}).annotate({
  description:
    'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
  jsonSchemaExamples: [
    { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
  ],
})

export type WarehouseSyncSource = Schema.Schema.Type<typeof WarehouseSyncSourceSchema>

export const WarehouseSyncTargetSchema = Schema.NullOr(
  Schema.Struct({
    audience_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The key of the static audience the rows become members of.',
      }),
    ),
    collection: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The object collection the rows are written to.',
      }),
    ),
  }),
).annotate({
  description:
    'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
  jsonSchemaExamples: [{ collection: 'projects' }],
})

export type WarehouseSyncTarget = Schema.Schema.Type<typeof WarehouseSyncTargetSchema>

export const WarehouseSyncSchema = Schema.Struct({
  change_tracking: Schema.optionalKey(WarehouseSyncChangeTrackingSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the sync was created. (read-only).' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the sync. Maximum of 280 characters allowed.',
    }),
  ),
  enabled: Schema.Boolean.annotate({ description: 'Whether the sync runs on its schedule.' }),
  environment: Schema.String.annotate({
    description: 'The slug of the environment the sync belongs to. (read-only).',
  }),
  frequency_minutes: Schema.Literals([10, 15, 60, 360, 720, 1440]).annotate({
    description: 'How often the sync runs, in minutes.',
  }),
  has_unpublished_changes: Schema.Boolean.annotate({
    description: "Whether the sync has a draft that hasn't been published.",
  }),
  key: Schema.String.annotate({ description: 'The unique key of the sync in its environment.' }),
  last_failure: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String.annotate({ description: 'What went wrong.' })),
        stage: Schema.optionalKey(
          Schema.Literals(['extract', 'load', 'apply']).annotate({
            description:
              'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
          }),
        ),
      }),
    ).annotate({ description: 'The last run failure, cleared when a run succeeds.' }),
  ),
  last_published_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the sync was last published.' }),
  ),
  mappings: Schema.Array(WarehouseSyncMappingSchema).annotate({
    description: 'How columns map to Knock fields.',
  }),
  name: Schema.String.annotate({
    description:
      'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
  }),
  primary_key_column: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The column that uniquely identifies each row.',
    }),
  ),
  publish_error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Why the last publish didn't go live, when it failed.",
    }),
  ),
  sha: Schema.String.annotate({
    description: "The SHA hash of the sync's definition. (read-only).",
  }),
  source: Schema.optionalKey(WarehouseSyncSourceSchema),
  status: Schema.Literals([
    'draft',
    'publishing',
    'delivery_failed',
    'paused',
    'needs_attention',
    'live',
  ]).annotate({ description: 'The status of the sync.' }),
  target: Schema.optionalKey(WarehouseSyncTargetSchema),
  target_type: Schema.Literals([
    'user',
    'tenant',
    'object',
    'static_audience_membership',
    'subscription',
  ]).annotate({ description: "What each row becomes in Knock. Can't change after creation." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the returned version was saved. (read-only).' }),
  version_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
  }),
  warehouse_key: Schema.String.annotate({
    description: "The key of the warehouse the sync reads from. Can't change after creation.",
  }),
}).annotate({
  description:
    'A warehouse sync reads rows from a warehouse on a schedule and writes them to Knock as users, tenants, objects, audience members, or subscriptions.',
  jsonSchemaExamples: [
    {
      change_tracking: { last_modified_column: 'updated_at' },
      created_at: '2026-10-01T12:00:00Z',
      description: 'Syncs users from the analytics warehouse',
      enabled: true,
      environment: 'development',
      frequency_minutes: 60,
      has_unpublished_changes: false,
      key: 'users',
      last_failure: null,
      last_published_at: '2026-11-01T12:00:00Z',
      mappings: [
        { on_null: 'set_null', source_column: 'id', target_field: 'id' },
        { on_null: 'set_null', source_column: 'email', target_field: 'email' },
        { on_null: 'preserve', source_column: 'name', target_field: 'name' },
      ],
      name: 'Users',
      primary_key_column: 'id',
      publish_error: null,
      sha: 'abc123def456',
      source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
      status: 'live',
      target: null,
      target_type: 'user',
      updated_at: '2026-11-01T12:00:00Z',
      version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
      warehouse_key: 'analytics',
    },
  ],
})

export type WarehouseSync = Schema.Schema.Type<typeof WarehouseSyncSchema>

export const GoalResourceAttachmentSchema = Schema.Struct({
  attribution_window_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(30),
  ).annotate({
    description:
      'The number of days after a message is sent in which a goal completion is attributed to it.',
  }),
  goal_key: Schema.String.annotate({ description: 'The key of the attached goal.' }),
  resource_key: Schema.String.annotate({
    description: 'The key of the workflow, guide, or broadcast.',
  }),
  resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']).annotate({
    description: 'The type of resource the goal is attached to.',
  }),
}).annotate({
  description:
    'A goal attached to a workflow, guide, or broadcast in one environment. An attachment goes live without a commit.',
  jsonSchemaExamples: [
    {
      attribution_window_days: 7,
      goal_key: 'trial-conversion',
      resource_key: 'trial-onboarding',
      resource_type: 'workflow',
    },
  ],
})

export type GoalResourceAttachment = Schema.Schema.Type<typeof GoalResourceAttachmentSchema>

export const VariableSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the variable.' }),
  ),
  environment_values: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
      description:
        'A map of environment slugs to their override values. Only present for project-scoped responses.',
    }),
  ),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the variable was created.' }),
  key: Schema.String.annotate({ description: 'The key of the variable.' }),
  type: Schema.Literals(['public', 'secret'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('public')))
    .annotate({ description: 'The type of the variable.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the variable was last updated.' }),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The default value of the variable. For secret variables, this is obfuscated.',
    }),
  ),
}).annotate({
  description: 'An environment variable object.',
  jsonSchemaExamples: [
    {
      description: 'This is a description of my variable.',
      environment_values: { development: 'dev_value', production: 'prod_value' },
      inserted_at: '2021-01-01T00:00:00Z',
      key: 'my_variable',
      type: 'public',
      updated_at: '2021-01-01T00:00:00Z',
      value: 'my_value',
    },
  ],
})

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const PaginatedVariableResponseSchema = Schema.Struct({
  entries: Schema.Array(VariableSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Variable. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          description: 'This is a description of my variable.',
          environment_values: { development: 'dev_value', production: 'prod_value' },
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my_variable',
          type: 'public',
          updated_at: '2021-01-01T00:00:00Z',
          value: 'my_value',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedVariableResponse = Schema.Schema.Type<typeof PaginatedVariableResponseSchema>

export const WarehouseSchema = Schema.Struct({
  connection_error: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
    }),
  ),
  connection_settings: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
    }),
  ),
  connection_status: Schema.Literals([
    'not_configured',
    'key_not_installed',
    'failed',
    'connecting',
    'untested',
    'connected',
  ]).annotate({ description: "The status of the warehouse's connection." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the warehouse was created.' }),
  key: Schema.String.annotate({ description: 'The unique key of the warehouse.' }),
  last_tested_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the connection was last tested.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the warehouse.' }),
  type: Schema.Literals(['redshift', 'snowflake', 'postgres', 'bigquery']).annotate({
    description: 'The type of data warehouse.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the warehouse was last updated.' }),
}).annotate({
  description:
    'A warehouse is one database in your data warehouse that Knock reads from. Warehouses belong to the project and are shared by every environment.',
  jsonSchemaExamples: [
    {
      connection_error: null,
      connection_settings: {
        database: 'ANALYTICS',
        host: 'acme.snowflakecomputing.com',
        port: 443,
        username: 'KNOCK',
      },
      connection_status: 'connected',
      created_at: '2026-10-01T12:00:00Z',
      key: 'analytics',
      last_tested_at: '2026-11-01T12:00:00Z',
      name: 'Analytics',
      type: 'snowflake',
      updated_at: '2026-11-01T12:00:00Z',
    },
  ],
})

export type Warehouse = Schema.Schema.Type<typeof WarehouseSchema>

export const DetachGoalResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the detach operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from detaching a goal.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type DetachGoalResponse = Schema.Schema.Type<typeof DetachGoalResponseSchema>

export const WrappedTranslationResponseSchema = Schema.Struct({
  translation: TranslationSchema,
}).annotate({
  description: 'Wraps the Translation response under the `translation` key.',
  jsonSchemaExamples: [
    {
      translation: {
        content: '{"hello":"Hello, world!"}',
        format: 'json',
        inserted_at: '2021-01-01T00:00:00Z',
        locale_code: 'en',
        namespace: 'my_app',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedTranslationResponse = Schema.Schema.Type<typeof WrappedTranslationResponseSchema>

export const WorkflowBranchStepBranchSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'A set of conditions to be evaluated for this branch.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the branch.',
      jsonSchemaExamples: ['The name of the branch.'],
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(WorkflowStepSchema).annotate({
      description: 'A list of steps that will be executed if the branch is chosen.',
    }),
  ),
  terminates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description: 'A branch in a branch step.',
  jsonSchemaExamples: [
    {
      conditions: {
        all: [{ argument: 'pro', operator: 'equal_to', variable: 'recipient.plan_type' }],
      },
      name: 'Pro plan',
      steps: [],
      terminates: false,
    },
  ],
})

export type WorkflowBranchStepBranch = Schema.Schema.Type<typeof WorkflowBranchStepBranchSchema>

export const WrappedEmailLayoutRequestRequestSchema = Schema.Struct({
  email_layout: EmailLayoutRequestSchema,
}).annotate({
  description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
  jsonSchemaExamples: [
    {
      email_layout: {
        branding_overrides: {
          dark_logo_url: 'https://cdn.example.com/logo-dark.png',
          dark_primary_color: '#1A1A2E',
          dark_primary_color_contrast: '#FFFFFF',
          primary_color: '#4F46E5',
          primary_color_contrast: '#FFFFFF',
        },
        footer_links: [{ text: 'Example', url: 'http://example.com' }],
        html_layout: '<html><body>Hello, world!</body></html>',
        name: 'Transactional',
        text_layout: 'Hello, world!',
      },
    },
  ],
})

export type WrappedEmailLayoutRequestRequest = Schema.Schema.Type<
  typeof WrappedEmailLayoutRequestRequestSchema
>

export const ChannelGroupRuleRequestSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
    }),
  ),
  channel_key: Schema.String.annotate({
    description: 'The key of the channel this rule applies to.',
  }),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The order index of this rule within the channel group.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'equal_to',
        'not_equal_to',
        'greater_than',
        'less_than',
        'greater_than_or_equal_to',
        'less_than_or_equal_to',
        'contains',
        'not_contains',
        'contains_all',
        'not_contains_all',
        'is_timestamp_before',
        'is_timestamp_on_or_after',
        'is_timestamp_between',
        'is_between',
        'empty',
        'not_empty',
        'exists',
        'not_exists',
        'is_timestamp',
        'is_timestamp_before_now',
        'is_timestamp_on_or_after_now',
        'is_audience_member',
        'is_not_audience_member',
        'is_in_random_cohort',
      ]),
    ).annotate({
      description:
        'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
      jsonSchemaExamples: ['equal_to'],
    }),
  ),
  rule_type: Schema.Literals(['if', 'unless', 'always']).annotate({
    description:
      'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
  }),
  variable: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
    }),
  ),
}).annotate({
  description: 'A rule that determines if a channel should be executed as part of a channel group.',
  jsonSchemaExamples: [{ channel_key: 'email-channel', index: 0, rule_type: 'always' }],
})

export type ChannelGroupRuleRequest = Schema.Schema.Type<typeof ChannelGroupRuleRequestSchema>

export const ChannelGroupRequestSchema = Schema.Struct({
  channel_rules: Schema.optionalKey(
    Schema.Array(ChannelGroupRuleRequestSchema).annotate({
      description: 'Rules for determining which channels should be used.',
    }),
  ),
  channel_type: Schema.Literals([
    'email',
    'in_app',
    'in_app_feed',
    'in_app_guide',
    'sms',
    'push',
    'chat',
    'http',
  ]).annotate({ description: 'The type of channels contained in this group.' }),
  name: Schema.String.annotate({ description: 'The human-readable name of the channel group.' }),
  operator: Schema.optionalKey(
    Schema.Literals(['any', 'all']).annotate({
      description:
        "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
    }),
  ),
  visible_in: Schema.optionalKey(
    Schema.Array(Schema.Literals(['workflow', 'broadcast'])).annotate({
      description:
        'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
    }),
  ),
}).annotate({
  description: 'A request to create or update a channel group.',
  jsonSchemaExamples: [
    {
      channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
      channel_type: 'push',
      name: 'Push Notification Group',
      operator: 'any',
    },
  ],
})

export type ChannelGroupRequest = Schema.Schema.Type<typeof ChannelGroupRequestSchema>

export const WrappedChannelGroupRequestRequestSchema = Schema.Struct({
  channel_group: ChannelGroupRequestSchema,
}).annotate({
  description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
  jsonSchemaExamples: [
    {
      channel_group: {
        channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
        channel_type: 'push',
        name: 'Push Notification Group',
        operator: 'any',
      },
    },
  ],
})

export type WrappedChannelGroupRequestRequest = Schema.Schema.Type<
  typeof WrappedChannelGroupRequestRequestSchema
>

export const StaticAudienceSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the audience was created.' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'A description of the audience.' }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the audience exists.',
  }),
  key: Schema.String.annotate({ description: 'The unique key of the audience.' }),
  name: Schema.String.annotate({ description: 'The name of the audience.' }),
  sha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The SHA hash of the audience data.' }),
  ),
  type: Schema.Literal('static').annotate({
    description: 'The type of audience. Always `static` for static audiences.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the audience was last updated.' }),
}).annotate({
  description: 'A static audience where members are explicitly added or removed via the API.',
  jsonSchemaExamples: [
    {
      created_at: '2024-01-15T10:30:00Z',
      description: 'Users participating in the beta program.',
      environment: 'development',
      key: 'beta-testers',
      name: 'Beta testers',
      sha: 'a1b2c3d4e5f6',
      type: 'static',
      updated_at: '2024-06-20T14:45:00Z',
    },
  ],
})

export type StaticAudience = Schema.Schema.Type<typeof StaticAudienceSchema>

export const DynamicAudienceSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the audience was created.' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'A description of the audience.' }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the audience exists.',
  }),
  key: Schema.String.annotate({ description: 'The unique key of the audience.' }),
  name: Schema.String.annotate({ description: 'The name of the audience.' }),
  segments: Schema.Array(
    Schema.Struct({
      conditions: Schema.Array(AudienceConditionSchema).annotate({
        description: 'A list of conditions within this segment, joined by AND.',
      }),
    }),
  ).annotate({
    description:
      'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
  }),
  sha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The SHA hash of the audience data.' }),
  ),
  type: Schema.Literal('dynamic').annotate({
    description: 'The type of audience. Always `dynamic` for dynamic audiences.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the audience was last updated.' }),
}).annotate({
  description:
    'A dynamic audience where membership is determined by segment conditions evaluated at runtime.',
  jsonSchemaExamples: [
    {
      created_at: '2024-01-15T10:30:00Z',
      description: 'Customers who signed up in the last 30 days.',
      environment: 'development',
      key: 'new-customers',
      name: 'New customers',
      segments: [
        {
          conditions: [
            { argument: '30_days_ago', operator: 'greater_than', property: 'recipient.created_at' },
          ],
        },
      ],
      sha: 'a1b2c3d4e5f6',
      type: 'dynamic',
      updated_at: '2024-06-20T14:45:00Z',
    },
  ],
})

export type DynamicAudience = Schema.Schema.Type<typeof DynamicAudienceSchema>

export const AudienceSchema = Schema.Union([
  (() => {
    const M0 = StaticAudienceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DynamicAudienceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dynamic') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'An audience defines a set of users that can be targeted for notifications. Can be either a `StaticAudience` (members explicitly added/removed) or a `DynamicAudience` (members determined by segment conditions).',
  jsonSchemaExamples: [
    {
      created_at: '2024-01-15T10:30:00Z',
      description: 'Customers who signed up in the last 30 days.',
      environment: 'development',
      key: 'new-customers',
      name: 'New customers',
      segments: [
        {
          conditions: [
            { argument: '30_days_ago', operator: 'greater_than', property: 'recipient.created_at' },
          ],
        },
      ],
      sha: 'a1b2c3d4e5f6',
      type: 'dynamic',
      updated_at: '2024-06-20T14:45:00Z',
    },
  ],
})

export type Audience = Schema.Schema.Type<typeof AudienceSchema>

export const PaginatedAudienceResponseSchema = Schema.Struct({
  entries: Schema.Array(AudienceSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Audience. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          created_at: '2024-01-15T10:30:00Z',
          description: 'Customers who signed up in the last 30 days.',
          environment: 'development',
          key: 'new-customers',
          name: 'New customers',
          segments: [
            {
              conditions: [
                {
                  argument: '30_days_ago',
                  operator: 'greater_than',
                  property: 'recipient.created_at',
                },
              ],
            },
          ],
          sha: 'a1b2c3d4e5f6',
          type: 'dynamic',
          updated_at: '2024-06-20T14:45:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedAudienceResponse = Schema.Schema.Type<typeof PaginatedAudienceResponseSchema>

export const RequestTemplateQueryParamsSchema = Schema.Union([
  Schema.String.annotate({
    description:
      'A template string that should resolve to a JSON object representing the query params.',
    jsonSchemaExamples: ['{{ data.request_query_params }}'],
  }),
  Schema.Array(
    Schema.Struct({
      key: Schema.String.annotate({
        description: 'The key of the query param.',
        jsonSchemaExamples: ['key'],
      }),
      value: Schema.String.annotate({
        description: 'The value of the query param.',
        jsonSchemaExamples: ['value'],
      }),
    }),
  ).annotate({
    description:
      'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
    jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
  }),
]).annotate({
  description:
    'The query params of the request. Can be a template string or a list of key-value pairs.',
  jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
})

export type RequestTemplateQueryParams = Schema.Schema.Type<typeof RequestTemplateQueryParamsSchema>

export const EnvironmentDefaultsPreferenceSetSchema = Schema.NullOr(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
      }),
    ),
    channel_types: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
      }),
    ),
    channels: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'A map of channel ID to a boolean or an object containing `conditions`.',
      }),
    ),
    commercial_subscribed: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Struct({})]).annotate({
        description:
          'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
      }),
    ),
    workflows: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
      }),
    ),
  }),
).annotate({
  description:
    'A preference set applied to every recipient in the environment unless the recipient overrides it. The `__persistence_strategy__` and `__strategy__` keys are not supported, because defaults are always replaced in full.',
  jsonSchemaExamples: [
    {
      categories: {
        marketing: false,
        transactional: { channel_types: { email: true, push: true } },
      },
      channel_types: { email: true, sms: false },
      workflows: { 'new-comment': { channel_types: { push: false } } },
    },
  ],
})

export type EnvironmentDefaultsPreferenceSet = Schema.Schema.Type<
  typeof EnvironmentDefaultsPreferenceSetSchema
>

export const WarehouseSyncRunSchema = Schema.Struct({
  ended_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the run ended.' }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String.annotate({ description: 'What went wrong.' })),
        stage: Schema.optionalKey(
          Schema.Literals(['extract', 'load', 'apply']).annotate({
            description: 'Where the run failed.',
          }),
        ),
      }),
    ).annotate({ description: 'Why the run failed.' }),
  ),
  id: Schema.String.annotate({ description: 'The ID of the run.' }),
  load_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
    }),
  ),
  records_errored: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many rows failed before reaching Knock.',
    }),
  ),
  records_processed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many changed rows were read from the warehouse.',
    }),
  ),
  rows_applied: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many rows were applied in Knock.',
    }),
  ),
  rows_failed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many rows failed to apply in Knock.',
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the run started.' }),
  ),
  status: Schema.Literals(['running', 'completed', 'completed_with_errors', 'failed']).annotate({
    description: 'The status of the run.',
  }),
  submitted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the run was queued.' }),
  ),
}).annotate({
  description:
    'One run of a warehouse sync: reading changed rows from the warehouse, then applying them in Knock.',
  jsonSchemaExamples: [
    {
      ended_at: '2026-11-01T12:02:30Z',
      error: null,
      id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
      load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
      records_errored: 0,
      records_processed: 1200,
      rows_applied: 1200,
      rows_failed: 0,
      started_at: '2026-11-01T12:00:05Z',
      status: 'completed',
      submitted_at: '2026-11-01T12:00:00Z',
    },
  ],
})

export type WarehouseSyncRun = Schema.Schema.Type<typeof WarehouseSyncRunSchema>

export const CloneGoalRequestSchema = Schema.Struct({
  environment: Schema.String.annotate({ description: 'The destination environment slug.' }),
  key: Schema.String.annotate({ description: 'The key for the cloned goal.' }),
  name: Schema.String.annotate({ description: 'The name for the cloned goal.' }),
}).annotate({
  description: 'The destination key, name, and environment for the cloned goal.',
  jsonSchemaExamples: [
    { environment: 'production', key: 'trial-conversion-copy', name: 'Trial Conversion Copy' },
  ],
})

export type CloneGoalRequest = Schema.Schema.Type<typeof CloneGoalRequestSchema>

export const WrappedCloneGoalRequestRequestSchema = Schema.Struct({
  clone: CloneGoalRequestSchema,
}).annotate({
  description: 'Wraps the CloneGoalRequest request under the clone key.',
  jsonSchemaExamples: [
    {
      clone: {
        environment: 'production',
        key: 'trial-conversion-copy',
        name: 'Trial Conversion Copy',
      },
    },
  ],
})

export type WrappedCloneGoalRequestRequest = Schema.Schema.Type<
  typeof WrappedCloneGoalRequestRequestSchema
>

export const CreateEnvironmentRequestSchema = Schema.Struct({
  hide_pii_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
  }),
  label_color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
  }),
  preceding_environment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
    }),
  ),
}).annotate({
  description: 'A request to create an environment.',
  jsonSchemaExamples: [
    {
      hide_pii_data: false,
      label_color: '#14B8A7',
      name: 'Staging',
      preceding_environment: 'development',
    },
  ],
})

export type CreateEnvironmentRequest = Schema.Schema.Type<typeof CreateEnvironmentRequestSchema>

export const WarehouseSyncRequestSchema = Schema.Struct({
  change_tracking: Schema.optionalKey(WarehouseSyncChangeTrackingSchema),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the sync. Maximum of 280 characters allowed.',
    }),
  ),
  mappings: Schema.optionalKey(
    Schema.Array(WarehouseSyncMappingSchema).annotate({
      description: 'How columns map to Knock fields.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
    }),
  ),
  primary_key_column: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The column that uniquely identifies each row.',
    }),
  ),
  source: Schema.optionalKey(WarehouseSyncSourceSchema),
  target: Schema.optionalKey(WarehouseSyncTargetSchema),
  target_type: Schema.optionalKey(
    Schema.Literals([
      'user',
      'tenant',
      'object',
      'static_audience_membership',
      'subscription',
    ]).annotate({ description: "What each row becomes in Knock. Can't change after creation." }),
  ),
  version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
    }),
  ),
  warehouse_key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The key of the warehouse the sync reads from. Can't change after creation.",
    }),
  ),
}).annotate({
  description:
    "A warehouse sync payload for upsert or validate. Fields left out keep their current values. `warehouse_key`, `target_type`, and `target` are required to create a sync and can't change after. Change `enabled` and `frequency_minutes` with the settings endpoint.",
  jsonSchemaExamples: [
    {
      change_tracking: { last_modified_column: 'updated_at' },
      mappings: [
        { on_null: 'set_null', source_column: 'id', target_field: 'id' },
        { on_null: 'set_null', source_column: 'email', target_field: 'email' },
      ],
      name: 'Users',
      primary_key_column: 'id',
      source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
      target_type: 'user',
      warehouse_key: 'analytics',
    },
  ],
})

export type WarehouseSyncRequest = Schema.Schema.Type<typeof WarehouseSyncRequestSchema>

export const WrappedWarehouseSyncRequestResponseSchema = Schema.Struct({
  warehouse_sync: WarehouseSyncRequestSchema,
}).annotate({
  description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
  jsonSchemaExamples: [
    {
      warehouse_sync: {
        change_tracking: { last_modified_column: 'updated_at' },
        mappings: [
          { on_null: 'set_null', source_column: 'id', target_field: 'id' },
          { on_null: 'set_null', source_column: 'email', target_field: 'email' },
        ],
        name: 'Users',
        primary_key_column: 'id',
        source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
        target_type: 'user',
        warehouse_key: 'analytics',
      },
    },
  ],
})

export type WrappedWarehouseSyncRequestResponse = Schema.Schema.Type<
  typeof WrappedWarehouseSyncRequestResponseSchema
>

export const BroadcastSchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the broadcast was archived.' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of categories that the broadcast belongs to.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the broadcast was created. (read-only).' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the broadcast exists. (read-only).',
  }),
  key: Schema.String.annotate({
    description:
      'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
  }),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the broadcast is scheduled to be sent.' }),
  ),
  sent_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the broadcast was sent. (read-only).' }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      is_commercial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the broadcast is commercial. Defaults to true.',
          jsonSchemaExamples: [true],
        }),
      ),
      override_preferences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'A map of broadcast settings.' }),
  ),
  sha: Schema.String.annotate({ description: 'The SHA hash of the workflow data. (read-only).' }),
  status: Schema.Literals(['draft', 'scheduled', 'sent']).annotate({
    description: 'The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.',
  }),
  steps: Schema.Array(
    Schema.Union([
      WorkflowWebhookStepSchema,
      WorkflowInAppFeedStepSchema,
      WorkflowInAppGuideStepSchema,
      WorkflowChatStepSchema,
      WorkflowSmsStepSchema,
      WorkflowPushStepSchema,
      WorkflowEmailStepSchema,
      WorkflowBranchStepSchema,
      WorkflowDelayStepSchema,
      WorkflowRandomCohortStepSchema,
    ]).annotate({
      description:
        'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
    }),
  ).annotate({
    description:
      'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
    }),
  ),
  target_audience_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the audience to target for this broadcast.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the broadcast was last updated. (read-only).' }),
  valid: Schema.Boolean.annotate({
    description: 'Whether the broadcast and its steps are in a valid state. (read-only).',
  }),
}).annotate({
  description: 'A broadcast object.',
  jsonSchemaExamples: [
    {
      categories: ['marketing', 'promotions'],
      created_at: '2022-12-16T19:07:50.027113Z',
      description: 'Holiday promotion broadcast for December',
      environment: 'development',
      key: 'december-promotion',
      name: 'December Promotion',
      scheduled_at: null,
      sent_at: null,
      settings: { is_commercial: true, override_preferences: false },
      sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
      status: 'draft',
      steps: [
        {
          channel_key: 'in-app-feed',
          description: 'Main in-app feed',
          name: 'In-app step',
          ref: 'in_app_feed_1',
          template: {
            action_url: '{{ vars.app_url }}',
            markdown_body: 'Hello **{{ recipient.name }}**',
          },
          type: 'channel',
        },
      ],
      tags: ['in-review'],
      target_audience_key: 'premium-users',
      updated_at: '2023-02-08T22:15:19.846681Z',
      valid: true,
    },
  ],
})

export type Broadcast = Schema.Schema.Type<typeof BroadcastSchema>

export const PaginatedBroadcastResponseSchema = Schema.Struct({
  entries: Schema.Array(BroadcastSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Broadcast. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedBroadcastResponse = Schema.Schema.Type<typeof PaginatedBroadcastResponseSchema>

export const EmailLayoutSchema = Schema.Struct({
  branding_overrides: Schema.optionalKey(BrandingOverridesSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the email layout was created.' }),
  environment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The environment of the email layout.' }),
  ),
  footer_links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        text: Schema.String.annotate({ description: 'The text to display as the link.' }),
        url: Schema.String.annotate({ description: 'The URL to link to.' }),
      }),
    ).annotate({
      description: 'A list of one or more items to show in the footer of the email layout.',
    }),
  ),
  html_layout: Schema.String.annotate({
    description: 'The complete HTML or MJML content of the email layout.',
  }),
  is_mjml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
    }),
  ),
  key: Schema.String.annotate({ description: 'The unique key for this email layout.' }),
  name: Schema.String.annotate({ description: 'The human-readable name of this email layout.' }),
  sha: Schema.String.annotate({ description: 'The SHA of the email layout.' }),
  text_layout: Schema.String.annotate({
    description: 'The complete plaintext content of the email layout.',
  }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the email layout was last updated.' }),
  ),
}).annotate({
  description: 'A versioned email layout used within an environment.',
  jsonSchemaExamples: [
    {
      branding_overrides: {
        dark_logo_url: 'https://cdn.example.com/logo-dark.png',
        dark_primary_color: '#1A1A2E',
        dark_primary_color_contrast: '#FFFFFF',
        primary_color: '#4F46E5',
        primary_color_contrast: '#FFFFFF',
      },
      created_at: '2021-01-01T00:00:00Z',
      environment: 'development',
      footer_links: [{ text: 'Example', url: 'http://example.com' }],
      html_layout: '<html><body>Hello, world!</body></html>',
      key: 'transactional',
      name: 'Transactional',
      sha: '1234567890',
      text_layout: 'Hello, world!',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type EmailLayout = Schema.Schema.Type<typeof EmailLayoutSchema>

export const PaginatedEmailLayoutResponseSchema = Schema.Struct({
  entries: Schema.Array(EmailLayoutSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of EmailLayout. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          branding_overrides: {
            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
            dark_primary_color: '#1A1A2E',
            dark_primary_color_contrast: '#FFFFFF',
            primary_color: '#4F46E5',
            primary_color_contrast: '#FFFFFF',
          },
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          footer_links: [{ text: 'Example', url: 'http://example.com' }],
          html_layout: '<html><body>Hello, world!</body></html>',
          key: 'transactional',
          name: 'Transactional',
          sha: '1234567890',
          text_layout: 'Hello, world!',
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedEmailLayoutResponse = Schema.Schema.Type<
  typeof PaginatedEmailLayoutResponseSchema
>

export const WrappedBroadcastResponseSchema = Schema.Struct({
  broadcast: BroadcastSchema,
}).annotate({
  description: 'Wraps the Broadcast response under the `broadcast` key.',
  jsonSchemaExamples: [
    {
      broadcast: {
        categories: ['marketing', 'promotions'],
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'Holiday promotion broadcast for December',
        environment: 'development',
        key: 'december-promotion',
        name: 'December Promotion',
        scheduled_at: null,
        sent_at: null,
        settings: { is_commercial: true, override_preferences: false },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        status: 'draft',
        steps: [
          {
            channel_key: 'in-app-feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        tags: ['in-review'],
        target_audience_key: 'premium-users',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    },
  ],
})

export type WrappedBroadcastResponse = Schema.Schema.Type<typeof WrappedBroadcastResponseSchema>

export const RunWorkflowResponseSchema = Schema.Struct({
  workflow_run_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the workflow run.',
  }),
}).annotate({
  description: 'A response to a run workflow request.',
  jsonSchemaExamples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
})

export type RunWorkflowResponse = Schema.Schema.Type<typeof RunWorkflowResponseSchema>

export const ChannelEnvironmentSettingsSchema = Schema.Struct({
  channel_settings: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for these environment settings.',
  }),
  is_sandbox: Schema.Boolean.annotate({
    description:
      'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
  }),
  is_valid: Schema.Boolean.annotate({
    description:
      'Whether the channel configuration is valid and ready to send messages in this environment.',
  }),
  provider_settings: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
    }),
  ),
}).annotate({
  description: 'Environment-specific settings for a channel.',
  jsonSchemaExamples: [
    {
      channel_settings: { from_address: 'hello@example.com', from_name: 'Example Inc' },
      id: '550e8400-e29b-41d4-a716-446655440001',
      is_sandbox: false,
      is_valid: true,
      provider_settings: {
        api_key: '{{ vars.sendgrid_api_key }}',
        check_delivery_status: true,
        link_tracking: true,
        open_tracking: true,
      },
    },
  ],
})

export type ChannelEnvironmentSettings = Schema.Schema.Type<typeof ChannelEnvironmentSettingsSchema>

export const ChannelSchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the channel was deleted.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the channel was created.' }),
  custom_icon_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Optional description of the channel's purpose or usage.",
    }),
  ),
  environment_settings: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, ChannelEnvironmentSettingsSchema)).annotate({
      description:
        "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier for the channel.' }),
  key: Schema.String.annotate({
    description: 'Unique identifier for the channel within a project (immutable once created).',
  }),
  name: Schema.String.annotate({ description: 'The human-readable name of the channel.' }),
  provider: Schema.String.annotate({
    description:
      'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
  }),
  type: Schema.Literals([
    'email',
    'in_app',
    'in_app_feed',
    'in_app_guide',
    'sms',
    'push',
    'chat',
    'http',
  ]).annotate({
    description: 'The type of channel, determining what kind of messages it can send.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the channel was last updated.' }),
  visible_in: Schema.optionalKey(
    Schema.Array(Schema.Literals(['workflow', 'broadcast'])).annotate({
      description:
        'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
    }),
  ),
}).annotate({
  description: 'A configured channel, which is a way to route messages to a provider.',
  jsonSchemaExamples: [
    {
      archived_at: null,
      created_at: '2021-01-01T00:00:00Z',
      custom_icon_url: null,
      id: '01234567-89ab-cdef-0123-456789abcdef',
      key: 'my-sendgrid-channel',
      name: 'My Sendgrid Channel',
      provider: 'sendgrid',
      type: 'email',
      updated_at: '2021-01-01T00:00:00Z',
      visible_in: ['workflow', 'broadcast'],
    },
  ],
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelGroupRuleSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
    }),
  ),
  channel: ChannelSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the rule was created.' }),
  index: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order index of this rule within the channel group.',
  }),
  operator: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'equal_to',
        'not_equal_to',
        'greater_than',
        'less_than',
        'greater_than_or_equal_to',
        'less_than_or_equal_to',
        'contains',
        'not_contains',
        'contains_all',
        'not_contains_all',
        'is_timestamp_before',
        'is_timestamp_on_or_after',
        'is_timestamp_between',
        'is_between',
        'empty',
        'not_empty',
        'exists',
        'not_exists',
        'is_timestamp',
        'is_timestamp_before_now',
        'is_timestamp_on_or_after_now',
        'is_audience_member',
        'is_not_audience_member',
        'is_in_random_cohort',
      ]),
    ).annotate({
      description:
        'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
      jsonSchemaExamples: ['equal_to'],
    }),
  ),
  rule_type: Schema.Literals(['if', 'unless', 'always']).annotate({
    description:
      'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the rule was last updated.' }),
  variable: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
    }),
  ),
}).annotate({
  description: 'A rule that determines if a channel should be executed as part of a channel group.',
  jsonSchemaExamples: [
    {
      channel: {
        archived_at: null,
        created_at: '2021-01-01T00:00:00Z',
        custom_icon_url: null,
        id: '01234567-89ab-cdef-0123-456789abcdef',
        key: 'my-sendgrid-channel',
        name: 'My Sendgrid Channel',
        provider: 'sendgrid',
        type: 'email',
        updated_at: '2021-01-01T00:00:00Z',
        visible_in: ['workflow', 'broadcast'],
      },
      created_at: '2021-01-01T00:00:00Z',
      index: 0,
      rule_type: 'always',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type ChannelGroupRule = Schema.Schema.Type<typeof ChannelGroupRuleSchema>

export const WrappedAudienceResponseSchema = Schema.Struct({ audience: AudienceSchema }).annotate({
  description: 'Wraps the Audience response under the `audience` key.',
  jsonSchemaExamples: [
    {
      audience: {
        created_at: '2024-01-15T10:30:00Z',
        description: 'Customers who signed up in the last 30 days.',
        environment: 'development',
        key: 'new-customers',
        name: 'New customers',
        segments: [
          {
            conditions: [
              {
                argument: '30_days_ago',
                operator: 'greater_than',
                property: 'recipient.created_at',
              },
            ],
          },
        ],
        sha: 'a1b2c3d4e5f6',
        type: 'dynamic',
        updated_at: '2024-06-20T14:45:00Z',
      },
    },
  ],
})

export type WrappedAudienceResponse = Schema.Schema.Type<typeof WrappedAudienceResponseSchema>

export const ArchiveWebhookResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a webhook.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveWebhookResponse = Schema.Schema.Type<typeof ArchiveWebhookResponseSchema>

export const CommitSchema = Schema.Struct({
  author: Schema.Struct({
    email: Schema.String.annotate({ description: 'The email address of the commit author.' }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The name of the commit author.' }),
    ),
  }).annotate({
    description: 'The author of the commit.',
    jsonSchemaExamples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
  }),
  commit_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The optional message about the commit.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the commit was created.' }),
  environment: Schema.String.annotate({
    description: 'The environment of the commit.',
    jsonSchemaExamples: ['development'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the commit.',
  }),
  promote_group_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
  }),
  promoted_from_commit_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
  }),
  resource: Schema.Struct({
    identifier: Schema.String.annotate({ description: 'The unique identifier for the resource.' }),
    metadata: Schema.optionalKey(
      Schema.NullOr(Schema.Union([TranslationCommitResourceMetadataSchema])).annotate({
        description:
          'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
      }),
    ),
    type: Schema.Literals([
      'audience',
      'email_layout',
      'guide',
      'message_type',
      'partial',
      'reusable_request',
      'translation',
      'workflow',
    ]).annotate({
      description: 'The type of the resource object.',
      jsonSchemaExamples: ['workflow'],
    }),
  }).annotate({
    description: 'The resource object associated with the commit.',
    jsonSchemaExamples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
  }),
}).annotate({
  description: 'A commit is a change to a resource within an environment, made by an author.',
  jsonSchemaExamples: [
    {
      author: { email: 'john.doe@example.com', name: 'John Doe' },
      commit_message: 'This is a commit message',
      created_at: '2021-01-01T00:00:00Z',
      environment: 'development',
      id: '123e4567-e89b-12d3-a456-426614174000',
      promote_group_id: null,
      promoted_from_commit_id: null,
      resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
    },
  ],
})

export type Commit = Schema.Schema.Type<typeof CommitSchema>

export const RevertCommitResponseSchema = Schema.Struct({ commit: CommitSchema }).annotate({
  description: 'The response from reverting a commit, with the new commit under `commit`.',
  jsonSchemaExamples: [
    {
      commit: {
        author: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_message: 'This is a commit message',
        created_at: '2021-01-01T00:00:00Z',
        environment: 'development',
        id: '123e4567-e89b-12d3-a456-426614174000',
        promote_group_id: null,
        promoted_from_commit_id: null,
        resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
      },
    },
  ],
})

export type RevertCommitResponse = Schema.Schema.Type<typeof RevertCommitResponseSchema>

export const PreviewPartialResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The rendered partial content. Present when result is `success`.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The partial field that caused the error, if available.',
            }),
          ),
          message: Schema.String.annotate({
            description: 'A human-readable description of the error.',
          }),
        }),
      ),
    ).annotate({
      description: 'A list of errors encountered during rendering. Present when result is `error`.',
    }),
  ),
  result: Schema.Literals(['success', 'error']).annotate({
    description: 'The result of the preview.',
  }),
  type: Schema.Literals(['html', 'text', 'json', 'markdown']).annotate({
    description: 'The partial type that was rendered.',
  }),
}).annotate({
  description: 'A response to a partial preview request.',
  jsonSchemaExamples: [{ content: '<p>Hello, Jane!</p>', result: 'success', type: 'html' }],
})

export type PreviewPartialResponse = Schema.Schema.Type<typeof PreviewPartialResponseSchema>

export const ItemSchemaPropertySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the property.' }),
  ),
  item_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The referenced item type when the property stores an item reference.',
    }),
  ),
  key: Schema.String.annotate({ description: 'The property key.' }),
  preview_text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The property preview text.' }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primitive or referenced item type for the property.',
    }),
  ),
  visible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the property is visible in the schema management UI.',
    }),
  ),
}).annotate({
  description: 'A property definition within an item schema.',
  jsonSchemaExamples: [
    {
      description: "The user's current billing plan.",
      item_type: null,
      key: 'plan',
      preview_text: 'Enterprise',
      type: 'string',
      visible: true,
    },
  ],
})

export type ItemSchemaProperty = Schema.Schema.Type<typeof ItemSchemaPropertySchema>

export const ItemSchemaSchema = Schema.Struct({
  item_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The object collection key. Only present for object schemas.',
    }),
  ),
  item_type: Schema.Literals(['user', 'tenant', 'object']).annotate({
    description: 'The item type the schema applies to.',
  }),
  properties: Schema.Array(ItemSchemaPropertySchema).annotate({
    description: 'The managed properties for the schema.',
  }),
}).annotate({
  description: 'A managed schema configuration for users, tenants, or objects.',
  jsonSchemaExamples: [
    {
      item_id: 'accounts',
      item_type: 'object',
      properties: [
        {
          description: "The user's current billing plan.",
          item_type: null,
          key: 'plan',
          preview_text: 'Enterprise',
          type: 'string',
          visible: true,
        },
      ],
    },
  ],
})

export type ItemSchema = Schema.Schema.Type<typeof ItemSchemaSchema>

export const PaginatedWarehouseSyncRunResponseSchema = Schema.Struct({
  entries: Schema.Array(WarehouseSyncRunSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          ended_at: '2026-11-01T12:02:30Z',
          error: null,
          id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
          load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
          records_errored: 0,
          records_processed: 1200,
          rows_applied: 1200,
          rows_failed: 0,
          started_at: '2026-11-01T12:00:05Z',
          status: 'completed',
          submitted_at: '2026-11-01T12:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedWarehouseSyncRunResponse = Schema.Schema.Type<
  typeof PaginatedWarehouseSyncRunResponseSchema
>

export const BroadcastSendRequestSchema = Schema.Struct({
  send_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
      jsonSchemaExamples: ['2024-03-20T10:00:00Z'],
    }),
  ),
}).annotate({
  description: 'A request to send or schedule a broadcast.',
  jsonSchemaExamples: [{ send_at: '2024-03-20T10:00:00Z' }],
})

export type BroadcastSendRequest = Schema.Schema.Type<typeof BroadcastSendRequestSchema>

export const PaginatedWebhookResponseSchema = Schema.Struct({
  entries: Schema.Array(WebhookSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Webhook. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          active: true,
          created_at: '2021-01-01T00:00:00Z',
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          id: '01234567-89ab-cdef-0123-456789abcdef',
          updated_at: '2021-01-01T00:00:00Z',
          url: 'https://example.com/webhooks',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedWebhookResponse = Schema.Schema.Type<typeof PaginatedWebhookResponseSchema>

export const TagSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional hex color for the tag (e.g. #3B82F6).',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the tag was created.' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional description of the tag.' }),
  ),
  name: Schema.String.annotate({ description: 'The unique name of the tag within a project.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the tag was last updated.' }),
}).annotate({
  description: "A named tag in a project's resource-tag catalog.",
  jsonSchemaExamples: [
    {
      color: '#3B82F6',
      created_at: '2021-01-01T00:00:00Z',
      description: 'Billing-related workflows',
      name: 'billing',
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const WarehouseSyncSettingsRequestSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the sync runs on its schedule.' }),
  ),
  frequency_minutes: Schema.optionalKey(
    Schema.Literals([10, 15, 60, 360, 720, 1440]).annotate({
      description: 'How often the sync runs, in minutes.',
    }),
  ),
}).annotate({
  description:
    "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
  jsonSchemaExamples: [{ enabled: false, frequency_minutes: 1440 }],
})

export type WarehouseSyncSettingsRequest = Schema.Schema.Type<
  typeof WarehouseSyncSettingsRequestSchema
>

export const WrappedGuideRequestRequestSchema = Schema.Struct({
  guide: GuideRequestSchema,
}).annotate({
  description: 'Wraps the GuideRequest request under the guide key.',
  jsonSchemaExamples: [
    {
      guide: {
        activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
        channel_key: 'in-app-guide',
        description: 'A guide to help users get started with the application',
        name: 'Getting Started Guide',
        steps: [
          {
            name: 'Welcome to the App',
            ref: 'welcome-step',
            schema_key: 'tooltip',
            schema_semver: '1.0.0',
            schema_variant_key: 'default',
            values: { text_field: 'value' },
          },
        ],
        target_property_conditions: {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
      },
    },
  ],
})

export type WrappedGuideRequestRequest = Schema.Schema.Type<typeof WrappedGuideRequestRequestSchema>

export const AuditLogActorSchema = Schema.NullOr(
  Schema.Struct({
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier for the user.',
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The name of the user.' }),
    ),
  }),
).annotate({
  description: 'The Knock user who performed the action.',
  jsonSchemaExamples: [
    { email: 'ada@example.com', id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c', name: 'Ada Lovelace' },
  ],
})

export type AuditLogActor = Schema.Schema.Type<typeof AuditLogActorSchema>

export const BranchSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the branch was created.' }),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the branch was deleted.' }),
  ),
  last_commit_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of the most-recent commit in the branch.' }),
  ),
  slug: Schema.String.annotate({
    description: 'A unique slug for the branch. Cannot exceed 255 characters.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the branch was last updated.' }),
}).annotate({
  description: 'A branch object.',
  jsonSchemaExamples: [
    {
      created_at: '2022-10-31T19:59:03Z',
      deleted_at: null,
      last_commit_at: '2022-10-31T19:59:03Z',
      slug: 'feature-branch',
      updated_at: '2022-10-31T19:59:03Z',
    },
  ],
})

export type Branch = Schema.Schema.Type<typeof BranchSchema>

export const BroadcastRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of categories that the broadcast belongs to.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  name: Schema.String.annotate({
    description: 'A name for the broadcast. Must be at maximum 255 characters in length.',
  }),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the broadcast is scheduled to be sent.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      is_commercial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the broadcast is commercial. Defaults to true.',
          jsonSchemaExamples: [true],
        }),
      ),
      override_preferences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'A map of broadcast settings.' }),
  ),
  steps: Schema.Array(
    Schema.Union([
      WorkflowWebhookStepSchema,
      WorkflowInAppFeedStepSchema,
      WorkflowInAppGuideStepSchema,
      WorkflowChatStepSchema,
      WorkflowSmsStepSchema,
      WorkflowPushStepSchema,
      WorkflowEmailStepSchema,
      WorkflowBranchStepSchema,
      WorkflowDelayStepSchema,
      WorkflowRandomCohortStepSchema,
    ]).annotate({
      description:
        'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
    }),
  ).annotate({
    description:
      'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
    }),
  ),
  target_audience_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the audience to target for this broadcast.',
    }),
  ),
}).annotate({
  description: 'A broadcast request for upserting a broadcast.',
  jsonSchemaExamples: [
    {
      categories: ['announcement'],
      description: 'A broadcast to all users',
      name: 'My Broadcast',
      settings: { is_commercial: true, override_preferences: false },
      steps: [
        {
          channel_key: 'in-app-feed',
          name: 'Channel 1',
          ref: 'channel_1',
          template: {
            action_url: '{{ vars.app_url }}',
            markdown_body: 'Hello **{{ recipient.name }}**',
          },
          type: 'channel',
        },
      ],
      tags: ['in-review'],
      target_audience_key: 'all-users',
    },
  ],
})

export type BroadcastRequest = Schema.Schema.Type<typeof BroadcastRequestSchema>

export const WrappedBroadcastRequestRequestSchema = Schema.Struct({
  broadcast: BroadcastRequestSchema,
}).annotate({
  description: 'Wraps the BroadcastRequest request under the broadcast key.',
  jsonSchemaExamples: [
    {
      broadcast: {
        categories: ['announcement'],
        description: 'A broadcast to all users',
        name: 'My Broadcast',
        settings: { is_commercial: true, override_preferences: false },
        steps: [
          {
            channel_key: 'in-app-feed',
            name: 'Channel 1',
            ref: 'channel_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        tags: ['in-review'],
        target_audience_key: 'all-users',
      },
    },
  ],
})

export type WrappedBroadcastRequestRequest = Schema.Schema.Type<
  typeof WrappedBroadcastRequestRequestSchema
>

export const SourceProviderResponseSchema = Schema.Struct({
  default_action_mappings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        action_parameters: Schema.Unknown.annotate({
          description: 'Action-specific data paths and options.',
        }),
        action_type: Schema.Literals([
          'workflows_trigger',
          'users_identify',
          'users_delete',
          'objects_set',
          'objects_delete',
          'objects_subscribe',
          'objects_unsubscribe',
          'tenants_set',
          'tenants_delete',
          'audiences_add_member',
          'audiences_remove_member',
        ]).annotate({
          description: 'The action performed when the mapping matches a source event.',
        }),
        event_type: Schema.String.annotate({ description: 'Event type to match.' }),
      }),
    ).annotate({
      description:
        'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
    }),
  ),
  default_settings: Schema.Struct({
    enforce_verification: Schema.Boolean.annotate({
      description: 'Whether the source should enforce webhook verification.',
    }),
    event_type_path: Schema.String.annotate({
      description: 'Path to find the event type from the data.',
    }),
    idempotency_key_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Path to find the idempotency key from the data.',
      }),
    ),
    preprocessing_script: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.Struct({
            language: Schema.Literal('javascript').annotate({ description: 'Script language.' }),
            source: Schema.String.annotate({ description: 'Verification script source code.' }),
          }),
        ]),
      ).annotate({
        description:
          'Verification script source code. Only present when `include` contains `preprocessing_script`.',
      }),
    ),
    timestamp_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Path to find the timestamp from the data.',
      }),
    ),
  }).annotate({ description: 'Default source settings for this provider.' }),
  example_payloads: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.Array(
            Schema.Struct({
              body: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ description: 'Example payload body.' }),
              ),
              headers: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ description: 'Example payload headers.' }),
              ),
            }),
          ),
        ).annotate({ description: 'Example payloads keyed by event type.' }),
      ]),
    ).annotate({
      description:
        'Example payloads keyed by event type. Only present when `include` contains `example_payloads`.',
    }),
  ),
  key: Schema.String.annotate({ description: 'Provider key.' }),
  provider: Schema.Struct({
    branding: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.Struct({
            colors: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.Struct({
                    primary: Schema.String.annotate({ description: 'Primary brand color.' }),
                    secondary: Schema.String.annotate({ description: 'Secondary brand color.' }),
                  }),
                ]),
              ),
            ),
            icon_image: Schema.String.annotate({ description: 'Provider icon image URL or path.' }),
            wordmark_images: Schema.Struct({
              dark: Schema.String.annotate({
                description: 'Wordmark image URL or path for dark backgrounds.',
              }),
              light: Schema.String.annotate({
                description: 'Wordmark image URL or path for light backgrounds.',
              }),
            }),
          }),
        ]),
      ).annotate({
        description: 'Provider branding assets. Only present when `include` contains `branding`.',
      }),
    ),
    categories: Schema.Array(
      Schema.Literals([
        'Billing',
        'Infrastructure',
        'Analytics',
        'CRM',
        'Ecommerce',
        'Communications',
        'Identity',
      ]),
    ).annotate({ description: 'Provider categories for filtering and grouping.' }),
    description: Schema.String.annotate({ description: 'Provider display description.' }),
    knock_tutorial_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Knock tutorial URL for setting up the provider.',
      }),
    ),
    name: Schema.String.annotate({ description: 'Provider display name.' }),
    webhook_config_deep_link: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Provider webhook configuration URL.' }),
    ),
    webhook_docs_url: Schema.String.annotate({
      description: 'Provider webhook documentation URL.',
    }),
    website_url: Schema.NullOr(Schema.String).annotate({ description: 'Provider website URL.' }),
  }).annotate({ description: 'Provider display metadata.' }),
  static_fields: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
    }),
  ),
  version: Schema.String.annotate({ description: 'Provider version.' }),
}).annotate({
  description: 'A source provider available for creating sources.',
  jsonSchemaExamples: [
    {
      default_settings: {
        enforce_verification: false,
        event_type_path: 'body.event',
        idempotency_key_path: 'body.messageId',
        timestamp_path: 'body.timestamp',
      },
      key: 'segment',
      provider: {
        categories: ['Analytics'],
        description: 'Receive customer events from Segment.',
        name: 'Segment',
        webhook_docs_url: 'https://segment.com/docs/connections/destinations/catalog/webhooks',
        website_url: 'https://segment.com',
      },
      version: '1.0.0',
    },
  ],
})

export type SourceProviderResponse = Schema.Schema.Type<typeof SourceProviderResponseSchema>

export const RequestTemplateHeadersArraySchema = Schema.Array(
  Schema.Struct({
    key: Schema.String.annotate({
      description: 'The key of the header.',
      jsonSchemaExamples: ['X-API-Key'],
    }),
    value: Schema.String.annotate({
      description: 'The value of the header.',
      jsonSchemaExamples: ['1234567890'],
    }),
  }),
).annotate({
  description:
    'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
  jsonSchemaExamples: [[{ key: 'X-API-Key', value: '1234567890' }]],
})

export type RequestTemplateHeadersArray = Schema.Schema.Type<
  typeof RequestTemplateHeadersArraySchema
>

export const PaginatedTranslationResponseSchema = Schema.Struct({
  entries: Schema.Array(TranslationSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Translation. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          content: '{"hello":"Hello, world!"}',
          format: 'json',
          inserted_at: '2021-01-01T00:00:00Z',
          locale_code: 'en',
          namespace: 'my_app',
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedTranslationResponse = Schema.Schema.Type<
  typeof PaginatedTranslationResponseSchema
>

export const PaginatedBranchResponseSchema = Schema.Struct({
  entries: Schema.Array(BranchSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Branch. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          created_at: '2022-10-31T19:59:03Z',
          deleted_at: null,
          last_commit_at: '2022-10-31T19:59:03Z',
          slug: 'feature-branch',
          updated_at: '2022-10-31T19:59:03Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedBranchResponse = Schema.Schema.Type<typeof PaginatedBranchResponseSchema>

export const SourceRehearseRequestSchema = Schema.Struct({
  payload: Schema.Unknown.annotate({
    description:
      "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
  }),
}).annotate({
  description: 'Request body for rehearsing a source event.',
  jsonSchemaExamples: [
    {
      payload: {
        body: { event: 'order.created', order_id: 'ord_123' },
        headers: { 'content-type': 'application/json' },
      },
    },
  ],
})

export type SourceRehearseRequest = Schema.Schema.Type<typeof SourceRehearseRequestSchema>

export const PreferenceCenterRequestSchema = Schema.Struct({
  config: Schema.Struct({}).annotate({
    description: 'The preference center configuration document.',
  }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the preference center is enabled for recipients.',
    }),
  ),
}).annotate({
  description: 'A preference center configuration payload.',
  jsonSchemaExamples: [
    {
      config: {
        body: 'Select which communications you’d like to receive from us.',
        rows: [
          {
            description: 'Receive promotional and non-essential notifications.',
            name: 'Commercial messages',
            type: 'commercial_subscribed',
          },
        ],
        show_account_name: true,
        title: 'Manage preferences',
      },
      enabled: true,
    },
  ],
})

export type PreferenceCenterRequest = Schema.Schema.Type<typeof PreferenceCenterRequestSchema>

export const SourceRequestSchema = Schema.Struct({
  custom_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional URL for a custom image representing the source.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the source.',
    }),
  ),
  environment_settings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        mappings: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              action_parameters: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description: 'The action-specific parameters for the mapping.',
                }),
              ),
              action_type: Schema.Literals([
                'workflows_trigger',
                'users_identify',
                'users_delete',
                'objects_set',
                'objects_delete',
                'objects_subscribe',
                'objects_unsubscribe',
                'tenants_set',
                'tenants_delete',
                'audiences_add_member',
                'audiences_remove_member',
              ]).annotate({
                description:
                  'The action that is performed when this mapping matches a source event.',
              }),
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
                }),
              ),
              event_type: Schema.String.annotate({
                description: 'The decoded event type that triggers the action.',
              }),
              is_deleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to delete the mapping. Workflow trigger mappings must be marked deleted before they can be removed.',
                }),
              ),
            }).annotate({ description: 'An action mapping to configure for a source event.' }),
          ).annotate({
            description: 'Event action mappings to configure for this source in the environment.',
          }),
        ),
        settings: Schema.optionalKey(
          Schema.Struct({
            enforce_verification: Schema.optionalKey(Schema.Boolean),
            event_type_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
            idempotency_key_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
            preprocess_script: Schema.optionalKey(
              Schema.NullOr(Schema.Union([SourcePreprocessScriptSchema])).annotate({
                description: 'The preprocess script to configure for this source environment.',
              }),
            ),
            timestamp_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }).annotate({ description: 'Writable source settings for this environment.' }),
        ),
      }).annotate({ description: 'Environment-specific source settings to configure.' }),
    ).annotate({ description: 'Per-environment settings keyed by environment slug.' }),
  ),
  name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
  preconfigured_provider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
    }),
  ),
}).annotate({
  description: 'A source request for setting a source and its environment-specific configuration.',
  jsonSchemaExamples: [
    {
      custom_image_url: null,
      description: 'Receives events over HTTP.',
      environment_settings: {
        development: {
          mappings: [],
          settings: {
            enforce_verification: false,
            event_type_path: 'body.event',
            idempotency_key_path: 'body.messageId',
            preprocess_script: { language: 'javascript', source: 'return event;' },
            timestamp_path: 'body.timestamp',
          },
        },
      },
      name: 'Universal HTTP Source',
    },
  ],
})

export type SourceRequest = Schema.Schema.Type<typeof SourceRequestSchema>

export const WrappedSourceRequestRequestSchema = Schema.Struct({
  source: SourceRequestSchema,
}).annotate({
  description: 'Wraps the SourceRequest request under the source key.',
  jsonSchemaExamples: [
    {
      source: {
        custom_image_url: null,
        description: 'Receives events over HTTP.',
        environment_settings: {
          development: {
            mappings: [],
            settings: {
              enforce_verification: false,
              event_type_path: 'body.event',
              idempotency_key_path: 'body.messageId',
              preprocess_script: { language: 'javascript', source: 'return event;' },
              timestamp_path: 'body.timestamp',
            },
          },
        },
        name: 'Universal HTTP Source',
      },
    },
  ],
})

export type WrappedSourceRequestRequest = Schema.Schema.Type<
  typeof WrappedSourceRequestRequestSchema
>

export const WrappedAudienceRequestRequestSchema = Schema.Struct({
  audience: AudienceRequestSchema,
}).annotate({
  description: 'Wraps the AudienceRequest request under the audience key.',
  jsonSchemaExamples: [
    {
      audience: {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    },
  ],
})

export type WrappedAudienceRequestRequest = Schema.Schema.Type<
  typeof WrappedAudienceRequestRequestSchema
>

export const BroadcastRunResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    broadcast_run_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the broadcast run.',
    }),
    request_id: Schema.String.annotate({ description: 'The ID of the run request.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['broadcast_run_id', 'request_id'].includes(key)),
    ),
  )
  .annotate({
    description: 'A response to a broadcast run request.',
    jsonSchemaExamples: [
      { broadcast_run_id: '123e4567-e89b-12d3-a456-426614174000', request_id: 'req_123' },
    ],
  })

export type BroadcastRunResponse = Schema.Schema.Type<typeof BroadcastRunResponseSchema>

export const GuideActivationParamsSchema = Schema.Union([
  Schema.Struct({
    status: Schema.Boolean.annotate({
      description: 'Whether to activate or deactivate the guide.',
      jsonSchemaExamples: [true],
    }),
  }).annotate({
    description: 'A request to activate or deactivate a guide.',
    jsonSchemaExamples: [{ status: true }],
  }),
  Schema.Struct({
    from: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
        jsonSchemaExamples: ['2024-03-20T10:00:00Z'],
      }),
    ),
    until: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
        jsonSchemaExamples: ['2024-03-21T10:00:00Z'],
      }),
    ),
  }).annotate({
    description:
      'A request to schedule the activation of a guide. At least one of from or until must be provided.',
    jsonSchemaExamples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
  }),
]).annotate({
  description: 'A request to activate or schedule the activation of a guide.',
  jsonSchemaExamples: [{ active: true }],
})

export type GuideActivationParams = Schema.Schema.Type<typeof GuideActivationParamsSchema>

export const PromoteGroupSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ).annotate({ description: 'The user who performed the promote.' }),
  ),
  commit_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of commits copied into the destination environment.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the promote happened.' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the promote group.',
  }),
  source: Schema.String.annotate({
    description: 'The slug of the environment or branch the commits were promoted from.',
  }),
  source_type: Schema.Literals(['environment', 'branch']).annotate({
    description: 'Whether the source is an environment or a branch.',
  }),
  to_environment: Schema.String.annotate({
    description: 'The slug of the environment the commits were promoted to.',
  }),
}).annotate({
  description:
    "A summary of a promote. Every commit copied into the destination environment by the same promote shares the group's ID, which you can use to list them with the `promote_group_id` filter on the list commits endpoint.",
  jsonSchemaExamples: [
    {
      actor: { email: 'john.doe@example.com', name: 'John Doe' },
      commit_count: 3,
      created_at: '2021-01-01T00:00:00Z',
      id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
      source: 'development',
      source_type: 'environment',
      to_environment: 'production',
    },
  ],
})

export type PromoteGroup = Schema.Schema.Type<typeof PromoteGroupSchema>

export const PreviewPartialRequestSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
    }),
  ),
  layout: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The key of an existing email layout to use.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
    }),
  ),
  partial: PartialRequestSchema,
}).annotate({
  description:
    'A request to preview a partial, without requiring a partial to be persisted within Knock.',
  jsonSchemaExamples: [
    {
      data: { name: 'Jane' },
      partial: { content: '<p>Hello, {{ name }}!</p>', name: 'My Partial', type: 'html' },
    },
  ],
})

export type PreviewPartialRequest = Schema.Schema.Type<typeof PreviewPartialRequestSchema>

export const WorkflowRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  exit_criteria: Schema.optionalKey(ExitCriteriaSchema),
  name: Schema.String.annotate({
    description: 'A name for the workflow. Must be at maximum 255 characters in length.',
  }),
  settings: Schema.optionalKey(
    Schema.Struct({
      is_commercial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the workflow is commercial. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
      override_preferences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'A map of workflow settings.' }),
  ),
  steps: Schema.Array(WorkflowStepSchema).annotate({
    description: 'A list of workflow step objects in the workflow.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use tags to organize resources internally within your account. For example, by team or product area.',
    }),
  ),
  trigger_data_json_schema: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
    }),
  ),
  trigger_events: Schema.optionalKey(
    Schema.Array(WorkflowTriggerEventsSchema).annotate({
      description:
        'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
    }),
  ),
  trigger_frequency: Schema.optionalKey(
    Schema.Literals([
      'every_trigger',
      'once_per_recipient',
      'once_per_recipient_per_tenant',
    ]).annotate({
      description:
        'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
      jsonSchemaExamples: ['every_trigger'],
    }),
  ),
}).annotate({
  description: 'A workflow request for upserting a workflow.',
  jsonSchemaExamples: [
    {
      name: 'My Workflow',
      steps: [
        {
          channel_key: 'in-app-feed',
          name: 'Channel 1',
          ref: 'channel_1',
          template: {
            action_url: '{{ vars.app_url }}',
            markdown_body: 'Hello **{{ recipient.name }}**',
          },
          type: 'channel',
        },
      ],
      trigger_events: [
        { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
      ],
    },
  ],
})

export type WorkflowRequest = Schema.Schema.Type<typeof WorkflowRequestSchema>

export const WrappedWorkflowRequestRequestSchema = Schema.Struct({
  workflow: WorkflowRequestSchema,
}).annotate({
  description: 'Wraps the WorkflowRequest request under the workflow key.',
  jsonSchemaExamples: [
    {
      workflow: {
        name: 'My Workflow',
        steps: [
          {
            channel_key: 'in-app-feed',
            name: 'Channel 1',
            ref: 'channel_1',
            template: {
              action_url: '{{ vars.app_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**',
            },
            type: 'channel',
          },
        ],
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
      },
    },
  ],
})

export type WrappedWorkflowRequestRequest = Schema.Schema.Type<
  typeof WrappedWorkflowRequestRequestSchema
>

export const ArchiveReusableRequestResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a reusable request.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveReusableRequestResponse = Schema.Schema.Type<
  typeof ArchiveReusableRequestResponseSchema
>

export const TagRequestSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional hex color for the tag (e.g. #3B82F6).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional description of the tag.' }),
  ),
}).annotate({
  description:
    'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
  jsonSchemaExamples: [{ color: '#3B82F6', description: 'Billing-related workflows' }],
})

export type TagRequest = Schema.Schema.Type<typeof TagRequestSchema>

export const SourceLogActionSchema = Schema.Struct({
  action_parameters: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The configured mapping parameters used to derive the action payload.',
    }),
  ),
  action_payload: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The parsed values generated from the mapping parameters for this action.',
    }),
  ),
  action_result: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'The result returned by the action.' }),
  ),
  action_status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The status of the action.' }),
  ),
  action_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of action that was executed.' }),
  ),
  id: Schema.String.annotate({ description: 'The action log ID.' }),
  inserted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the action log was created.' }),
  ),
}).annotate({
  description: 'An action executed after receiving a source event.',
  jsonSchemaExamples: [
    {
      action_parameters: {
        actor: 'body.actor_id',
        cancellation_key: 'headers.message_id',
        data: 'body.data',
        key: 'alerts',
        recipients: 'body.data.email',
        tenant: null,
      },
      action_payload: {
        actor: 'Sam',
        cancellation_key: '1234567890',
        data: '{"name": "Sam"}',
        key: 'alerts',
        recipients: [{ collection: '$users', id: 'sam' }],
        tenant: null,
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      action_result: { id: 'e8b3383f-78a0-5ddc-9c48-f93d115f06cd' },
      action_status: 'success',
      action_type: 'workflows_trigger',
      id: 'action_log_123',
      inserted_at: '2024-01-15T12:00:01Z',
    },
  ],
})

export type SourceLogAction = Schema.Schema.Type<typeof SourceLogActionSchema>

export const SourceLogSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(SourceLogActionSchema).annotate({
      description:
        'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
    }),
  ),
  event: Schema.String.annotate({ description: 'The decoded source event name.' }),
  id: Schema.String.annotate({ description: 'The source log ID.' }),
  inserted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the source log was created.' }),
  ),
  preprocess_output: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The output returned by the preprocess script.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
    }),
  ),
  verification_status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The verification status for the received event.',
    }),
  ),
}).annotate({
  description: 'A log entry for an event received by a source.',
  jsonSchemaExamples: [
    {
      data: { invoice_id: 'inv_123' },
      event: 'invoice.created',
      id: 'log_123',
      inserted_at: '2024-01-15T12:00:00Z',
      preprocess_output: null,
      source: null,
      verification_status: 'enforced:verified',
    },
  ],
})

export type SourceLog = Schema.Schema.Type<typeof SourceLogSchema>

export const WrappedWarehouseSyncResponseSchema = Schema.Struct({
  warehouse_sync: WarehouseSyncSchema,
}).annotate({
  description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
  jsonSchemaExamples: [
    {
      warehouse_sync: {
        change_tracking: { last_modified_column: 'updated_at' },
        created_at: '2026-10-01T12:00:00Z',
        description: 'Syncs users from the analytics warehouse',
        enabled: true,
        environment: 'development',
        frequency_minutes: 60,
        has_unpublished_changes: false,
        key: 'users',
        last_failure: null,
        last_published_at: '2026-11-01T12:00:00Z',
        mappings: [
          { on_null: 'set_null', source_column: 'id', target_field: 'id' },
          { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          { on_null: 'preserve', source_column: 'name', target_field: 'name' },
        ],
        name: 'Users',
        primary_key_column: 'id',
        publish_error: null,
        sha: 'abc123def456',
        source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
        status: 'live',
        target: null,
        target_type: 'user',
        updated_at: '2026-11-01T12:00:00Z',
        version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
        warehouse_key: 'analytics',
      },
    },
  ],
})

export type WrappedWarehouseSyncResponse = Schema.Schema.Type<
  typeof WrappedWarehouseSyncResponseSchema
>

export const ArchiveAssetResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving an asset.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveAssetResponse = Schema.Schema.Type<typeof ArchiveAssetResponseSchema>

export const HeadlessAccountClaimRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'The email of the person who will own the account. Only they can finish the claim.',
  }),
}).annotate({
  description: 'The person an agent wants to hand a headless account to.',
  jsonSchemaExamples: [{ email: 'founder@example.com' }],
})

export type HeadlessAccountClaimRequest = Schema.Schema.Type<
  typeof HeadlessAccountClaimRequestSchema
>

export const AssetCreateRequestSchema = Schema.Struct({
  filename: Schema.String.annotate({ description: 'The display name for this asset.' }),
  key: Schema.String.annotate({
    description: 'The storage key from the upload request. The file must already be uploaded.',
  }),
}).annotate({
  description: 'Records a library asset for a key returned by an upload request.',
  jsonSchemaExamples: [
    { filename: 'logo.png', key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png' },
  ],
})

export type AssetCreateRequest = Schema.Schema.Type<typeof AssetCreateRequestSchema>

export const RequestTemplateQueryParamsArraySchema = Schema.Array(
  Schema.Struct({
    key: Schema.String.annotate({
      description: 'The key of the query param.',
      jsonSchemaExamples: ['key'],
    }),
    value: Schema.String.annotate({
      description: 'The value of the query param.',
      jsonSchemaExamples: ['value'],
    }),
  }),
).annotate({
  description:
    'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
  jsonSchemaExamples: [[{ key: 'key', value: 'value' }]],
})

export type RequestTemplateQueryParamsArray = Schema.Schema.Type<
  typeof RequestTemplateQueryParamsArraySchema
>

export const SourceStatusResponseSchema = Schema.Struct({
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of source events received in the last 30 days.',
  }),
  last_event_received: Schema.NullOr(Schema.String).annotate({
    description: 'The timestamp of the most recently received source event.',
  }),
  mappings_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of event action mappings for the source environment.',
  }),
  mappings_requiring_commit: Schema.Array(
    Schema.Struct({
      action_type: Schema.Literal('workflows_trigger').annotate({
        description: 'The action that is performed when this mapping matches a source event.',
      }),
      active: Schema.Boolean.annotate({
        description:
          'Whether the mapping is active. Inactive mappings are skipped during execution.',
      }),
      event_type: Schema.String.annotate({
        description: 'The decoded event type that triggers the action.',
      }),
      is_deleted: Schema.Boolean.annotate({
        description: 'Whether the mapping is pending deletion.',
      }),
      resource_key: Schema.String.annotate({
        description: 'The key of the workflow resource referenced by the mapping.',
      }),
      status: Schema.Literals(['deleted', 'updated']).annotate({
        description: 'Whether the mapping is pending deletion or update.',
      }),
    }),
  ).annotate({
    description:
      'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
  }),
}).annotate({
  description: 'Status information for a source in an environment.',
  jsonSchemaExamples: [
    {
      events_count: 42,
      last_event_received: '2026-05-11T16:00:00Z',
      mappings_count: 2,
      mappings_requiring_commit: [
        {
          action_type: 'workflows_trigger',
          active: true,
          event_type: 'invoice.created',
          is_deleted: false,
          resource_key: 'invoice-created',
          status: 'updated',
        },
      ],
    },
  ],
})

export type SourceStatusResponse = Schema.Schema.Type<typeof SourceStatusResponseSchema>

export const WrappedFeedbackResponseSchema = Schema.Struct({ feedback: FeedbackSchema }).annotate({
  description: 'Wraps the Feedback response under the `feedback` key.',
  jsonSchemaExamples: [
    {
      feedback: { created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' },
    },
  ],
})

export type WrappedFeedbackResponse = Schema.Schema.Type<typeof WrappedFeedbackResponseSchema>

export const PreferenceCategorySchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the preference category was archived.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the preference category was created.' }),
  name: Schema.String.annotate({
    description: 'The unique name of the preference category within a project.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the preference category was last updated.' }),
}).annotate({
  description: "A named preference category in a project's catalog.",
  jsonSchemaExamples: [
    { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
  ],
})

export type PreferenceCategory = Schema.Schema.Type<typeof PreferenceCategorySchema>

export const CommitAuthorSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'The email address of the commit author.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the commit author.' }),
  ),
}).annotate({
  description: 'The author of the commit.',
  jsonSchemaExamples: [{ email: 'john.doe@example.com', name: 'John Doe' }],
})

export type CommitAuthor = Schema.Schema.Type<typeof CommitAuthorSchema>

export const WrappedWebhookResponseSchema = Schema.Struct({ webhook: WebhookSchema }).annotate({
  description: 'Wraps the Webhook response under the `webhook` key.',
  jsonSchemaExamples: [
    {
      webhook: {
        active: true,
        created_at: '2021-01-01T00:00:00Z',
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        id: '01234567-89ab-cdef-0123-456789abcdef',
        updated_at: '2021-01-01T00:00:00Z',
        url: 'https://example.com/webhooks',
      },
    },
  ],
})

export type WrappedWebhookResponse = Schema.Schema.Type<typeof WrappedWebhookResponseSchema>

export const RunWorkflowRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([
      RecipientReferenceSchema,
      InlineIdentifyUserRequestSchema,
      Schema.NullOr(Schema.Unknown),
    ]).annotate({ description: 'The actor to reference in the the workflow run.' }),
  ),
  cancellation_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A key to cancel the workflow run.' }),
  ),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
    }),
  ),
  recipients: Schema.Array(
    Schema.Union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]),
  ).annotate({
    description:
      'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
  }),
  step_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
    }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tenant to associate the workflow run with. Must not contain whitespace.',
    }),
  ),
}).annotate({
  description: 'A request to run (test) a workflow.',
  jsonSchemaExamples: [
    {
      data: { park_id: 1 },
      recipients: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
    },
  ],
})

export type RunWorkflowRequest = Schema.Schema.Type<typeof RunWorkflowRequestSchema>

export const ListGoalAttachmentsResponseSchema = Schema.Struct({
  attachments: Schema.Array(GoalResourceAttachmentSchema).annotate({
    description: "The goal's attachments in the environment.",
  }),
}).annotate({
  description: "The goal's attachments in the environment.",
  jsonSchemaExamples: [
    {
      attachments: [
        {
          attribution_window_days: 7,
          goal_key: 'trial-conversion',
          resource_key: 'trial-onboarding',
          resource_type: 'workflow',
        },
      ],
    },
  ],
})

export type ListGoalAttachmentsResponse = Schema.Schema.Type<
  typeof ListGoalAttachmentsResponseSchema
>

export const ReusableRequestRequestSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)])).annotate({
      description: 'Conditions that must be met before the request runs.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An internal note about the reusable request.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A name for the reusable request.' }),
  ),
  settings: ReusableRequestSettingsSchema,
  type: Schema.Literal('http_fetch').annotate({
    description: 'The reusable request type. Only http_fetch is supported.',
    jsonSchemaExamples: ['http_fetch'],
  }),
}).annotate({
  description: 'A reusable request object with attributes to update or create a reusable request.',
  jsonSchemaExamples: [
    {
      description: 'Loads a user from the API.',
      name: 'Fetch user',
      settings: {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        response_path: null,
        signing_key: null,
        url: 'https://example.com',
      },
      type: 'http_fetch',
    },
  ],
})

export type ReusableRequestRequest = Schema.Schema.Type<typeof ReusableRequestRequestSchema>

export const MessageTypeSchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the message type was deleted.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the message type was created.' }),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the message type was deleted.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({ description: 'The environment of the message type.' }),
  icon_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The icon name of the message type.' }),
  ),
  key: Schema.String.annotate({
    description:
      'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the message type. Must be at maximum 255 characters in length.',
  }),
  owner: Schema.Literals(['system', 'user']).annotate({
    description: 'The owner of the message type.',
  }),
  preview: Schema.String.annotate({
    description: 'An HTML/liquid template for the message type preview.',
  }),
  semver: Schema.String.annotate({
    description: 'The semantic version of the message type.',
    jsonSchemaExamples: ['1.0.0'],
  }),
  sha: Schema.String.annotate({ description: 'The SHA hash of the message type.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the message type was last updated.' }),
  valid: Schema.Boolean.annotate({ description: 'Whether the message type is valid.' }),
  variants: Schema.Array(MessageTypeVariantSchema).annotate({
    description: 'The variants of the message type.',
  }),
}).annotate({
  description:
    'A message type is a schema for a message that maps to a UI component or element within your application.',
  jsonSchemaExamples: [
    {
      archived_at: null,
      created_at: '2021-01-01T00:00:00Z',
      deleted_at: null,
      description: 'Email message type',
      environment: 'development',
      icon_name: 'email',
      key: 'email',
      name: 'Email',
      owner: 'user',
      preview: '<div>Hello, world!</div>',
      semver: '1.0.0',
      sha: '1234567890',
      updated_at: '2021-01-01T00:00:00Z',
      valid: true,
      variants: [
        {
          fields: [
            {
              key: 'text_field',
              label: 'My text field',
              settings: {
                description: 'A description of the text field',
                max_length: 100,
                min_length: 10,
                required: true,
              },
              type: 'text',
            },
          ],
          key: 'default',
          name: 'Default',
        },
      ],
    },
  ],
})

export type MessageType = Schema.Schema.Type<typeof MessageTypeSchema>

export const FeedbackRequestSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        actual: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'What happened, including any error text.',
          }),
        ),
        expected: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'What you expected to happen.' }),
        ),
        impact: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The time spent, retries, or workarounds used.',
          }),
        ),
        model: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The name of the model used for the task.',
          }),
        ),
        product: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The Knock product involved, such as workflows or guides.',
          }),
        ),
        task: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'What you were trying to do.' }),
        ),
        tool: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The tool, command, or endpoint affected.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A category such as bug, friction, or feature.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
    }),
  ),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({ description: 'Your feedback. Must contain non-whitespace text.' }),
}).annotate({
  description:
    'Feedback about Knock. Do not include credentials, secrets, personally identifiable information, or full conversations.',
  jsonSchemaExamples: [
    {
      context: {
        expected: 'An error that identifies the missing variable.',
        model: 'claude-opus-5-5',
        tool: 'upsertWorkflow',
        type: 'friction',
      },
      message: 'Please name the missing variable in workflow validation errors.',
    },
  ],
})

export type FeedbackRequest = Schema.Schema.Type<typeof FeedbackRequestSchema>

export const BillingCreditBlockSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description: 'The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.',
  }),
  effective_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the block becomes effective.' }),
  expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the block expires.' }),
  id: Schema.String.annotate({ description: 'The Orb credit block id.' }),
  name: Schema.String.annotate({ description: 'The display name for the credit currency.' }),
  quantity: Schema.Number.annotate({ description: "The block's original allocation." }),
  remaining: Schema.Number.annotate({ description: "The block's remaining balance." }),
  status: Schema.Literals(['active', 'depleted', 'scheduled']).annotate({
    description:
      'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
  }),
}).annotate({
  description: 'An unexpired Orb credit block, including scheduled and depleted allotments.',
  jsonSchemaExamples: [
    {
      currency: 'mnr_credits',
      effective_at: '2026-01-01T00:00:00.000000Z',
      expires_at: '2027-01-01T00:00:00.000000Z',
      id: 'crb_year1',
      name: 'Monthly notified recipients',
      quantity: 10800000,
      remaining: 6760000,
      status: 'active',
    },
  ],
})

export type BillingCreditBlock = Schema.Schema.Type<typeof BillingCreditBlockSchema>

export const BillingUsageRecordSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'The billed dollar amount for this metric after credits and adjustments.',
  }),
  credits_applied: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Prepaid credits applied to this metric during the current service period.',
  }),
  metric_id: Schema.String.annotate({ description: 'The Orb billable metric id.' }),
  name: Schema.String.annotate({ description: 'The Orb billable metric name.' }),
  pricing_currency: Schema.NullOr(Schema.String).annotate({
    description:
      'The Orb price currency for this line item, used to correlate usage with credit blocks.',
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
  }),
  quantity_type: Schema.Literals(['usage', 'credits']).annotate({
    description:
      'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
  }),
}).annotate({
  description: 'Usage for a single Orb billable metric on the current draft invoice.',
  jsonSchemaExamples: [
    {
      amount: '90.00',
      credits_applied: 0,
      metric_id: '5LrfGRz9En96R9Hg',
      name: 'Messages Sent',
      pricing_currency: 'USD',
      quantity: 12500,
      quantity_type: 'usage',
    },
  ],
})

export type BillingUsageRecord = Schema.Schema.Type<typeof BillingUsageRecordSchema>

export const BillingSummarySchema = Schema.Struct({
  amount_due: Schema.String.annotate({
    description: 'The amount due on the draft invoice, as a decimal string.',
  }),
  credits: Schema.Array(BillingCreditBlockSchema).annotate({
    description:
      'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
  }),
  currency: Schema.NullOr(Schema.String).annotate({
    description: 'The invoice currency code, such as USD.',
  }),
  invoice_id: Schema.NullOr(Schema.String).annotate({
    description: 'The Orb draft invoice id, if present.',
  }),
  period_end: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The end of the current usage period, hoisted from the first usage line item.',
  }),
  period_start: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The start of the current usage period, hoisted from the first usage line item.',
  }),
  plan: Schema.Struct({
    display_name: Schema.String.annotate({ description: 'The human-readable plan name.' }),
    id: Schema.String.annotate({ description: 'The unique identifier of the plan.' }),
    type: Schema.Literals(['free', 'starter', 'growth', 'enterprise']).annotate({
      description: 'The plan type.',
    }),
  }).annotate({ description: 'The Knock plan currently assigned to the account.' }),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date the draft invoice is scheduled to be issued.' }),
  usage: Schema.Array(BillingUsageRecordSchema).annotate({
    description: 'Per-metric usage line items from the draft invoice.',
  }),
}).annotate({
  description:
    'A snapshot of the current draft Orb invoice for the account, including plan, per-metric usage, and remaining credit blocks.',
  jsonSchemaExamples: [
    {
      amount_due: '110.00',
      credits: [
        {
          currency: 'mnr_credits',
          effective_at: '2026-01-01T00:00:00.000000Z',
          expires_at: '2027-01-01T00:00:00.000000Z',
          id: 'crb_year1',
          name: 'Monthly notified recipients',
          quantity: 10800000,
          remaining: 6760000,
          status: 'active',
        },
      ],
      currency: 'USD',
      invoice_id: 'UR2cRSkE42n3XWfz',
      period_end: '2026-09-18T23:59:59.000000Z',
      period_start: '2026-08-19T00:00:00.000000Z',
      plan: { display_name: 'Starter', id: 'starter-june-2023', type: 'starter' },
      target_date: '2026-09-19',
      usage: [
        {
          amount: '90.00',
          credits_applied: 0,
          metric_id: '5LrfGRz9En96R9Hg',
          name: 'Messages Sent',
          pricing_currency: 'USD',
          quantity: 12500,
          quantity_type: 'usage',
        },
        {
          amount: '0.00',
          credits_applied: 0,
          metric_id: 'C4vGey39VY99wxky',
          name: 'Monthly notified recipients - guides',
          pricing_currency: 'USD',
          quantity: 320,
          quantity_type: 'usage',
        },
        {
          amount: '20.00',
          credits_applied: 0,
          metric_id: 'LPQ3cxs8xN6XPigy',
          name: 'Workflow Runs',
          pricing_currency: 'USD',
          quantity: 48,
          quantity_type: 'usage',
        },
      ],
    },
  ],
})

export type BillingSummary = Schema.Schema.Type<typeof BillingSummarySchema>

export const PreviewTemplateResponseSchema = Schema.Struct({
  content_type: Schema.Literals(['email', 'in_app_feed', 'push', 'chat', 'sms']).annotate({
    description: 'The content type of the preview.',
  }),
  errors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The template field that caused the error, if available.',
            }),
          ),
          line: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The line number where the error occurred, if available.',
            }),
          ),
          message: Schema.String.annotate({
            description: 'A human-readable description of the error.',
          }),
        }).annotate({
          description: 'A rendering error with optional location information.',
          jsonSchemaExamples: [
            { field: 'html_content', line: 1, message: 'Reason: expected end of string, line: 1' },
          ],
        }),
      ),
    ).annotate({
      description: 'A list of errors encountered during rendering. Present when result is "error".',
    }),
  ),
  result: Schema.Literals(['success', 'error']).annotate({
    description: 'The result of the preview.',
  }),
  template: Schema.optionalKey(
    Schema.Union([
      EmailTemplateSchema,
      InAppFeedTemplateSchema,
      PushTemplateSchema,
      ChatTemplateSchema,
      SmsTemplateSchema,
    ]).annotate({ description: 'The rendered template, ready to be previewed.' }),
  ),
}).annotate({
  description: 'A response to a template preview request.',
  jsonSchemaExamples: [
    {
      content_type: 'email',
      result: 'success',
      template: {
        html_body: '<p>Welcome to Acme!</p>',
        subject: 'Hello John',
        text_body: 'Welcome to Acme!',
      },
    },
  ],
})

export type PreviewTemplateResponse = Schema.Schema.Type<typeof PreviewTemplateResponseSchema>

export const SourceLogsResponseSchema = Schema.Struct({
  entries: Schema.Array(SourceLogSchema).annotate({
    description: 'The source logs for the requested source and environment.',
  }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'A paginated list of source logs. Include `actions` in the `include` query parameter to return action details for each log.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          data: { invoice_id: 'inv_123' },
          event: 'invoice.created',
          id: 'log_123',
          inserted_at: '2024-01-15T12:00:00Z',
          preprocess_output: null,
          source: null,
          verification_status: 'enforced:verified',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type SourceLogsResponse = Schema.Schema.Type<typeof SourceLogsResponseSchema>

export const SourceRehearseResponseSchema = Schema.Struct({
  action_logs_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of action logs produced by the rehearsal.',
  }),
  errors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.Struct({ field: Schema.String, message: Schema.String })),
    ).annotate({ description: 'Errors returned while rehearsing the source event.' }),
  ),
  failed_action_logs_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of failed action logs produced by the rehearsal.',
  }),
  log_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID of the source event log created by the rehearsal.',
  }),
  status: Schema.Literals(['ok', 'error']).annotate({
    description: 'Whether the rehearsal completed without action errors.',
  }),
  successful_action_logs_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of successful action logs produced by the rehearsal.',
  }),
}).annotate({
  description: 'The result of a simulated source event rehearsal.',
  jsonSchemaExamples: [
    {
      action_logs_count: 1,
      errors: null,
      failed_action_logs_count: 0,
      log_id: 'log_123',
      status: 'ok',
      successful_action_logs_count: 1,
    },
  ],
})

export type SourceRehearseResponse = Schema.Schema.Type<typeof SourceRehearseResponseSchema>

export const GuideBooleanActivationParamsSchema = Schema.Struct({
  status: Schema.Boolean.annotate({
    description: 'Whether to activate or deactivate the guide.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description: 'A request to activate or deactivate a guide.',
  jsonSchemaExamples: [{ status: true }],
})

export type GuideBooleanActivationParams = Schema.Schema.Type<
  typeof GuideBooleanActivationParamsSchema
>

export const ChannelGroupSchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp of when the channel group was archived (soft deleted).',
    }),
  ),
  channel_rules: Schema.Array(ChannelGroupRuleSchema).annotate({
    description: 'Rules for determining which channels should be used.',
  }),
  channel_type: Schema.Literals([
    'email',
    'in_app',
    'in_app_feed',
    'in_app_guide',
    'sms',
    'push',
    'chat',
    'http',
  ]).annotate({ description: 'The type of channels contained in this group.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the channel group was created.' }),
  key: Schema.String.annotate({
    description: 'Unique identifier for the channel group within a project.',
  }),
  name: Schema.String.annotate({ description: 'The human-readable name of the channel group.' }),
  operator: Schema.Literals(['any', 'all']).annotate({
    description:
      "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
  }),
  source: Schema.Literals(['system', 'user']).annotate({
    description: 'Whether this channel group was created by the system or a user.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the channel group was last updated.' }),
  visible_in: Schema.optionalKey(
    Schema.Array(Schema.Literals(['workflow', 'broadcast'])).annotate({
      description:
        'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
    }),
  ),
}).annotate({
  description: 'A group of channels with rules for when they are applicable.',
  jsonSchemaExamples: [
    {
      channel_rules: [
        {
          channel: {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            custom_icon_url: null,
            id: '01234567-89ab-cdef-0123-456789abcdef',
            key: 'my-sendgrid-channel',
            name: 'My Sendgrid Channel',
            provider: 'sendgrid',
            type: 'email',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
          created_at: '2021-01-01T00:00:00Z',
          index: 0,
          rule_type: 'always',
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      channel_type: 'push',
      created_at: '2021-01-01T00:00:00Z',
      key: 'push-group',
      name: 'Push Notification Group',
      operator: 'any',
      source: 'user',
      updated_at: '2021-01-01T00:00:00Z',
      visible_in: ['workflow', 'broadcast'],
    },
  ],
})

export type ChannelGroup = Schema.Schema.Type<typeof ChannelGroupSchema>

export const WrappedChannelGroupResponseSchema = Schema.Struct({
  channel_group: ChannelGroupSchema,
}).annotate({
  description: 'Wraps the ChannelGroup response under the `channel_group` key.',
  jsonSchemaExamples: [
    {
      channel_group: {
        channel_rules: [
          {
            channel: {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              custom_icon_url: null,
              id: '01234567-89ab-cdef-0123-456789abcdef',
              key: 'my-sendgrid-channel',
              name: 'My Sendgrid Channel',
              provider: 'sendgrid',
              type: 'email',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
            created_at: '2021-01-01T00:00:00Z',
            index: 0,
            rule_type: 'always',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        channel_type: 'push',
        created_at: '2021-01-01T00:00:00Z',
        key: 'push-group',
        name: 'Push Notification Group',
        operator: 'any',
        source: 'user',
        updated_at: '2021-01-01T00:00:00Z',
        visible_in: ['workflow', 'broadcast'],
      },
    },
  ],
})

export type WrappedChannelGroupResponse = Schema.Schema.Type<
  typeof WrappedChannelGroupResponseSchema
>

export const PaginatedWarehouseSyncResponseSchema = Schema.Struct({
  entries: Schema.Array(WarehouseSyncSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'A paginated list of WarehouseSync. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedWarehouseSyncResponse = Schema.Schema.Type<
  typeof PaginatedWarehouseSyncResponseSchema
>

export const WrappedGoalResourceAttachmentResponseSchema = Schema.Struct({
  attachment: GoalResourceAttachmentSchema,
}).annotate({
  description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
  jsonSchemaExamples: [
    {
      attachment: {
        attribution_window_days: 7,
        goal_key: 'trial-conversion',
        resource_key: 'trial-onboarding',
        resource_type: 'workflow',
      },
    },
  ],
})

export type WrappedGoalResourceAttachmentResponse = Schema.Schema.Type<
  typeof WrappedGoalResourceAttachmentResponseSchema
>

export const WrappedEmailLayoutResponseSchema = Schema.Struct({
  email_layout: EmailLayoutSchema,
}).annotate({
  description: 'Wraps the EmailLayout response under the `email_layout` key.',
  jsonSchemaExamples: [
    {
      email_layout: {
        branding_overrides: {
          dark_logo_url: 'https://cdn.example.com/logo-dark.png',
          dark_primary_color: '#1A1A2E',
          dark_primary_color_contrast: '#FFFFFF',
          primary_color: '#4F46E5',
          primary_color_contrast: '#FFFFFF',
        },
        created_at: '2021-01-01T00:00:00Z',
        environment: 'development',
        footer_links: [{ text: 'Example', url: 'http://example.com' }],
        html_layout: '<html><body>Hello, world!</body></html>',
        key: 'transactional',
        name: 'Transactional',
        sha: '1234567890',
        text_layout: 'Hello, world!',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedEmailLayoutResponse = Schema.Schema.Type<typeof WrappedEmailLayoutResponseSchema>

export const UpdateEnvironmentRequestSchema = Schema.Struct({
  hide_pii_data: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
    }),
  ),
  label_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A 3- or 6-digit hex color code for the environment label in the dashboard.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
    }),
  ),
}).annotate({
  description:
    'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
  jsonSchemaExamples: [{ hide_pii_data: true, label_color: '#6678D6', name: 'QA' }],
})

export type UpdateEnvironmentRequest = Schema.Schema.Type<typeof UpdateEnvironmentRequestSchema>

export const SourceEventSchema = Schema.Struct({
  event: Schema.String.annotate({ description: 'The decoded event name.' }),
  last_received_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'The timestamp of when this event was last received.' }),
}).annotate({
  description: 'A known unique event received by a source.',
  jsonSchemaExamples: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }],
})

export type SourceEvent = Schema.Schema.Type<typeof SourceEventSchema>

export const SourceEventsResponseSchema = Schema.Struct({
  entries: Schema.Array(SourceEventSchema).annotate({
    description: 'The known unique events for the requested source and environment.',
  }),
}).annotate({
  description: 'A list of known unique source events.',
  jsonSchemaExamples: [
    { entries: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] },
  ],
})

export type SourceEventsResponse = Schema.Schema.Type<typeof SourceEventsResponseSchema>

export const WrappedPartialRequestRequestSchema = Schema.Struct({
  partial: PartialRequestSchema,
}).annotate({
  description: 'Wraps the PartialRequest request under the partial key.',
  jsonSchemaExamples: [
    {
      partial: {
        content: '<p>Hello, world!</p>',
        description: 'This is a test partial',
        input_schema: [
          {
            key: 'text_field',
            label: 'My text field',
            settings: {
              description: 'A description of the text field',
              max_length: 100,
              min_length: 10,
              required: true,
            },
            type: 'text',
          },
        ],
        name: 'My Partial',
        type: 'html',
        visual_block_enabled: true,
      },
    },
  ],
})

export type WrappedPartialRequestRequest = Schema.Schema.Type<
  typeof WrappedPartialRequestRequestSchema
>

export const WrappedGoalResponseSchema = Schema.Struct({ goal: GoalSchema }).annotate({
  description: 'Wraps the Goal response under the `goal` key.',
  jsonSchemaExamples: [
    {
      goal: {
        condition: {
          event: {
            event_key: 'order.completed',
            event_type: 'integration_source',
            integration_source_key: 'stripe',
            recipient_path: 'body.userId',
          },
          match_conditions: [
            {
              conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
              operator: 'and',
            },
          ],
        },
        created_at: '2024-06-01T00:00:00Z',
        description: 'Tracks when a trial user converts to paid',
        environment: 'development',
        key: 'trial-conversion',
        name: 'Trial Conversion',
        sha: 'abc123def456',
        updated_at: '2024-06-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedGoalResponse = Schema.Schema.Type<typeof WrappedGoalResponseSchema>

export const HeadlessAccountSchema = Schema.Struct({
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'When the account and its token are deleted unless a person claims the account first.',
  }),
  status: Schema.Literal('provisioning').annotate({
    description: 'The account is still being set up. Poll the status endpoint.',
  }),
  token: Schema.String.annotate({
    description:
      'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
  }),
}).annotate({
  description:
    'A headless account an agent created, with the service token the agent uses to work in it.',
  jsonSchemaExamples: [
    {
      expires_at: '2026-10-29T12:00:00.000Z',
      status: 'provisioning',
      token: 'knock_st_1234567890',
    },
  ],
})

export type HeadlessAccount = Schema.Schema.Type<typeof HeadlessAccountSchema>

export const ArchiveWorkflowResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
  workflow: WorkflowSchema,
}).annotate({
  description: 'The response from archiving a workflow.',
  jsonSchemaExamples: [
    {
      result: 'success',
      workflow: {
        active: false,
        categories: ['marketing', 'black-friday'],
        conditions: {
          all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
        },
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'This is a dummy workflow for demo purposes.',
        environment: 'development',
        key: 'december-16-demo',
        name: 'december-16-demo',
        settings: { override_preferences: true },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        steps: [
          {
            channel_key: 'in-app-feed',
            channel_type: 'in_app_feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ data.onboarding_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
            },
            type: 'channel',
          },
          { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
          {
            channel_key: 'postmark',
            channel_type: 'email',
            ref: 'email_1',
            template: {
              html_body:
                "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
              settings: { layout_key: 'default' },
              subject: 'Welcome to {{ vars.app_name }}!',
            },
            type: 'channel',
          },
        ],
        tags: ['onboarding', 'growth'],
        trigger_data_json_schema: {
          properties: { onboarding_url: { type: 'string' } },
          required: ['onboarding_url'],
          type: 'object',
        },
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
        trigger_frequency: 'every_trigger',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    },
  ],
})

export type ArchiveWorkflowResponse = Schema.Schema.Type<typeof ArchiveWorkflowResponseSchema>

export const ObjectRecipientReferenceSchema = Schema.Struct({
  collection: Schema.String.annotate({ description: 'The collection of the object.' }),
  id: Schema.String.annotate({ description: 'The ID of the object.' }),
}).annotate({
  description: 'An object reference.',
  jsonSchemaExamples: [{ collection: 'projects', id: 'project_1' }],
})

export type ObjectRecipientReference = Schema.Schema.Type<typeof ObjectRecipientReferenceSchema>

export const EnvironmentDefaultsSchema = Schema.Struct({
  created_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The timestamp of when the defaults were first set. Null when no defaults have been set.',
  }),
  preference_set: EnvironmentDefaultsPreferenceSetSchema,
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
  }),
}).annotate({
  description: 'The default settings for an environment.',
  jsonSchemaExamples: [
    {
      created_at: '2026-10-31T19:59:03Z',
      preference_set: {
        categories: {
          marketing: false,
          transactional: { channel_types: { email: true, push: true } },
        },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
      updated_at: '2026-11-03T12:00:00Z',
    },
  ],
})

export type EnvironmentDefaults = Schema.Schema.Type<typeof EnvironmentDefaultsSchema>

export const PreviewTemplateRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'The actor to reference in the preview.',
    }),
  ),
  channel_type: Schema.Literals(['email', 'sms', 'push', 'chat', 'in_app_feed']).annotate({
    description: 'The channel type of the template to preview.',
  }),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The data to pass to the template for rendering.' }),
  ),
  layout: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        html_content: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
          }),
        ),
        key: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The key of an existing email layout to use.',
          }),
        ),
        text_content: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Inline text content for the layout.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
    }),
  ),
  recipient: RecipientReferenceSchema,
  template: Schema.Union([
    EmailTemplateSchema,
    SmsTemplateSchema,
    PushTemplateSchema,
    ChatTemplateSchema,
    InAppFeedTemplateSchema,
  ]).annotate({
    description: 'The template content to preview. Structure depends on channel_type.',
  }),
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tenant to associate with the preview. Must not contain whitespace.',
    }),
  ),
  workflow: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        categories: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'Workflow categories.',
          }),
        ),
        commercial: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the workflow is marked as commercial messaging.',
          }),
        ),
        key: Schema.String.annotate({ description: 'The workflow key.' }),
        override_preferences: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
    }),
  ),
}).annotate({
  description:
    'A request to preview a template, without requiring a template to be persisted within Knock.',
  jsonSchemaExamples: [
    {
      channel_type: 'email',
      data: { order_id: 123 },
      recipient: 'user_123',
      template: {
        html_body: '<p>Welcome!</p>',
        settings: { layout_key: 'default' },
        subject: 'Hello {{ recipient.name }}',
      },
    },
  ],
})

export type PreviewTemplateRequest = Schema.Schema.Type<typeof PreviewTemplateRequestSchema>

export const UserRecipientReferenceSchema = Schema.String.annotate({
  description: 'A user ID.',
  jsonSchemaExamples: ['user_1'],
})

export type UserRecipientReference = Schema.Schema.Type<typeof UserRecipientReferenceSchema>

export const ArchiveGuideResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a guide.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveGuideResponse = Schema.Schema.Type<typeof ArchiveGuideResponseSchema>

export const BroadcastRunRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    recipient: Schema.StructWithRest(
      Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the user.' }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
      .annotate({ description: 'The user to run the broadcast for.' }),
    settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          sandbox_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
            }),
          ),
          skip_delay: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to skip delay steps during the run.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['sandbox_mode', 'skip_delay'].includes(key)),
          ),
        )
        .annotate({ description: 'Settings that control how the broadcast run executes.' }),
    ),
    step_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
      }),
    ),
    tenant: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The tenant to associate the broadcast run with. Must not contain whitespace.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['recipient', 'settings', 'step_id', 'tenant'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A request to run a broadcast for a recipient.',
    jsonSchemaExamples: [
      {
        recipient: { id: 'user_1' },
        settings: { sandbox_mode: true, skip_delay: true },
        tenant: 'tenant_1',
      },
    ],
  })

export type BroadcastRunRequest = Schema.Schema.Type<typeof BroadcastRunRequestSchema>

export const GoalRequestSchema = Schema.Struct({
  condition: GoalConditionSchema,
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for the goal. Maximum of 280 characters allowed.',
    }),
  ),
  name: Schema.String.annotate({
    description:
      'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
  }),
}).annotate({
  description: 'A goal payload for upsert or validate.',
  jsonSchemaExamples: [
    {
      condition: {
        event: {
          event_key: 'order.completed',
          event_type: 'integration_source',
          integration_source_key: 'stripe',
          recipient_path: 'body.userId',
        },
        match_conditions: [
          {
            conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
            operator: 'and',
          },
        ],
      },
      description: 'Tracks when a trial user converts to paid',
      name: 'Trial Conversion',
    },
  ],
})

export type GoalRequest = Schema.Schema.Type<typeof GoalRequestSchema>

export const WrappedGoalRequestRequestSchema = Schema.Struct({ goal: GoalRequestSchema }).annotate({
  description: 'Wraps the GoalRequest request under the goal key.',
  jsonSchemaExamples: [
    {
      goal: {
        condition: {
          event: {
            event_key: 'order.completed',
            event_type: 'integration_source',
            integration_source_key: 'stripe',
            recipient_path: 'body.userId',
          },
          match_conditions: [
            {
              conditions: [{ argument: '100', operator: 'greater_than', variable: 'event.amount' }],
              operator: 'and',
            },
          ],
        },
        description: 'Tracks when a trial user converts to paid',
        name: 'Trial Conversion',
      },
    },
  ],
})

export type WrappedGoalRequestRequest = Schema.Schema.Type<typeof WrappedGoalRequestRequestSchema>

export const ArchiveGoalResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a goal.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveGoalResponse = Schema.Schema.Type<typeof ArchiveGoalResponseSchema>

export const PartialSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The partial content.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The slug of the environment in which the partial exists.',
    }),
  ),
  icon_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the icon to be used in the visual editor.',
    }),
  ),
  input_schema: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        MessageTypeBooleanFieldSchema,
        MessageTypeButtonFieldSchema,
        MessageTypeColorFieldSchema,
        MessageTypeImageFieldSchema,
        MessageTypeJsonFieldSchema,
        MessageTypeListFieldSchema,
        MessageTypeMarkdownFieldSchema,
        MessageTypeMultiSelectFieldSchema,
        MessageTypeNumberFieldSchema,
        MessageTypeSelectFieldSchema,
        MessageTypeTextFieldSchema,
        MessageTypeTextareaFieldSchema,
        MessageTypeUrlFieldSchema,
      ]),
    ).annotate({ description: 'The field types available for the partial.' }),
  ),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the partial was created.' }),
  key: Schema.String.annotate({
    description:
      'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the partial. Must be at maximum 255 characters in length.',
  }),
  type: Schema.Literals(['html', 'text', 'json', 'markdown']).annotate({
    description: "The partial type. One of 'html', 'json', 'markdown', 'text'.",
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the partial was last updated.' }),
  valid: Schema.Boolean.annotate({
    description: 'Whether the partial and its content are in a valid state.',
  }),
  visual_block_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
    }),
  ),
}).annotate({
  description: 'A partial is a reusable piece of content that can be used in a template.',
  jsonSchemaExamples: [
    {
      content: '<p>Hello, world!</p>',
      description: 'This is a test partial',
      environment: 'development',
      icon_name: 'icon-name',
      input_schema: [
        {
          key: 'text_field',
          label: 'My text field',
          settings: {
            description: 'A description of the text field',
            max_length: 100,
            min_length: 10,
            required: true,
          },
          type: 'text',
        },
      ],
      inserted_at: '2021-01-01T00:00:00Z',
      key: 'my-partial',
      name: 'My Partial',
      type: 'html',
      updated_at: '2021-01-01T00:00:00Z',
      valid: true,
      visual_block_enabled: true,
    },
  ],
})

export type Partial = Schema.Schema.Type<typeof PartialSchema>

export const WrappedPartialResponseSchema = Schema.Struct({ partial: PartialSchema }).annotate({
  description: 'Wraps the Partial response under the `partial` key.',
  jsonSchemaExamples: [
    {
      partial: {
        content: '<p>Hello, world!</p>',
        description: 'This is a test partial',
        environment: 'development',
        icon_name: 'icon-name',
        input_schema: [
          {
            key: 'text_field',
            label: 'My text field',
            settings: {
              description: 'A description of the text field',
              max_length: 100,
              min_length: 10,
              required: true,
            },
            type: 'text',
          },
        ],
        inserted_at: '2021-01-01T00:00:00Z',
        key: 'my-partial',
        name: 'My Partial',
        type: 'html',
        updated_at: '2021-01-01T00:00:00Z',
        valid: true,
        visual_block_enabled: true,
      },
    },
  ],
})

export type WrappedPartialResponse = Schema.Schema.Type<typeof WrappedPartialResponseSchema>

export const WrappedTagRequestRequestSchema = Schema.Struct({ tag: TagRequestSchema }).annotate({
  description: 'Wraps the TagRequest request under the tag key.',
  jsonSchemaExamples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
})

export type WrappedTagRequestRequest = Schema.Schema.Type<typeof WrappedTagRequestRequestSchema>

export const PreviewEmailLayoutResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The layout field that caused the error, if available.',
            }),
          ),
          line: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The line number where the error occurred, if available.',
            }),
          ),
          message: Schema.String.annotate({
            description: 'A human-readable description of the error.',
          }),
        }).annotate({ description: 'A rendering error with optional location information.' }),
      ),
    ).annotate({
      description: 'A list of errors encountered during rendering. Present when result is "error".',
    }),
  ),
  layout: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        html_body: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The fully rendered HTML body of the email layout.',
          }),
        ),
        text_body: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The fully rendered plain text body of the email layout.',
          }),
        ),
      }),
    ).annotate({ description: 'The rendered email layout, ready to be previewed.' }),
  ),
  result: Schema.Literals(['success', 'error']).annotate({
    description: 'The result of the preview.',
  }),
}).annotate({
  description: 'A response to an email layout preview request.',
  jsonSchemaExamples: [
    {
      layout: {
        html_body: '<html><body>Hello John! Welcome to Acme!</body></html>',
        text_body: 'Hello John! Welcome to Acme!',
      },
      result: 'success',
    },
  ],
})

export type PreviewEmailLayoutResponse = Schema.Schema.Type<typeof PreviewEmailLayoutResponseSchema>

export const ArchivePartialResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a partial.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchivePartialResponse = Schema.Schema.Type<typeof ArchivePartialResponseSchema>

export const AssetUploadSchema = Schema.Struct({
  content_length: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The byte length the PUT must send as Content-Length.',
  }),
  expires_in: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Seconds until the upload URL expires.',
  }),
  filename: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The filename from the request, when one was sent.',
    }),
  ),
  key: Schema.String.annotate({ description: 'The storage key to send when creating the asset.' }),
  mime_type: Schema.String.annotate({
    description: 'The MIME type the PUT must send as Content-Type.',
  }),
  upload_url: Schema.String.annotate({
    description:
      'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
  }),
}).annotate({
  description: 'A time-limited permission to upload an asset file directly to storage.',
  jsonSchemaExamples: [
    {
      content_length: 20480,
      expires_in: 300,
      filename: 'logo.png',
      key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png',
      mime_type: 'image/png',
      upload_url: 'https://account-assets.example/acc_123/proj_123/file.png?X-Amz-Signature=sig',
    },
  ],
})

export type AssetUpload = Schema.Schema.Type<typeof AssetUploadSchema>

export const UpsertEnvironmentDefaultsRequestSchema = Schema.Struct({
  preference_set: EnvironmentDefaultsPreferenceSetSchema,
}).annotate({
  description:
    'A request to replace the default settings for an environment. Send `preference_set` as `null` to clear the defaults.',
  jsonSchemaExamples: [
    {
      preference_set: {
        categories: { marketing: false },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
    },
  ],
})

export type UpsertEnvironmentDefaultsRequest = Schema.Schema.Type<
  typeof UpsertEnvironmentDefaultsRequestSchema
>

export const AuditLogLocationSchema = Schema.NullOr(
  Schema.Struct({
    city: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'The city.' })),
    country_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The country code.' }),
    ),
    region_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The region code.' }),
    ),
  }),
).annotate({
  description: 'The location derived from the request IP address.',
  jsonSchemaExamples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }],
})

export type AuditLogLocation = Schema.Schema.Type<typeof AuditLogLocationSchema>

export const WrappedWorkflowResponseSchema = Schema.Struct({ workflow: WorkflowSchema }).annotate({
  description: 'Wraps the Workflow response under the `workflow` key.',
  jsonSchemaExamples: [
    {
      workflow: {
        active: false,
        categories: ['marketing', 'black-friday'],
        conditions: {
          all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
        },
        created_at: '2022-12-16T19:07:50.027113Z',
        description: 'This is a dummy workflow for demo purposes.',
        environment: 'development',
        key: 'december-16-demo',
        name: 'december-16-demo',
        settings: { override_preferences: true },
        sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
        steps: [
          {
            channel_key: 'in-app-feed',
            channel_type: 'in_app_feed',
            description: 'Main in-app feed',
            name: 'In-app step',
            ref: 'in_app_feed_1',
            template: {
              action_url: '{{ data.onboarding_url }}',
              markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
            },
            type: 'channel',
          },
          { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
          {
            channel_key: 'postmark',
            channel_type: 'email',
            ref: 'email_1',
            template: {
              html_body:
                "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
              settings: { layout_key: 'default' },
              subject: 'Welcome to {{ vars.app_name }}!',
            },
            type: 'channel',
          },
        ],
        tags: ['onboarding', 'growth'],
        trigger_data_json_schema: {
          properties: { onboarding_url: { type: 'string' } },
          required: ['onboarding_url'],
          type: 'object',
        },
        trigger_events: [
          { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
        ],
        trigger_frequency: 'every_trigger',
        updated_at: '2023-02-08T22:15:19.846681Z',
        valid: true,
      },
    },
  ],
})

export type WrappedWorkflowResponse = Schema.Schema.Type<typeof WrappedWorkflowResponseSchema>

export const PaginatedMessageTypeResponseSchema = Schema.Struct({
  entries: Schema.Array(MessageTypeSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of MessageType. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          deleted_at: null,
          description: 'Email message type',
          environment: 'development',
          icon_name: 'email',
          key: 'email',
          name: 'Email',
          owner: 'user',
          preview: '<div>Hello, world!</div>',
          semver: '1.0.0',
          sha: '1234567890',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          variants: [
            {
              fields: [
                {
                  key: 'text_field',
                  label: 'My text field',
                  settings: {
                    description: 'A description of the text field',
                    max_length: 100,
                    min_length: 10,
                    required: true,
                  },
                  type: 'text',
                },
              ],
              key: 'default',
              name: 'Default',
            },
          ],
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedMessageTypeResponse = Schema.Schema.Type<
  typeof PaginatedMessageTypeResponseSchema
>

export const HeadlessAccountChallengeSchema = Schema.Struct({
  algorithm: Schema.Literal('sha256').annotate({ description: 'The hash function to use.' }),
  challenge: Schema.String.annotate({
    description: 'The challenge to hash. It can be used for one account.',
  }),
  difficulty: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'How many leading zero bits the hash must have.',
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the challenge stops being accepted.' }),
}).annotate({
  description:
    'A proof-of-work challenge. Find a nonce for which the SHA-256 hash of `<challenge>:<nonce>` starts with `difficulty` zero bits, then send both when creating the account. A difficulty of 0 means no proof of work is needed right now.',
  jsonSchemaExamples: [
    {
      algorithm: 'sha256',
      challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
      difficulty: 20,
      expires_at: '2026-10-29T12:05:00.000Z',
    },
  ],
})

export type HeadlessAccountChallenge = Schema.Schema.Type<typeof HeadlessAccountChallengeSchema>

export const ExchangeForApiKeyResponseSchema = Schema.Struct({
  api_key: Schema.String.annotate({
    description: 'The API key exchanged from the service token, of the requested `type`.',
  }),
}).annotate({
  description: 'Returns an API key that can be used to make requests to the public API.',
  jsonSchemaExamples: [{ api_key: 'sk_1234567890' }],
})

export type ExchangeForApiKeyResponse = Schema.Schema.Type<typeof ExchangeForApiKeyResponseSchema>

export const GuideScheduledActivationParamsSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
      jsonSchemaExamples: ['2024-03-20T10:00:00Z'],
    }),
  ),
  until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
      jsonSchemaExamples: ['2024-03-21T10:00:00Z'],
    }),
  ),
}).annotate({
  description:
    'A request to schedule the activation of a guide. At least one of from or until must be provided.',
  jsonSchemaExamples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }],
})

export type GuideScheduledActivationParams = Schema.Schema.Type<
  typeof GuideScheduledActivationParamsSchema
>

export const PreviewWorkflowTemplateRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'The actor to reference in the the workflow run.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The data to pass to the workflow template for rendering.',
    }),
  ),
  recipient: RecipientReferenceSchema,
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tenant to associate the workflow with. Must not contain whitespace.',
    }),
  ),
}).annotate({
  description: 'A request to preview a workflow template.',
  jsonSchemaExamples: [
    { actor: 'dnedry', data: { park_id: 1 }, recipient: 'dnedry', tenant: 'acme-corp' },
  ],
})

export type PreviewWorkflowTemplateRequest = Schema.Schema.Type<
  typeof PreviewWorkflowTemplateRequestSchema
>

export const TagsResponseSchema = Schema.Struct({
  entries: Schema.Array(TagSchema).annotate({ description: 'Tags, ordered by name.' }),
}).annotate({
  description: "A list of tags in the project's catalog.",
  jsonSchemaExamples: [
    {
      entries: [
        {
          color: '#3B82F6',
          created_at: '2021-01-01T00:00:00Z',
          description: 'Billing-related workflows',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
    },
  ],
})

export type TagsResponse = Schema.Schema.Type<typeof TagsResponseSchema>

export const TranslationRequestSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
  }),
  format: Schema.Literals(['json', 'po']).annotate({
    description:
      'Indicates whether content is a JSON encoded object string or a string in the PO format.',
    jsonSchemaExamples: ['json'],
  }),
}).annotate({
  description:
    'A translation object with a content attribute used to update or create a translation.',
  jsonSchemaExamples: [{ content: '{"hello":"Hello, world!"}', format: 'json' }],
})

export type TranslationRequest = Schema.Schema.Type<typeof TranslationRequestSchema>

export const WrappedTranslationRequestRequestSchema = Schema.Struct({
  translation: TranslationRequestSchema,
}).annotate({
  description: 'Wraps the TranslationRequest request under the translation key.',
  jsonSchemaExamples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
})

export type WrappedTranslationRequestRequest = Schema.Schema.Type<
  typeof WrappedTranslationRequestRequestSchema
>

export const PaginatedWorkflowResponseSchema = Schema.Struct({
  entries: Schema.Array(WorkflowSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Workflow. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedWorkflowResponse = Schema.Schema.Type<typeof PaginatedWorkflowResponseSchema>

export const MemberSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the member joined the account.' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the member.',
  }),
  role: Schema.Literals([
    'owner',
    'admin',
    'member',
    'production_only_member',
    'billing',
    'support',
  ]).annotate({ description: "The member's role in the account." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the member was last updated.' }),
  user: MemberUserSchema,
}).annotate({
  description: 'A member of the account.',
  jsonSchemaExamples: [
    {
      created_at: '2024-01-15T10:30:00Z',
      id: 'd4b8e8e0-1234-5678-9abc-def012345678',
      role: 'admin',
      updated_at: '2024-06-20T14:45:00Z',
      user: {
        avatar_url: 'https://www.gravatar.com/avatar/abc123',
        created_at: '2024-01-10T08:00:00Z',
        email: 'jane@example.com',
        id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
        name: 'Jane Doe',
        updated_at: '2024-06-18T12:00:00Z',
      },
    },
  ],
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const PaginatedMemberResponseSchema = Schema.Struct({
  entries: Schema.Array(MemberSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Member. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          created_at: '2024-01-15T10:30:00Z',
          id: 'd4b8e8e0-1234-5678-9abc-def012345678',
          role: 'admin',
          updated_at: '2024-06-20T14:45:00Z',
          user: {
            avatar_url: 'https://www.gravatar.com/avatar/abc123',
            created_at: '2024-01-10T08:00:00Z',
            email: 'jane@example.com',
            id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
            name: 'Jane Doe',
            updated_at: '2024-06-18T12:00:00Z',
          },
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedMemberResponse = Schema.Schema.Type<typeof PaginatedMemberResponseSchema>

export const PaginatedAuditLogResponseSchema = Schema.Struct({
  entries: Schema.Array(AuditLogSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          action: 'workflow.updated',
          actor: {
            email: 'ada@example.com',
            id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
            name: 'Ada Lovelace',
          },
          agent_session_id: null,
          environment: 'development',
          id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
          inserted_at: '2026-10-15T18:04:00Z',
          ip_address: '203.0.113.10',
          location: { city: 'New York', country_code: 'US', region_code: 'NY' },
          project_id: '11111111-2222-3333-4444-555555555555',
          request_id: 'req_01HZX',
          request_source: 'dashboard',
          resource: {
            id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
            identifier: 'welcome',
            type: 'workflow',
          },
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedAuditLogResponse = Schema.Schema.Type<typeof PaginatedAuditLogResponseSchema>

export const SourcesResponseSchema = Schema.Struct({
  entries: Schema.Array(
    Schema.Struct({
      custom_image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Custom image URL for the source.' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Source description.' }),
      ),
      environment_settings: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, SourceEnvironmentSettingsSchema)).annotate({
          description:
            'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
        }),
      ),
      key: Schema.String.annotate({ description: 'Source key.' }),
      name: Schema.String.annotate({ description: 'Source display name.' }),
    }).annotate({ description: 'A source summary.' }),
  ).annotate({ description: 'Sources.' }),
}).annotate({
  description: 'Sources connected to the project.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          custom_image_url: null,
          description: 'Receives webhook events',
          key: 'webhook',
          name: 'Webhook',
        },
      ],
    },
  ],
})

export type SourcesResponse = Schema.Schema.Type<typeof SourcesResponseSchema>

export const AuditLogResourceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The stored id of the resource. External user and object ids are not UUIDs.',
  }),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
      jsonSchemaExamples: ['welcome'],
    }),
  ),
  type: Schema.Literals([
    'account',
    'account_user',
    'api_key',
    'asset',
    'audience',
    'broadcast',
    'channel',
    'channel_group',
    'email_layout',
    'environment',
    'environment_defaults',
    'event_action_mapping',
    'external_audience',
    'goal',
    'guide',
    'guide_group',
    'invite',
    'member',
    'message_type',
    'object',
    'partial',
    'permission_group',
    'preference_category',
    'preference_center',
    'preference_center_domain',
    'reusable_request',
    'service_token',
    'signing_key',
    'source',
    'subscription',
    'tag',
    'translation',
    'user',
    'variable',
    'view',
    'webhook',
    'workflow',
    'unknown',
  ]).annotate({ description: 'The type of the resource.', jsonSchemaExamples: ['workflow'] }),
}).annotate({
  description:
    'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
  jsonSchemaExamples: [
    { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
  ],
})

export type AuditLogResource = Schema.Schema.Type<typeof AuditLogResourceSchema>

export const PaginatedWarehouseResponseSchema = Schema.Struct({
  entries: Schema.Array(WarehouseSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Warehouse. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          connection_error: null,
          connection_settings: {
            database: 'ANALYTICS',
            host: 'acme.snowflakecomputing.com',
            port: 443,
            username: 'KNOCK',
          },
          connection_status: 'connected',
          created_at: '2026-10-01T12:00:00Z',
          key: 'analytics',
          last_tested_at: '2026-11-01T12:00:00Z',
          name: 'Analytics',
          type: 'snowflake',
          updated_at: '2026-11-01T12:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedWarehouseResponse = Schema.Schema.Type<typeof PaginatedWarehouseResponseSchema>

export const HeadlessAccountStatusSchema = Schema.Struct({
  expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When an unclaimed account is deleted, or null once it has been claimed.',
  }),
  status: Schema.Literals(['provisioning', 'unclaimed', 'claimed', 'expired']).annotate({
    description:
      'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
  }),
  usage_limits: Schema.Struct({
    message_limit: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many messages the account can send.',
    }),
    workflow_run_limit: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'How many workflow runs, one per recipient, the account can trigger.',
    }),
  }).annotate({
    description:
      'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
  }),
}).annotate({
  description: 'Where a headless account stands, from the point of view of the agent.',
  jsonSchemaExamples: [
    {
      expires_at: '2026-10-29T12:00:00.000Z',
      status: 'unclaimed',
      usage_limits: { message_limit: 100, workflow_run_limit: 100 },
    },
  ],
})

export type HeadlessAccountStatus = Schema.Schema.Type<typeof HeadlessAccountStatusSchema>

export const WrappedReusableRequestRequestRequestSchema = Schema.Struct({
  reusable_request: ReusableRequestRequestSchema,
}).annotate({
  description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
  jsonSchemaExamples: [
    {
      reusable_request: {
        description: 'Loads a user from the API.',
        name: 'Fetch user',
        settings: {
          body: null,
          headers: [{ key: 'X-API-Key', value: '1234567890' }],
          method: 'get',
          query_params: [{ key: 'key', value: 'value' }],
          response_path: null,
          signing_key: null,
          url: 'https://example.com',
        },
        type: 'http_fetch',
      },
    },
  ],
})

export type WrappedReusableRequestRequestRequest = Schema.Schema.Type<
  typeof WrappedReusableRequestRequestRequestSchema
>

export const RequestTemplateHeadersStringSchema = Schema.String.annotate({
  description: 'A template string that should resolve to a JSON object representing the headers.',
  jsonSchemaExamples: ['{{ data.request_headers }}'],
})

export type RequestTemplateHeadersString = Schema.Schema.Type<
  typeof RequestTemplateHeadersStringSchema
>

export const PreviewWorkflowTemplateResponseSchema = Schema.Struct({
  content_type: Schema.Literals(['email', 'in_app_feed', 'push', 'chat', 'sms', 'http']).annotate({
    description: 'The content type of the preview.',
  }),
  result: Schema.Literals(['success', 'error']).annotate({
    description: 'The result of the preview.',
  }),
  template: Schema.Union([
    EmailTemplateSchema,
    InAppFeedTemplateSchema,
    PushTemplateSchema,
    ChatTemplateSchema,
    SmsTemplateSchema,
    RequestTemplateSchema,
  ]).annotate({ description: 'The rendered template, ready to be previewed.' }),
}).annotate({
  description: 'A response to a preview workflow template request.',
  jsonSchemaExamples: [
    {
      content_type: 'email',
      result: 'success',
      template: {
        html_body:
          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        settings: { layout_key: 'default' },
        subject: 'Welcome to {{ vars.app_name }}',
        text_body:
          'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
      },
    },
  ],
})

export type PreviewWorkflowTemplateResponse = Schema.Schema.Type<
  typeof PreviewWorkflowTemplateResponseSchema
>

export const WrappedPreferenceCategoryResponseSchema = Schema.Struct({
  preference_category: PreferenceCategorySchema,
}).annotate({
  description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
  jsonSchemaExamples: [
    {
      preference_category: {
        created_at: '2021-01-01T00:00:00Z',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedPreferenceCategoryResponse = Schema.Schema.Type<
  typeof WrappedPreferenceCategoryResponseSchema
>

export const WrappedWarehouseSyncRequestRequestSchema = Schema.Struct({
  warehouse_sync: WarehouseSyncRequestSchema,
}).annotate({
  description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
  jsonSchemaExamples: [
    {
      warehouse_sync: {
        change_tracking: { last_modified_column: 'updated_at' },
        mappings: [
          { on_null: 'set_null', source_column: 'id', target_field: 'id' },
          { on_null: 'set_null', source_column: 'email', target_field: 'email' },
        ],
        name: 'Users',
        primary_key_column: 'id',
        source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
        target_type: 'user',
        warehouse_key: 'analytics',
      },
    },
  ],
})

export type WrappedWarehouseSyncRequestRequest = Schema.Schema.Type<
  typeof WrappedWarehouseSyncRequestRequestSchema
>

export const PaginatedChannelGroupResponseSchema = Schema.Struct({
  entries: Schema.Array(ChannelGroupSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of ChannelGroup. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          channel_rules: [
            {
              channel: {
                archived_at: null,
                created_at: '2021-01-01T00:00:00Z',
                custom_icon_url: null,
                id: '01234567-89ab-cdef-0123-456789abcdef',
                key: 'my-sendgrid-channel',
                name: 'My Sendgrid Channel',
                provider: 'sendgrid',
                type: 'email',
                updated_at: '2021-01-01T00:00:00Z',
                visible_in: ['workflow', 'broadcast'],
              },
              created_at: '2021-01-01T00:00:00Z',
              index: 0,
              rule_type: 'always',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          channel_type: 'push',
          created_at: '2021-01-01T00:00:00Z',
          key: 'push-group',
          name: 'Push Notification Group',
          operator: 'any',
          source: 'user',
          updated_at: '2021-01-01T00:00:00Z',
          visible_in: ['workflow', 'broadcast'],
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedChannelGroupResponse = Schema.Schema.Type<
  typeof PaginatedChannelGroupResponseSchema
>

export const WhoamiResponseSchema = Schema.Struct({
  account_features: Schema.Struct({
    batch_items_render_limit_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether batch rendering limits can be configured.' }),
    ),
    custom_branding_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether custom branding can be applied to notifications.',
      }),
    ),
    data_retention_days: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of days data is retained, null for unlimited retention.',
      }),
    ),
    data_warehouse_extension_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether data warehouse integration extensions are available.',
      }),
    ),
    datadog_extension_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether Datadog integration extension is available.',
      }),
    ),
    dsync_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether directory sync functionality is available.',
      }),
    ),
    guides_monthly_notified_recipients_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Monthly limit for guide notification recipients, null for unlimited.',
      }),
    ),
    guides_per_tenant_scope_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether per-tenant scope for guide messages is allowed.',
      }),
    ),
    heap_extension_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether Heap integration extension is available.' }),
    ),
    knock_branding_required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether Knock branding is required to be displayed.',
      }),
    ),
    litmus_email_preview_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether Litmus email preview integration is available.',
      }),
    ),
    message_sent_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Monthly limit for messages sent, null for unlimited.',
      }),
    ),
    new_relic_extension_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether New Relic integration extension is available.',
      }),
    ),
    permission_groups_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether custom permission groups can be created.' }),
    ),
    segment_extension_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether Segment integration extension is available.',
      }),
    ),
    self_serve_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether self-service account management features are available.',
      }),
    ),
    sso_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether single sign-on (SSO) is enabled for the account.',
      }),
    ),
    tenant_preferences_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether tenant-level preferences are supported.' }),
    ),
    translations_allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether multi-language translations are supported.',
      }),
    ),
  }).annotate({ description: 'Account plan features and limits.' }),
  account_name: Schema.String.annotate({ description: 'The display name of the account.' }),
  account_slug: Schema.String.annotate({
    description: 'The unique slug identifier for the account.',
  }),
  service_token_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the service token if authenticated via service token, null for OAuth contexts.',
    }),
  ),
  type: Schema.Literals(['service_token', 'oauth_context']).annotate({
    description:
      'The type of authentication context - either a service token or OAuth user context.',
  }),
  user_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email of the authenticated user if in OAuth context, null for service token contexts.',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the authenticated user if in OAuth context, null for service token contexts.',
    }),
  ),
  user_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the authenticated user if in OAuth context, null for service token contexts.',
    }),
  ),
}).annotate({
  description: 'Information about the current calling scope.',
  jsonSchemaExamples: [
    {
      account_features: {
        batch_items_render_limit_allowed: false,
        custom_branding_allowed: false,
        data_retention_days: 30,
        data_warehouse_extension_allowed: false,
        datadog_extension_allowed: true,
        dsync_allowed: false,
        guides_monthly_notified_recipients_limit: 500,
        guides_per_tenant_scope_allowed: false,
        heap_extension_allowed: false,
        knock_branding_required: true,
        litmus_email_preview_allowed: false,
        message_sent_limit: 10000,
        new_relic_extension_allowed: false,
        permission_groups_allowed: false,
        segment_extension_allowed: false,
        self_serve_allowed: true,
        sso_allowed: false,
        tenant_preferences_allowed: false,
        translations_allowed: false,
      },
      account_name: 'Acme, Inc.',
      account_slug: 'acme',
      service_token_name: 'My Service Token',
      type: 'service_token',
      user_email: null,
      user_id: null,
      user_name: null,
    },
  ],
})

export type WhoamiResponse = Schema.Schema.Type<typeof WhoamiResponseSchema>

export const WebhookRequestSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the webhook should be active.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the webhook.',
    }),
  ),
  event_types: Schema.Array(Schema.String).annotate({
    description:
      'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
  }),
  url: Schema.String.annotate({ description: 'The URL that the webhook will send events to.' }),
}).annotate({
  description: 'The request body for creating or updating an outbound webhook.',
  jsonSchemaExamples: [
    {
      active: true,
      description: 'My webhook endpoint',
      event_types: ['message.sent', 'message.delivered'],
      url: 'https://example.com/webhooks',
    },
  ],
})

export type WebhookRequest = Schema.Schema.Type<typeof WebhookRequestSchema>

export const WrappedWebhookRequestRequestSchema = Schema.Struct({
  webhook: WebhookRequestSchema,
}).annotate({
  description: 'Wraps the WebhookRequest request under the webhook key.',
  jsonSchemaExamples: [
    {
      webhook: {
        active: true,
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        url: 'https://example.com/webhooks',
      },
    },
  ],
})

export type WrappedWebhookRequestRequest = Schema.Schema.Type<
  typeof WrappedWebhookRequestRequestSchema
>

export const WrappedMessageTypeResponseSchema = Schema.Struct({
  message_type: MessageTypeSchema,
}).annotate({
  description: 'Wraps the MessageType response under the `message_type` key.',
  jsonSchemaExamples: [
    {
      message_type: {
        archived_at: null,
        created_at: '2021-01-01T00:00:00Z',
        deleted_at: null,
        description: 'Email message type',
        environment: 'development',
        icon_name: 'email',
        key: 'email',
        name: 'Email',
        owner: 'user',
        preview: '<div>Hello, world!</div>',
        semver: '1.0.0',
        sha: '1234567890',
        updated_at: '2021-01-01T00:00:00Z',
        valid: true,
        variants: [
          {
            fields: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            key: 'default',
            name: 'Default',
          },
        ],
      },
    },
  ],
})

export type WrappedMessageTypeResponse = Schema.Schema.Type<typeof WrappedMessageTypeResponseSchema>

export const PreferenceCategoriesResponseSchema = Schema.Struct({
  entries: Schema.Array(PreferenceCategorySchema).annotate({
    description: 'Preference categories, ordered by name.',
  }),
}).annotate({
  description: "A list of preference categories in the project's catalog.",
  jsonSchemaExamples: [
    {
      entries: [
        { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
      ],
    },
  ],
})

export type PreferenceCategoriesResponse = Schema.Schema.Type<
  typeof PreferenceCategoriesResponseSchema
>

export const PaginatedItemSchemaResponseSchema = Schema.Struct({
  entries: Schema.Array(ItemSchemaSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of ItemSchema. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          item_id: 'accounts',
          item_type: 'object',
          properties: [
            {
              description: "The user's current billing plan.",
              item_type: null,
              key: 'plan',
              preview_text: 'Enterprise',
              type: 'string',
              visible: true,
            },
          ],
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedItemSchemaResponse = Schema.Schema.Type<
  typeof PaginatedItemSchemaResponseSchema
>

export const WrappedMessageTypeRequestRequestSchema = Schema.Struct({
  message_type: MessageTypeRequestSchema,
}).annotate({
  description: 'Wraps the MessageTypeRequest request under the message_type key.',
  jsonSchemaExamples: [
    {
      message_type: {
        description: 'This is a message type',
        name: 'My Message Type',
        preview: '<div>Hello, world!</div>',
        variants: [
          {
            fields: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            key: 'default',
            name: 'Default',
          },
        ],
      },
    },
  ],
})

export type WrappedMessageTypeRequestRequest = Schema.Schema.Type<
  typeof WrappedMessageTypeRequestRequestSchema
>

export const GuideSchema = Schema.Struct({
  activation_url_patterns: Schema.optionalKey(
    Schema.Array(GuideActivationUrlPatternSchema).annotate({
      description:
        'A list of activation url patterns that describe when the guide should be shown.',
    }),
  ),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the guide is active.',
  }),
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the guide was archived.' }),
  ),
  channel_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key of the channel in which the guide exists.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the guide was created.' }),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the guide was deleted.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The slug of the environment in which the guide exists.',
  }),
  guide_audience_conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
    }),
  ),
  key: Schema.String.annotate({
    description:
      'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
  }),
  name: Schema.String.annotate({
    description: 'A name for the guide. Must be at maximum 255 characters in length.',
  }),
  semver: Schema.optionalKey(Schema.String.annotate({ description: 'The semver of the guide.' })),
  sha: Schema.String.annotate({ description: 'The SHA hash of the guide.' }),
  steps: Schema.optionalKey(
    Schema.Array(GuideStepSchema).annotate({
      description: 'A list of guide step objects in the guide.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use tags to organize resources internally within your account. For example, by team or product area.',
    }),
  ),
  target_audience_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the target audience for the guide. When not set, will default to targeting all users.',
    }),
  ),
  target_property_conditions: Schema.optionalKey(
    Schema.Union([ConditionGroupSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the guide. This is derived from the message type of the guide steps.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the guide was last updated.' }),
  valid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the guide is valid.' }),
  ),
}).annotate({
  description:
    'A guide defines an in-app guide that can be displayed to users based on priority and other conditions.',
  jsonSchemaExamples: [
    {
      activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
      active: true,
      archived_at: null,
      channel_key: 'in-app-guide',
      created_at: '2024-01-01T00:00:00Z',
      description: 'A guide to help users get started with the application',
      environment: 'development',
      key: 'getting-started',
      name: 'Getting Started Guide',
      semver: '0.0.1',
      sha: '1234567890',
      steps: [
        {
          name: 'Welcome to the App',
          ref: 'welcome-step',
          schema_key: 'tooltip',
          schema_semver: '1.0.0',
          schema_variant_key: 'default',
          values: { text_field: 'value' },
        },
      ],
      tags: ['onboarding', 'growth'],
      target_audience_key: null,
      target_property_conditions: {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
      type: 'banner',
      updated_at: '2024-01-01T00:00:00Z',
      valid: true,
    },
  ],
})

export type Guide = Schema.Schema.Type<typeof GuideSchema>

export const PaginatedGuideResponseSchema = Schema.Struct({
  entries: Schema.Array(GuideSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Guide. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
          steps: [
            {
              name: 'Welcome to the App',
              ref: 'welcome-step',
              schema_key: 'tooltip',
              schema_semver: '1.0.0',
              schema_variant_key: 'default',
              values: { text_field: 'value' },
            },
          ],
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedGuideResponse = Schema.Schema.Type<typeof PaginatedGuideResponseSchema>

export const ArchiveAudienceResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving an audience.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveAudienceResponse = Schema.Schema.Type<typeof ArchiveAudienceResponseSchema>

export const HeadlessAccountClaimSchema = Schema.Struct({
  claim_url: Schema.String.annotate({
    description:
      'The dashboard link the person opens and signs in with the email given when the claim started.',
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the link and code stop working.' }),
  user_code: Schema.String.annotate({
    description:
      'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
  }),
}).annotate({
  description: 'A claim an agent started for a person, with the link and code to show them.',
  jsonSchemaExamples: [
    {
      claim_url: 'https://dashboard.knock.app/claim-account?token=eyJhbGciOi',
      expires_at: '2026-10-28T12:10:00.000Z',
      user_code: '042917',
    },
  ],
})

export type HeadlessAccountClaim = Schema.Schema.Type<typeof HeadlessAccountClaimSchema>

export const WrappedGuideResponseSchema = Schema.Struct({ guide: GuideSchema }).annotate({
  description: 'Wraps the Guide response under the `guide` key.',
  jsonSchemaExamples: [
    {
      guide: {
        activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
        active: true,
        archived_at: null,
        channel_key: 'in-app-guide',
        created_at: '2024-01-01T00:00:00Z',
        description: 'A guide to help users get started with the application',
        environment: 'development',
        key: 'getting-started',
        name: 'Getting Started Guide',
        semver: '0.0.1',
        sha: '1234567890',
        steps: [
          {
            name: 'Welcome to the App',
            ref: 'welcome-step',
            schema_key: 'tooltip',
            schema_semver: '1.0.0',
            schema_variant_key: 'default',
            values: { text_field: 'value' },
          },
        ],
        tags: ['onboarding', 'growth'],
        target_audience_key: null,
        target_property_conditions: {
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
        type: 'banner',
        updated_at: '2024-01-01T00:00:00Z',
        valid: true,
      },
    },
  ],
})

export type WrappedGuideResponse = Schema.Schema.Type<typeof WrappedGuideResponseSchema>

export const EmailTemplateSettingsSchema = Schema.Struct({
  attachment_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
      jsonSchemaExamples: ['attachments'],
    }),
  ),
  layout_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
      jsonSchemaExamples: ['default'],
    }),
  ),
  pre_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
    }),
  ),
}).annotate({
  description:
    'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
  jsonSchemaExamples: [{ layout_key: 'default' }],
})

export type EmailTemplateSettings = Schema.Schema.Type<typeof EmailTemplateSettingsSchema>

export const EnvironmentSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the environment was created.' }),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of when the environment was deleted.' }),
  ),
  hide_pii_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
  }),
  label_color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The color of the environment label to display in the dashboard.',
    }),
  ),
  last_commit_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The timestamp of the most-recent commit in the environment.' }),
  ),
  name: Schema.String.annotate({
    description: 'A human-readable name for the environment. Cannot exceed 255 characters.',
  }),
  order: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
  }),
  owner: Schema.Literals(['system', 'user']).annotate({
    description:
      "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
    jsonSchemaExamples: ['user'],
  }),
  slug: Schema.String.annotate({
    description: 'A unique slug for the environment. Cannot exceed 255 characters.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of when the environment was last updated.' }),
  visibility: Schema.Literals(['visible', 'hidden']).annotate({
    description: 'Whether the environment is part of the account catalog.',
    jsonSchemaExamples: ['visible'],
  }),
}).annotate({
  description: 'An environment object.',
  jsonSchemaExamples: [
    {
      created_at: '2022-10-31T19:59:03Z',
      deleted_at: null,
      hide_pii_data: false,
      label_color: '#000000',
      last_commit_at: '2022-10-31T19:59:03Z',
      name: 'Development',
      order: 0,
      owner: 'system',
      slug: 'development',
      updated_at: '2022-10-31T19:59:03Z',
      visibility: 'visible',
    },
  ],
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const CommitAllResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the commit operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from committing all changes.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type CommitAllResponse = Schema.Schema.Type<typeof CommitAllResponseSchema>

export const WrappedCommitResponseSchema = Schema.Struct({
  commit: CommitSchema,
  promote_group: PromoteGroupSchema,
}).annotate({
  description: 'Wraps the Commit response under the `commit` key.',
  jsonSchemaExamples: [
    {
      commit: {
        author: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_message: 'This is a commit message',
        created_at: '2021-01-01T00:00:00Z',
        environment: 'development',
        id: '123e4567-e89b-12d3-a456-426614174000',
        promote_group_id: null,
        promoted_from_commit_id: null,
        resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
      },
      promote_group: {
        actor: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_count: 3,
        created_at: '2021-01-01T00:00:00Z',
        id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
        source: 'development',
        source_type: 'environment',
        to_environment: 'production',
      },
    },
  ],
})

export type WrappedCommitResponse = Schema.Schema.Type<typeof WrappedCommitResponseSchema>

export const PaginatedReusableRequestResponseSchema = Schema.Struct({
  entries: Schema.Array(ReusableRequestSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'A paginated list of ReusableRequest. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
          name: 'Fetch user',
          settings: {
            body: null,
            headers: [{ key: 'X-API-Key', value: '1234567890' }],
            method: 'get',
            query_params: [{ key: 'key', value: 'value' }],
            response_path: null,
            signing_key: null,
            url: 'https://example.com',
          },
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedReusableRequestResponse = Schema.Schema.Type<
  typeof PaginatedReusableRequestResponseSchema
>

export const PaginatedCommitResponseSchema = Schema.Struct({
  entries: Schema.Array(CommitSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Commit. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          author: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_message: 'This is a commit message',
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          id: '123e4567-e89b-12d3-a456-426614174000',
          promote_group_id: null,
          promoted_from_commit_id: null,
          resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedCommitResponse = Schema.Schema.Type<typeof PaginatedCommitResponseSchema>

export const WrappedTagResponseSchema = Schema.Struct({ tag: TagSchema }).annotate({
  description: 'Wraps the Tag response under the `tag` key.',
  jsonSchemaExamples: [
    {
      tag: {
        color: '#3B82F6',
        created_at: '2021-01-01T00:00:00Z',
        description: 'Billing-related workflows',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    },
  ],
})

export type WrappedTagResponse = Schema.Schema.Type<typeof WrappedTagResponseSchema>

export const HeadlessAccountCreateRequestSchema = Schema.Struct({
  proof_of_work: Schema.optionalKey(
    Schema.Struct({
      challenge: Schema.String.annotate({ description: 'The challenge, as issued.' }),
      nonce: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'The nonce that solves the challenge, at most 64 bytes.' }),
    }).annotate({
      description: 'A challenge from the challenge endpoint and the nonce that solves it.',
    }),
  ),
}).annotate({
  description: 'The solved proof-of-work challenge, when one is required.',
  jsonSchemaExamples: [
    {
      proof_of_work: {
        challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
        nonce: '1048213',
      },
    },
  ],
})

export type HeadlessAccountCreateRequest = Schema.Schema.Type<
  typeof HeadlessAccountCreateRequestSchema
>

export const PaginatedPartialResponseSchema = Schema.Struct({
  entries: Schema.Array(PartialSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Partial. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
          input_schema: [
            {
              key: 'text_field',
              label: 'My text field',
              settings: {
                description: 'A description of the text field',
                max_length: 100,
                min_length: 10,
                required: true,
              },
              type: 'text',
            },
          ],
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedPartialResponse = Schema.Schema.Type<typeof PaginatedPartialResponseSchema>

export const WrappedGoalAttachmentRequestRequestSchema = Schema.Struct({
  attachment: GoalAttachmentRequestSchema,
}).annotate({
  description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
  jsonSchemaExamples: [{ attachment: { attribution_window_days: 7 } }],
})

export type WrappedGoalAttachmentRequestRequest = Schema.Schema.Type<
  typeof WrappedGoalAttachmentRequestRequestSchema
>

export const PaginatedChannelResponseSchema = Schema.Struct({
  entries: Schema.Array(ChannelSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Channel. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          custom_icon_url: null,
          id: '01234567-89ab-cdef-0123-456789abcdef',
          key: 'my-sendgrid-channel',
          name: 'My Sendgrid Channel',
          provider: 'sendgrid',
          type: 'email',
          updated_at: '2021-01-01T00:00:00Z',
          visible_in: ['workflow', 'broadcast'],
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedChannelResponse = Schema.Schema.Type<typeof PaginatedChannelResponseSchema>

export const PaginatedEnvironmentResponseSchema = Schema.Struct({
  entries: Schema.Array(EnvironmentSchema).annotate({ description: 'A list of entries.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of Environment. Contains a list of entries and page information.',
  jsonSchemaExamples: [
    {
      entries: [
        {
          created_at: '2022-10-31T19:59:03Z',
          deleted_at: null,
          hide_pii_data: false,
          label_color: '#000000',
          last_commit_at: '2022-10-31T19:59:03Z',
          name: 'Development',
          order: 0,
          owner: 'system',
          slug: 'development',
          updated_at: '2022-10-31T19:59:03Z',
          visibility: 'visible',
        },
      ],
      page_info: { after: null, before: null, page_size: 25 },
    },
  ],
})

export type PaginatedEnvironmentResponse = Schema.Schema.Type<
  typeof PaginatedEnvironmentResponseSchema
>

export const ArchiveBroadcastResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'The result of the archive operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from archiving a broadcast.',
  jsonSchemaExamples: [{ result: 'success' }],
})

export type ArchiveBroadcastResponse = Schema.Schema.Type<typeof ArchiveBroadcastResponseSchema>

export const PromoteAllResponseSchema = Schema.Struct({
  promote_group: Schema.NullOr(PromoteGroupSchema).annotate({
    description: 'A summary of the promote, or null if there were no changes to promote.',
  }),
  result: Schema.String.annotate({
    description: 'The result of the promote operation.',
    jsonSchemaExamples: ['success'],
  }),
}).annotate({
  description: 'The response from promoting all changes.',
  jsonSchemaExamples: [
    {
      promote_group: {
        actor: { email: 'john.doe@example.com', name: 'John Doe' },
        commit_count: 3,
        created_at: '2021-01-01T00:00:00Z',
        id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
        source: 'development',
        source_type: 'environment',
        to_environment: 'production',
      },
      result: 'success',
    },
  ],
})

export type PromoteAllResponse = Schema.Schema.Type<typeof PromoteAllResponseSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1VariablesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const putV1VariablesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(VariableRequestSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteV1VariablesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
})

export const getV1GoalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(GoalSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Goal. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              condition: {
                event: {
                  event_key: 'order.completed',
                  event_type: 'integration_source',
                  integration_source_key: 'stripe',
                  recipient_path: 'body.userId',
                },
                match_conditions: [
                  {
                    conditions: [
                      { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                    ],
                    operator: 'and',
                  },
                ],
              },
              created_at: '2024-06-01T00:00:00Z',
              description: 'Tracks when a trial user converts to paid',
              environment: 'development',
              key: 'trial-conversion',
              name: 'Trial Conversion',
              sha: 'abc123def456',
              updated_at: '2024-06-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ShowWorkflowResponseSchema),
})

export const putV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
      description: 'Wraps the WorkflowRequest request under the workflow key.',
      jsonSchemaExamples: [
        {
          workflow: {
            name: 'My Workflow',
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowSchema }).annotate({
      description: 'Wraps the Workflow response under the `workflow` key.',
      jsonSchemaExamples: [
        {
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const deleteV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
      workflow: WorkflowSchema,
    }).annotate({
      description: 'The response from archiving a workflow.',
      jsonSchemaExamples: [
        {
          result: 'success',
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const getV1CommitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CommitSchema),
})

export const getV1SourcesKeyStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceStatusResponseSchema),
})

export const putV1PartialsPartialKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialRequestSchema }).annotate({
      description: 'Wraps the PartialRequest request under the partial key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            name: 'My Partial',
            type: 'html',
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialSchema }).annotate({
      description: 'Wraps the Partial response under the `partial` key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
})

export const getV1ChannelProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChannelProvidersResponseSchema),
})

export const getV1WhoamiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WhoamiResponseSchema),
})

export const getV1SourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
        ),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SourcesResponseSchema),
})

export const postV1EmailLayoutsPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreviewEmailLayoutRequestSchema),
  response: Schema.toStandardSchemaV1(PreviewEmailLayoutResponseSchema),
})

export const putV1WorkflowsWorkflowKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
      description: 'Wraps the WorkflowRequest request under the workflow key.',
      jsonSchemaExamples: [
        {
          workflow: {
            name: 'My Workflow',
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowSchema }).annotate({
      description: 'Wraps the Workflow response under the `workflow` key.',
      jsonSchemaExamples: [
        {
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const getV1MessageTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(MessageTypeSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of MessageType. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              deleted_at: null,
              description: 'Email message type',
              environment: 'development',
              icon_name: 'email',
              key: 'email',
              name: 'Email',
              owner: 'user',
              preview: '<div>Hello, world!</div>',
              semver: '1.0.0',
              sha: '1234567890',
              updated_at: '2021-01-01T00:00:00Z',
              valid: true,
              variants: [
                {
                  fields: [
                    {
                      key: 'text_field',
                      label: 'My text field',
                      settings: {
                        description: 'A description of the text field',
                        max_length: 100,
                        min_length: 10,
                        required: true,
                      },
                      type: 'text',
                    },
                  ],
                  key: 'default',
                  name: 'Default',
                },
              ],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1GoalsGoalKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoalSchema),
})

export const putV1GoalsGoalKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ goal: GoalRequestSchema }).annotate({
      description: 'Wraps the GoalRequest request under the goal key.',
      jsonSchemaExamples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            description: 'Tracks when a trial user converts to paid',
            name: 'Trial Conversion',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ goal: GoalSchema }).annotate({
      description: 'Wraps the Goal response under the `goal` key.',
      jsonSchemaExamples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1GoalsGoalKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a goal.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1EnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(EnvironmentSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of Environment. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              created_at: '2022-10-31T19:59:03Z',
              deleted_at: null,
              hide_pii_data: false,
              label_color: '#000000',
              last_commit_at: '2022-10-31T19:59:03Z',
              name: 'Development',
              order: 0,
              owner: 'system',
              slug: 'development',
              updated_at: '2022-10-31T19:59:03Z',
              visibility: 'visible',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1EnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEnvironmentRequestSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving an asset.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1AssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(AssetSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Asset. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              asset_type: 'library_asset',
              created_at: '2021-01-01T00:00:00Z',
              filename: 'logo.png',
              id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
              mime_type: 'image/png',
              updated_at: '2021-01-01T00:00:00Z',
              url: 'https://assets.example.com/acc_123/proj_123/asset.png',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1AssetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AssetCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BroadcastSchema),
})

export const putV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['announcement'],
            description: 'A broadcast to all users',
            name: 'My Broadcast',
            settings: { is_commercial: true, override_preferences: false },
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'all-users',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastSchema }).annotate({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const deleteV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a broadcast.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const postV1FeedbackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ feedback: FeedbackSchema }).annotate({
      description: 'Wraps the Feedback response under the `feedback` key.',
      jsonSchemaExamples: [
        {
          feedback: {
            created_at: '2021-01-01T00:00:00Z',
            id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
          },
        },
      ],
    }),
  ),
})

export const postV1TemplatesPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreviewTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(PreviewTemplateResponseSchema),
})

export const putV1GuidesGuideKeyActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuideActivationParamsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideSchema }).annotate({
      description: 'Wraps the Guide response under the `guide` key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1AudiencesAudienceKeyDiscardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ audience: AudienceSchema }).annotate({
      description: 'Wraps the Audience response under the `audience` key.',
      jsonSchemaExamples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1CommitsPromoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      to_environment: Schema.String,
      branch: Schema.optionalKey(Schema.String),
      resource_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ]),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ),
        ]),
      ),
      resource_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      promote_group: Schema.NullOr(PromoteGroupSchema).annotate({
        description: 'A summary of the promote, or null if there were no changes to promote.',
      }),
      result: Schema.String.annotate({
        description: 'The result of the promote operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from promoting all changes.',
      jsonSchemaExamples: [
        {
          promote_group: {
            actor: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_count: 3,
            created_at: '2021-01-01T00:00:00Z',
            id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
            source: 'development',
            source_type: 'environment',
            to_environment: 'production',
          },
          result: 'success',
        },
      ],
    }),
  ),
})

export const putV1WarehouseSyncsWarehouseSyncKeyRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            created_at: '2026-10-01T12:00:00Z',
            description: 'Syncs users from the analytics warehouse',
            enabled: true,
            environment: 'development',
            frequency_minutes: 60,
            has_unpublished_changes: false,
            key: 'users',
            last_failure: null,
            last_published_at: '2026-11-01T12:00:00Z',
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            publish_error: null,
            sha: 'abc123def456',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            status: 'live',
            target: null,
            target_type: 'user',
            updated_at: '2026-11-01T12:00:00Z',
            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
})

export const getV1GuidesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(GuideSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Guide. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
              active: true,
              archived_at: null,
              channel_key: 'in-app-guide',
              created_at: '2024-01-01T00:00:00Z',
              description: 'A guide to help users get started with the application',
              environment: 'development',
              key: 'getting-started',
              name: 'Getting Started Guide',
              semver: '0.0.1',
              sha: '1234567890',
              steps: [
                {
                  name: 'Welcome to the App',
                  ref: 'welcome-step',
                  schema_key: 'tooltip',
                  schema_semver: '1.0.0',
                  schema_variant_key: 'default',
                  values: { text_field: 'value' },
                },
              ],
              tags: ['onboarding', 'growth'],
              target_audience_key: null,
              target_property_conditions: {
                all: [
                  {
                    argument: 'some_property',
                    operator: 'equal_to',
                    variable: 'recipient.property',
                  },
                ],
              },
              type: 'banner',
              updated_at: '2024-01-01T00:00:00Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1HeadlessAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HeadlessAccountCreateRequestSchema),
  response: Schema.toStandardSchemaV1(HeadlessAccountSchema),
})

export const getV1AudiencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(AudienceSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Audience. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              created_at: '2024-01-15T10:30:00Z',
              description: 'Customers who signed up in the last 30 days.',
              environment: 'development',
              key: 'new-customers',
              name: 'New customers',
              segments: [
                {
                  conditions: [
                    {
                      argument: '30_days_ago',
                      operator: 'greater_than',
                      property: 'recipient.created_at',
                    },
                  ],
                },
              ],
              sha: 'a1b2c3d4e5f6',
              type: 'dynamic',
              updated_at: '2024-06-20T14:45:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1HeadlessAccountsChallengeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HeadlessAccountChallengeSchema),
})

export const putV1ReusableRequestsReusableRequestKeyDiscardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const getV1TranslationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale_code: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(TranslationSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of Translation. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              content: '{"hello":"Hello, world!"}',
              format: 'json',
              inserted_at: '2021-01-01T00:00:00Z',
              locale_code: 'en',
              namespace: 'my_app',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1TranslationsLocaleCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
      namespace: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ translation: TranslationSchema }).annotate({
      description: 'Wraps the Translation response under the `translation` key.',
      jsonSchemaExamples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1TranslationsLocaleCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      namespace: Schema.String,
      tenant: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ translation: TranslationRequestSchema }).annotate({
      description: 'Wraps the TranslationRequest request under the translation key.',
      jsonSchemaExamples: [
        { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ translation: TranslationSchema }).annotate({
      description: 'Wraps the Translation response under the `translation` key.',
      jsonSchemaExamples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1BroadcastsBroadcastKeyUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastSchema }).annotate({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1GoalsGoalKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ goal: GoalRequestSchema }).annotate({
      description: 'Wraps the GoalRequest request under the goal key.',
      jsonSchemaExamples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            description: 'Tracks when a trial user converts to paid',
            name: 'Trial Conversion',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ goal: GoalSchema }).annotate({
      description: 'Wraps the Goal response under the `goal` key.',
      jsonSchemaExamples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1TagsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: TagRequestSchema }).annotate({
      description: 'Wraps the TagRequest request under the tag key.',
      jsonSchemaExamples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: TagSchema }).annotate({
      description: 'Wraps the Tag response under the `tag` key.',
      jsonSchemaExamples: [
        {
          tag: {
            color: '#3B82F6',
            created_at: '2021-01-01T00:00:00Z',
            description: 'Billing-related workflows',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1TagsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postV1SourcesKeyRehearseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourceRehearseRequestSchema),
  response: Schema.toStandardSchemaV1(SourceRehearseResponseSchema),
})

export const getV1SchemasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_type: Schema.optionalKey(Schema.String),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(ItemSchemaSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of ItemSchema. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              item_id: 'accounts',
              item_type: 'object',
              properties: [
                {
                  description: "The user's current billing plan.",
                  item_type: null,
                  key: 'plan',
                  preview_text: 'Enterprise',
                  type: 'string',
                  visible: true,
                },
              ],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1ChannelGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(ChannelGroupSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of ChannelGroup. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              channel_rules: [
                {
                  channel: {
                    archived_at: null,
                    created_at: '2021-01-01T00:00:00Z',
                    custom_icon_url: null,
                    id: '01234567-89ab-cdef-0123-456789abcdef',
                    key: 'my-sendgrid-channel',
                    name: 'My Sendgrid Channel',
                    provider: 'sendgrid',
                    type: 'email',
                    updated_at: '2021-01-01T00:00:00Z',
                    visible_in: ['workflow', 'broadcast'],
                  },
                  created_at: '2021-01-01T00:00:00Z',
                  index: 0,
                  rule_type: 'always',
                  updated_at: '2021-01-01T00:00:00Z',
                },
              ],
              channel_type: 'push',
              created_at: '2021-01-01T00:00:00Z',
              key: 'push-group',
              name: 'Push Notification Group',
              operator: 'any',
              source: 'user',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1PartialsPartialKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PartialSchema),
})

export const putV1PartialsPartialKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialRequestSchema }).annotate({
      description: 'Wraps the PartialRequest request under the partial key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            name: 'My Partial',
            type: 'html',
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialSchema }).annotate({
      description: 'Wraps the Partial response under the `partial` key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
})

export const deleteV1PartialsPartialKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a partial.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1VariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      type: Schema.optionalKey(Schema.Literals(['public', 'secret'])),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(VariableSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Variable. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              description: 'This is a description of my variable.',
              environment_values: { development: 'dev_value', production: 'prod_value' },
              inserted_at: '2021-01-01T00:00:00Z',
              key: 'my_variable',
              type: 'public',
              updated_at: '2021-01-01T00:00:00Z',
              value: 'my_value',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1GuidesGuideKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GuideSchema),
})

export const putV1GuidesGuideKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideRequestSchema }).annotate({
      description: 'Wraps the GuideRequest request under the guide key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            channel_key: 'in-app-guide',
            description: 'A guide to help users get started with the application',
            name: 'Getting Started Guide',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideSchema }).annotate({
      description: 'Wraps the Guide response under the `guide` key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const deleteV1GuidesGuideKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a guide.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1SourcesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const putV1SourcesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      annotate: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ source: SourceRequestSchema }).annotate({
      description: 'Wraps the SourceRequest request under the source key.',
      jsonSchemaExamples: [
        {
          source: {
            custom_image_url: null,
            description: 'Receives events over HTTP.',
            environment_settings: {
              development: {
                mappings: [],
                settings: {
                  enforce_verification: false,
                  event_type_path: 'body.event',
                  idempotency_key_path: 'body.messageId',
                  preprocess_script: { language: 'javascript', source: 'return event;' },
                  timestamp_path: 'body.timestamp',
                },
              },
            },
            name: 'Universal HTTP Source',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ source: SourceSchema }).annotate({
      description: 'Wraps the Source response under the `source` key.',
      jsonSchemaExamples: [
        {
          source: {
            created_at: '2021-01-01T00:00:00Z',
            custom_image_url: null,
            description: 'Receives events from Segment.',
            environment_settings: {
              development: {
                mappings: [],
                settings: {
                  endpoint: 'https://api.knock.app/integrations/receive/src_123',
                  enforce_idempotency: true,
                  enforce_verification: false,
                  event_type_path: 'body.event',
                  handle_identifies: true,
                  idempotency_key_path: 'body.messageId',
                  preprocess_script: { language: 'javascript', source: 'return event;' },
                  timestamp_path: 'body.timestamp',
                },
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
            key: 'segment-source',
            name: 'Segment Source',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1SourcesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
})

export const putV1ReusableRequestsReusableRequestKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            description: 'Loads a user from the API.',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            type: 'http_fetch',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1CommitsIdPromoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ commit: CommitSchema, promote_group: PromoteGroupSchema }).annotate({
      description: 'Wraps the Commit response under the `commit` key.',
      jsonSchemaExamples: [
        {
          commit: {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
          promote_group: {
            actor: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_count: 3,
            created_at: '2021-01-01T00:00:00Z',
            id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
            source: 'development',
            source_type: 'environment',
            to_environment: 'production',
          },
        },
      ],
    }),
  ),
})

export const getV1HeadlessAccountsStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HeadlessAccountStatusSchema),
})

export const putV1MessageTypesMessageTypeKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
      jsonSchemaExamples: [
        {
          message_type: {
            description: 'This is a message type',
            name: 'My Message Type',
            preview: '<div>Hello, world!</div>',
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type: MessageTypeSchema }).annotate({
      description: 'Wraps the MessageType response under the `message_type` key.',
      jsonSchemaExamples: [
        {
          message_type: {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  ),
})

export const putV1WorkflowsWorkflowKeyUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowSchema }).annotate({
      description: 'Wraps the Workflow response under the `workflow` key.',
      jsonSchemaExamples: [
        {
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const getV1ChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(ChannelSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Channel. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              archived_at: null,
              created_at: '2021-01-01T00:00:00Z',
              custom_icon_url: null,
              id: '01234567-89ab-cdef-0123-456789abcdef',
              key: 'my-sendgrid-channel',
              name: 'My Sendgrid Channel',
              provider: 'sendgrid',
              type: 'email',
              updated_at: '2021-01-01T00:00:00Z',
              visible_in: ['workflow', 'broadcast'],
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const putV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateEnvironmentRequestSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const deleteV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
    }),
  ),
})

export const getV1PartialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(PartialSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Partial. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              content: '<p>Hello, world!</p>',
              description: 'This is a test partial',
              environment: 'development',
              icon_name: 'icon-name',
              input_schema: [
                {
                  key: 'text_field',
                  label: 'My text field',
                  settings: {
                    description: 'A description of the text field',
                    max_length: 100,
                    min_length: 10,
                    required: true,
                  },
                  type: 'text',
                },
              ],
              inserted_at: '2021-01-01T00:00:00Z',
              key: 'my-partial',
              name: 'My Partial',
              type: 'html',
              updated_at: '2021-01-01T00:00:00Z',
              valid: true,
              visual_block_enabled: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1ChannelProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ChannelProviderSchema),
})

export const putV1WarehouseSyncsWarehouseSyncKeySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WarehouseSyncSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            created_at: '2026-10-01T12:00:00Z',
            description: 'Syncs users from the analytics warehouse',
            enabled: true,
            environment: 'development',
            frequency_minutes: 60,
            has_unpublished_changes: false,
            key: 'users',
            last_failure: null,
            last_published_at: '2026-11-01T12:00:00Z',
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            publish_error: null,
            sha: 'abc123def456',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            status: 'live',
            target: null,
            target_type: 'user',
            updated_at: '2026-11-01T12:00:00Z',
            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
})

export const getV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageTypeSchema),
})

export const putV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
      jsonSchemaExamples: [
        {
          message_type: {
            description: 'This is a message type',
            name: 'My Message Type',
            preview: '<div>Hello, world!</div>',
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message_type: MessageTypeSchema }).annotate({
      description: 'Wraps the MessageType response under the `message_type` key.',
      jsonSchemaExamples: [
        {
          message_type: {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            variants: [
              {
                fields: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                key: 'default',
                name: 'Default',
              },
            ],
          },
        },
      ],
    }),
  ),
})

export const getV1MembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const deleteV1MembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getV1AudiencesAudienceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AudienceSchema),
})

export const putV1AudiencesAudienceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ audience: AudienceRequestSchema }).annotate({
      description: 'Wraps the AudienceRequest request under the audience key.',
      jsonSchemaExamples: [
        {
          audience: {
            description: 'Users on the premium plan',
            name: 'Premium users',
            segments: [
              {
                conditions: [
                  { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                ],
              },
            ],
            type: 'dynamic',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ audience: AudienceSchema }).annotate({
      description: 'Wraps the Audience response under the `audience` key.',
      jsonSchemaExamples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1AudiencesAudienceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving an audience.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      event_type: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(WebhookSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Webhook. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              active: true,
              created_at: '2021-01-01T00:00:00Z',
              description: 'My webhook endpoint',
              event_types: ['message.sent', 'message.delivered'],
              id: '01234567-89ab-cdef-0123-456789abcdef',
              updated_at: '2021-01-01T00:00:00Z',
              url: 'https://example.com/webhooks',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
      description: 'Wraps the WebhookRequest request under the webhook key.',
      jsonSchemaExamples: [
        {
          webhook: {
            active: true,
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook: WebhookSchema }).annotate({
      description: 'Wraps the Webhook response under the `webhook` key.',
      jsonSchemaExamples: [
        {
          webhook: {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  ),
})

export const putV1PartialsPartialKeyDiscardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialSchema }).annotate({
      description: 'Wraps the Partial response under the `partial` key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
})

export const getV1PreferenceCenterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The preference center configuration document.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the preference center is enabled for recipients.',
        }),
      ),
    }).annotate({
      description: 'The preference center configuration for a single environment.',
      jsonSchemaExamples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
  ),
})

export const putV1PreferenceCenterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.Struct({}).annotate({
        description: 'The preference center configuration document.',
      }),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the preference center is enabled for recipients.',
        }),
      ),
    }).annotate({
      description: 'A preference center configuration payload.',
      jsonSchemaExamples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The preference center configuration document.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the preference center is enabled for recipients.',
        }),
      ),
    }).annotate({
      description: 'The preference center configuration for a single environment.',
      jsonSchemaExamples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
  ),
})

export const putV1CommitsIdRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ commit: CommitSchema }).annotate({
      description: 'The response from reverting a commit, with the new commit under `commit`.',
      jsonSchemaExamples: [
        {
          commit: {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
        },
      ],
    }),
  ),
})

export const getV1CommitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      promoted: Schema.optionalKey(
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
      resource_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ]),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ),
        ]),
      ),
      resource_id: Schema.optionalKey(Schema.String),
      promote_group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      promoted_from_environment: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(CommitSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Commit. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              author: { email: 'john.doe@example.com', name: 'John Doe' },
              commit_message: 'This is a commit message',
              created_at: '2021-01-01T00:00:00Z',
              environment: 'development',
              id: '123e4567-e89b-12d3-a456-426614174000',
              promote_group_id: null,
              promoted_from_commit_id: null,
              resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const putV1CommitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
      resource_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ]),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ),
        ]),
      ),
      resource_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the commit operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from committing all changes.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const postV1HeadlessAccountsClaimHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HeadlessAccountClaimRequestSchema),
  response: Schema.toStandardSchemaV1(HeadlessAccountClaimSchema),
})

export const getV1WarehousesWarehouseKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WarehouseSchema),
})

export const getV1BillingSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BillingSummarySchema),
})

export const getV1WarehouseSyncsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(WarehouseSyncSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of WarehouseSync. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              change_tracking: { last_modified_column: 'updated_at' },
              created_at: '2026-10-01T12:00:00Z',
              description: 'Syncs users from the analytics warehouse',
              enabled: true,
              environment: 'development',
              frequency_minutes: 60,
              has_unpublished_changes: false,
              key: 'users',
              last_failure: null,
              last_published_at: '2026-11-01T12:00:00Z',
              mappings: [
                { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                { on_null: 'preserve', source_column: 'name', target_field: 'name' },
              ],
              name: 'Users',
              primary_key_column: 'id',
              publish_error: null,
              sha: 'abc123def456',
              source: {
                mode: 'sql',
                query: 'SELECT id, email, name, updated_at FROM analytics.users',
              },
              status: 'live',
              target: null,
              target_type: 'user',
              updated_at: '2026-11-01T12:00:00Z',
              version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
              warehouse_key: 'analytics',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1SchemasItemTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(Schema.String),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SchemasItemTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(Schema.String),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1BroadcastsBroadcastKeyCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastSchema }).annotate({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const getV1ReusableRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(ReusableRequestSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of ReusableRequest. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              created_at: '2021-01-01T00:00:00Z',
              description: 'Loads a user from the API.',
              environment: 'development',
              key: 'fetch-user',
              name: 'Fetch user',
              settings: {
                body: null,
                headers: [{ key: 'X-API-Key', value: '1234567890' }],
                method: 'get',
                query_params: [{ key: 'key', value: 'value' }],
                response_path: null,
                signing_key: null,
                url: 'https://example.com',
              },
              sha: 'abc123',
              type: 'http_fetch',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentDefaultsSchema),
})

export const putV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpsertEnvironmentDefaultsRequestSchema),
  response: Schema.toStandardSchemaV1(EnvironmentDefaultsSchema),
})

export const getV1BranchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(BranchSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Branch. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              created_at: '2022-10-31T19:59:03Z',
              deleted_at: null,
              last_commit_at: '2022-10-31T19:59:03Z',
              slug: 'feature-branch',
              updated_at: '2022-10-31T19:59:03Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const putV1PartialsPartialKeyUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ partial: PartialSchema }).annotate({
      description: 'Wraps the Partial response under the `partial` key.',
      jsonSchemaExamples: [
        {
          partial: {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
            input_schema: [
              {
                key: 'text_field',
                label: 'My text field',
                settings: {
                  description: 'A description of the text field',
                  max_length: 100,
                  min_length: 10,
                  required: true,
                },
                type: 'text',
              },
            ],
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        },
      ],
    }),
  ),
})

export const getV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ReusableRequestSchema),
})

export const putV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            description: 'Loads a user from the API.',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            type: 'http_fetch',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a reusable request.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1PreferenceCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceCategoriesResponseSchema),
})

export const getV1AuditLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      action: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      actor_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
        ]),
      ),
      resource_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'account',
            'account_user',
            'api_key',
            'asset',
            'audience',
            'broadcast',
            'channel',
            'channel_group',
            'email_layout',
            'environment',
            'environment_defaults',
            'event_action_mapping',
            'external_audience',
            'goal',
            'guide',
            'guide_group',
            'invite',
            'member',
            'message_type',
            'object',
            'partial',
            'permission_group',
            'preference_category',
            'preference_center',
            'preference_center_domain',
            'reusable_request',
            'service_token',
            'signing_key',
            'source',
            'subscription',
            'tag',
            'translation',
            'user',
            'variable',
            'view',
            'webhook',
            'workflow',
          ]),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'account',
                  'account_user',
                  'api_key',
                  'asset',
                  'audience',
                  'broadcast',
                  'channel',
                  'channel_group',
                  'email_layout',
                  'environment',
                  'environment_defaults',
                  'event_action_mapping',
                  'external_audience',
                  'goal',
                  'guide',
                  'guide_group',
                  'invite',
                  'member',
                  'message_type',
                  'object',
                  'partial',
                  'permission_group',
                  'preference_category',
                  'preference_center',
                  'preference_center_domain',
                  'reusable_request',
                  'service_token',
                  'signing_key',
                  'source',
                  'subscription',
                  'tag',
                  'translation',
                  'user',
                  'variable',
                  'view',
                  'webhook',
                  'workflow',
                ]),
              ),
            ),
          ),
        ]),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(AuditLogSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              action: 'workflow.updated',
              actor: {
                email: 'ada@example.com',
                id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
                name: 'Ada Lovelace',
              },
              agent_session_id: null,
              environment: 'development',
              id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
              inserted_at: '2026-10-15T18:04:00Z',
              ip_address: '203.0.113.10',
              location: { city: 'New York', country_code: 'US', region_code: 'NY' },
              project_id: '11111111-2222-3333-4444-555555555555',
              request_id: 'req_01HZX',
              request_source: 'dashboard',
              resource: {
                id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
                identifier: 'welcome',
                type: 'workflow',
              },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailLayoutSchema),
})

export const putV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
      allow_empty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
      jsonSchemaExamples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            name: 'Transactional',
            text_layout: 'Hello, world!',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
      jsonSchemaExamples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      goal_key: Schema.String,
      resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
      resource_key: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ attachment: GoalAttachmentRequestSchema }).annotate({
      description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
      jsonSchemaExamples: [{ attachment: { attribution_window_days: 7 } }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ attachment: GoalResourceAttachmentSchema }).annotate({
      description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
      jsonSchemaExamples: [
        {
          attachment: {
            attribution_window_days: 7,
            goal_key: 'trial-conversion',
            resource_key: 'trial-onboarding',
            resource_type: 'workflow',
          },
        },
      ],
    }),
  ),
})

export const deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      goal_key: Schema.String,
      resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
      resource_key: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the detach operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from detaching a goal.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const putV1BroadcastsBroadcastKeyRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BroadcastRunRequestSchema),
  response: Schema.toStandardSchemaV1(BroadcastRunResponseSchema),
})

export const postV1PartialsPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreviewPartialRequestSchema),
  response: Schema.toStandardSchemaV1(PreviewPartialResponseSchema),
})

export const postV1AssetsUploadsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AssetUploadRequestSchema),
  response: Schema.toStandardSchemaV1(AssetUploadSchema),
})

export const getV1WarehousesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(WarehouseSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of Warehouse. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              connection_error: null,
              connection_settings: {
                database: 'ANALYTICS',
                host: 'acme.snowflakecomputing.com',
                port: 443,
                username: 'KNOCK',
              },
              connection_status: 'connected',
              created_at: '2026-10-01T12:00:00Z',
              key: 'analytics',
              last_tested_at: '2026-11-01T12:00:00Z',
              name: 'Analytics',
              type: 'snowflake',
              updated_at: '2026-11-01T12:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const putV1EmailLayoutsEmailLayoutKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
      jsonSchemaExamples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            name: 'Transactional',
            text_layout: 'Hello, world!',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
      jsonSchemaExamples: [
        {
          email_layout: {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1ReusableRequestsReusableRequestKeyUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
      jsonSchemaExamples: [
        {
          reusable_request: {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
            name: 'Fetch user',
            settings: {
              body: null,
              headers: [{ key: 'X-API-Key', value: '1234567890' }],
              method: 'get',
              query_params: [{ key: 'key', value: 'value' }],
              response_path: null,
              signing_key: null,
              url: 'https://example.com',
            },
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const getV1MembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(MemberSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Member. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              created_at: '2024-01-15T10:30:00Z',
              id: 'd4b8e8e0-1234-5678-9abc-def012345678',
              role: 'admin',
              updated_at: '2024-06-20T14:45:00Z',
              user: {
                avatar_url: 'https://www.gravatar.com/avatar/abc123',
                created_at: '2024-01-10T08:00:00Z',
                email: 'jane@example.com',
                id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
                name: 'Jane Doe',
                updated_at: '2024-06-18T12:00:00Z',
              },
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow_key: Schema.String, step_ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreviewWorkflowTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(PreviewWorkflowTemplateResponseSchema),
})

export const putV1TranslationsLocaleCodeValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ translation: TranslationRequestSchema }).annotate({
      description: 'Wraps the TranslationRequest request under the translation key.',
      jsonSchemaExamples: [
        { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ translation: TranslationSchema }).annotate({
      description: 'Wraps the Translation response under the `translation` key.',
      jsonSchemaExamples: [
        {
          translation: {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const getV1WarehouseSyncsWarehouseSyncKeyRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(WarehouseSyncRunSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              ended_at: '2026-11-01T12:02:30Z',
              error: null,
              id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
              load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
              records_errored: 0,
              records_processed: 1200,
              rows_applied: 1200,
              rows_failed: 0,
              started_at: '2026-11-01T12:00:05Z',
              status: 'completed',
              submitted_at: '2026-11-01T12:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const putV1PreferenceCategoriesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ preference_category: PreferenceCategorySchema }).annotate({
      description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
      jsonSchemaExamples: [
        {
          preference_category: {
            created_at: '2021-01-01T00:00:00Z',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const deleteV1PreferenceCategoriesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const putV1BranchesBranchSlugRebaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchema),
})

export const getV1BroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(BroadcastSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of Broadcast. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              categories: ['marketing', 'promotions'],
              created_at: '2022-12-16T19:07:50.027113Z',
              description: 'Holiday promotion broadcast for December',
              environment: 'development',
              key: 'december-promotion',
              name: 'December Promotion',
              scheduled_at: null,
              sent_at: null,
              settings: { is_commercial: true, override_preferences: false },
              sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
              status: 'draft',
              steps: [
                {
                  channel_key: 'in-app-feed',
                  description: 'Main in-app feed',
                  name: 'In-app step',
                  ref: 'in_app_feed_1',
                  template: {
                    action_url: '{{ vars.app_url }}',
                    markdown_body: 'Hello **{{ recipient.name }}**',
                  },
                  type: 'channel',
                },
              ],
              tags: ['in-review'],
              target_audience_key: 'premium-users',
              updated_at: '2023-02-08T22:15:19.846681Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1WorkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(WorkflowSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description: 'A paginated list of Workflow. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              active: false,
              categories: ['marketing', 'black-friday'],
              conditions: {
                all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
              },
              created_at: '2022-12-16T19:07:50.027113Z',
              description: 'This is a dummy workflow for demo purposes.',
              environment: 'development',
              key: 'december-16-demo',
              name: 'december-16-demo',
              settings: { override_preferences: true },
              sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
              steps: [
                {
                  channel_key: 'in-app-feed',
                  channel_type: 'in_app_feed',
                  description: 'Main in-app feed',
                  name: 'In-app step',
                  ref: 'in_app_feed_1',
                  template: {
                    action_url: '{{ data.onboarding_url }}',
                    markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                  },
                  type: 'channel',
                },
                {
                  ref: 'delay_1',
                  settings: { delay_for: { unit: 'hours', value: 1 } },
                  type: 'delay',
                },
                {
                  channel_key: 'postmark',
                  channel_type: 'email',
                  ref: 'email_1',
                  template: {
                    html_body:
                      "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                    settings: { layout_key: 'default' },
                    subject: 'Welcome to {{ vars.app_name }}!',
                  },
                  type: 'channel',
                },
              ],
              tags: ['onboarding', 'growth'],
              trigger_data_json_schema: {
                properties: { onboarding_url: { type: 'string' } },
                required: ['onboarding_url'],
                type: 'object',
              },
              trigger_events: [
                {
                  audience_action_type: 'member_added',
                  audience_key: 'pro-users',
                  type: 'audience',
                },
              ],
              trigger_frequency: 'every_trigger',
              updated_at: '2023-02-08T22:15:19.846681Z',
              valid: true,
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const putV1WorkflowsWorkflowKeyDiscardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowSchema }).annotate({
      description: 'Wraps the Workflow response under the `workflow` key.',
      jsonSchemaExamples: [
        {
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1GuidesGuideKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideRequestSchema }).annotate({
      description: 'Wraps the GuideRequest request under the guide key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            channel_key: 'in-app-guide',
            description: 'A guide to help users get started with the application',
            name: 'Getting Started Guide',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideSchema }).annotate({
      description: 'Wraps the Guide response under the `guide` key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1WorkflowsWorkflowKeyRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RunWorkflowRequestSchema),
  response: Schema.toStandardSchemaV1(RunWorkflowResponseSchema),
})

export const putV1BroadcastsBroadcastKeySendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BroadcastSendRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastSchema }).annotate({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1GuidesGuideKeyDiscardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideSchema }).annotate({
      description: 'Wraps the Guide response under the `guide` key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1BroadcastsBroadcastKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['announcement'],
            description: 'A broadcast to all users',
            name: 'My Broadcast',
            settings: { is_commercial: true, override_preferences: false },
            steps: [
              {
                channel_key: 'in-app-feed',
                name: 'Channel 1',
                ref: 'channel_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'all-users',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast: BroadcastSchema }).annotate({
      description: 'Wraps the Broadcast response under the `broadcast` key.',
      jsonSchemaExamples: [
        {
          broadcast: {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1GuidesGuideKeyUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ guide: GuideSchema }).annotate({
      description: 'Wraps the Guide response under the `guide` key.',
      jsonSchemaExamples: [
        {
          guide: {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
            steps: [
              {
                name: 'Welcome to the App',
                ref: 'welcome-step',
                schema_key: 'tooltip',
                schema_semver: '1.0.0',
                schema_variant_key: 'default',
                values: { text_field: 'value' },
              },
            ],
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const putV1SchemasItemTypeValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(Schema.String),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
  response: Schema.toStandardSchemaV1(ChannelGroupSchema),
})

export const putV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ channel_group: ChannelGroupRequestSchema }).annotate({
      description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
      jsonSchemaExamples: [
        {
          channel_group: {
            channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
            channel_type: 'push',
            name: 'Push Notification Group',
            operator: 'any',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ channel_group: ChannelGroupSchema }).annotate({
      description: 'Wraps the ChannelGroup response under the `channel_group` key.',
      jsonSchemaExamples: [
        {
          channel_group: {
            channel_rules: [
              {
                channel: {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  custom_icon_url: null,
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  key: 'my-sendgrid-channel',
                  name: 'My Sendgrid Channel',
                  provider: 'sendgrid',
                  type: 'email',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
                created_at: '2021-01-01T00:00:00Z',
                index: 0,
                rule_type: 'always',
                updated_at: '2021-01-01T00:00:00Z',
              },
            ],
            channel_type: 'push',
            created_at: '2021-01-01T00:00:00Z',
            key: 'push-group',
            name: 'Push Notification Group',
            operator: 'any',
            source: 'user',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        },
      ],
    }),
  ),
})

export const deleteV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
})

export const getV1SourcesKeyEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceEventsResponseSchema),
})

export const putV1WarehouseSyncsWarehouseSyncKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
      description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            target_type: 'user',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
      description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            target_type: 'user',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
})

export const getV1SourceProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SourceProvidersResponseSchema),
})

export const putV1AudiencesAudienceKeyValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ audience: AudienceRequestSchema }).annotate({
      description: 'Wraps the AudienceRequest request under the audience key.',
      jsonSchemaExamples: [
        {
          audience: {
            description: 'Users on the premium plan',
            name: 'Premium users',
            segments: [
              {
                conditions: [
                  { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                ],
              },
            ],
            type: 'dynamic',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ audience: AudienceSchema }).annotate({
      description: 'Wraps the Audience response under the `audience` key.',
      jsonSchemaExamples: [
        {
          audience: {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        },
      ],
    }),
  ),
})

export const getV1TagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TagsResponseSchema),
})

export const putV1PreferenceCenterResetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The preference center configuration document.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the preference center is enabled for recipients.',
        }),
      ),
    }).annotate({
      description: 'The preference center configuration for a single environment.',
      jsonSchemaExamples: [
        {
          config: {
            body: 'Select which communications you’d like to receive from us.',
            rows: [
              {
                description: 'Receive promotional and non-essential notifications.',
                name: 'Commercial messages',
                type: 'commercial_subscribed',
              },
            ],
            show_account_name: true,
            title: 'Manage preferences',
          },
          enabled: true,
        },
      ],
    }),
  ),
})

export const postV1ApiKeysExchangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      type: Schema.Literals(['secret', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('secret')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({
        description: 'The API key exchanged from the service token, of the requested `type`.',
      }),
    }).annotate({
      description: 'Returns an API key that can be used to make requests to the public API.',
      jsonSchemaExamples: [{ api_key: 'sk_1234567890' }],
    }),
  ),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
      description: 'Wraps the WebhookRequest request under the webhook key.',
      jsonSchemaExamples: [
        {
          webhook: {
            active: true,
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook: WebhookSchema }).annotate({
      description: 'Wraps the Webhook response under the `webhook` key.',
      jsonSchemaExamples: [
        {
          webhook: {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        },
      ],
    }),
  ),
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.String.annotate({
        description: 'The result of the archive operation.',
        jsonSchemaExamples: ['success'],
      }),
    }).annotate({
      description: 'The response from archiving a webhook.',
      jsonSchemaExamples: [{ result: 'success' }],
    }),
  ),
})

export const getV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      hide_uncommitted_changes: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(WarehouseSyncSchema),
})

export const putV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      commit: Schema.optionalKey(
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
      commit_message: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
      description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            target_type: 'user',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      jsonSchemaExamples: [
        {
          warehouse_sync: {
            change_tracking: { last_modified_column: 'updated_at' },
            created_at: '2026-10-01T12:00:00Z',
            description: 'Syncs users from the analytics warehouse',
            enabled: true,
            environment: 'development',
            frequency_minutes: 60,
            has_unpublished_changes: false,
            key: 'users',
            last_failure: null,
            last_published_at: '2026-11-01T12:00:00Z',
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            publish_error: null,
            sha: 'abc123def456',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            status: 'live',
            target: null,
            target_type: 'user',
            updated_at: '2026-11-01T12:00:00Z',
            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
            warehouse_key: 'analytics',
          },
        },
      ],
    }),
  ),
})

export const postV1GoalsGoalKeyCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ clone: CloneGoalRequestSchema }).annotate({
      description: 'Wraps the CloneGoalRequest request under the clone key.',
      jsonSchemaExamples: [
        {
          clone: {
            environment: 'production',
            key: 'trial-conversion-copy',
            name: 'Trial Conversion Copy',
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ goal: GoalSchema }).annotate({
      description: 'Wraps the Goal response under the `goal` key.',
      jsonSchemaExamples: [
        {
          goal: {
            condition: {
              event: {
                event_key: 'order.completed',
                event_type: 'integration_source',
                integration_source_key: 'stripe',
                recipient_path: 'body.userId',
              },
              match_conditions: [
                {
                  conditions: [
                    { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                  ],
                  operator: 'and',
                },
              ],
            },
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        },
      ],
    }),
  ),
})

export const putV1WorkflowsWorkflowKeyActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Boolean.annotate({
        description:
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({ jsonSchemaExamples: [{ status: true }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow: WorkflowSchema }).annotate({
      description: 'Wraps the Workflow response under the `workflow` key.',
      jsonSchemaExamples: [
        {
          workflow: {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        },
      ],
    }),
  ),
})

export const getV1ChannelsChannelKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_key: Schema.String })),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getV1EmailLayoutsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      branch: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
      ),
      annotate: Schema.optionalKey(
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
      hide_uncommitted_changes: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.Array(EmailLayoutSchema).annotate({ description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    }).annotate({
      description:
        'A paginated list of EmailLayout. Contains a list of entries and page information.',
      jsonSchemaExamples: [
        {
          entries: [
            {
              branding_overrides: {
                dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                dark_primary_color: '#1A1A2E',
                dark_primary_color_contrast: '#FFFFFF',
                primary_color: '#4F46E5',
                primary_color_contrast: '#FFFFFF',
              },
              created_at: '2021-01-01T00:00:00Z',
              environment: 'development',
              footer_links: [{ text: 'Example', url: 'http://example.com' }],
              html_layout: '<html><body>Hello, world!</body></html>',
              key: 'transactional',
              name: 'Transactional',
              sha: '1234567890',
              text_layout: 'Hello, world!',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          page_info: { after: null, before: null, page_size: 25 },
        },
      ],
    }),
  ),
})

export const getV1SourceProvidersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'branding',
                'default_action_mappings',
                'example_payloads',
                'preprocessing_script',
                'static_fields',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceProviderResponseSchema),
})

export const getV1BranchesBranchSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchema),
})

export const postV1BranchesBranchSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchema),
})

export const deleteV1BranchesBranchSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
})

export const getV1SourcesKeyLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
      date: Schema.optionalKey(Schema.String),
      starting_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ending_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      event: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('actions'))),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceLogsResponseSchema),
})

export const getV1GoalsGoalKeyAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.Array(GoalResourceAttachmentSchema).annotate({
        description: "The goal's attachments in the environment.",
      }),
    }).annotate({
      description: "The goal's attachments in the environment.",
      jsonSchemaExamples: [
        {
          attachments: [
            {
              attribution_window_days: 7,
              goal_key: 'trial-conversion',
              resource_key: 'trial-onboarding',
              resource_type: 'workflow',
            },
          ],
        },
      ],
    }),
  ),
})
