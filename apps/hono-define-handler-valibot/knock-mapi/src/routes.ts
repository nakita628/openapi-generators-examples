import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InAppFeedChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      link_tracking: v.pipe(
        v.boolean(),
        v.description('Whether to track link clicks on in-app feed notifications.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'In-app feed channel settings. Only used as configuration as part of a workflow channel step.',
  ),
  v.metadata({ examples: [{ link_tracking: true }] }),
)

export type InAppFeedChannelSettings = v.InferOutput<typeof InAppFeedChannelSettingsSchema>

export const TranslationSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
      ),
    ),
    format: v.pipe(
      v.picklist(['json', 'po']),
      v.description(
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      ),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the translation was created.'),
    ),
    locale_code: v.pipe(v.string(), v.description('The locale code for the translation object.')),
    namespace: v.pipe(
      v.string(),
      v.description(
        'An optional namespace for the translation to help categorize your translations.',
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional tenant identifier to scope the translation to a specific tenant.',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the translation was last updated.'),
    ),
  }),
  v.description('A translation object.'),
  v.metadata({
    examples: [
      {
        content: '{"hello":"Hello, world!"}',
        format: 'json',
        inserted_at: '2021-01-01T00:00:00Z',
        locale_code: 'en',
        namespace: 'my_app',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  }),
)

export type Translation = v.InferOutput<typeof TranslationSchema>

export const FeedbackSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the feedback was received.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the feedback.'),
    ),
  }),
  v.description('Feedback received by Knock.'),
  v.metadata({
    examples: [{ created_at: '2021-01-01T00:00:00Z', id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84' }],
  }),
)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const SourceProvidersResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(
        v.pipe(
          v.object({
            key: v.pipe(v.string(), v.description('Provider key.')),
            provider: v.pipe(
              v.object({
                description: v.pipe(v.string(), v.description('Provider display description.')),
                name: v.pipe(v.string(), v.description('Provider display name.')),
              }),
              v.description('Provider display metadata.'),
            ),
            version: v.pipe(v.string(), v.description('Provider version.')),
          }),
          v.description('A source provider summary.'),
        ),
      ),
      v.description('Source providers.'),
    ),
  }),
  v.description('Source providers available for creating sources.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceProvidersResponse = v.InferOutput<typeof SourceProvidersResponseSchema>

export const SmsChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      link_tracking: v.pipe(
        v.boolean(),
        v.description('Whether to track link clicks on SMS notifications.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'SMS channel settings. Only used as configuration as part of a workflow channel step.',
  ),
  v.metadata({ examples: [{ link_tracking: true }] }),
)

export type SmsChannelSettings = v.InferOutput<typeof SmsChannelSettingsSchema>

export const AssetSchema = v.pipe(
  v.object({
    asset_type: v.pipe(v.string(), v.description('The type of asset.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when this asset was created.'),
    ),
    filename: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The human-readable filename for this asset.')),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID for this asset.'),
    ),
    mime_type: v.pipe(v.string(), v.description('The MIME type for this asset.')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when this asset was last updated.'),
    ),
    url: v.pipe(v.string(), v.description('The public URL for this asset.')),
  }),
  v.description('An uploaded asset file for an account.'),
  v.metadata({
    examples: [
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
  }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const PageInfoSchema = v.pipe(
  v.object({
    after: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The cursor to fetch entries after. Will only be present if there are more entries to fetch.',
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The cursor to fetch entries before. Will only be present if there are more entries to fetch before the current page.',
        ),
      ),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of entries to fetch per-page.'),
    ),
  }),
  v.description('The information about a paginated result.'),
  v.metadata({ examples: [{ after: null, before: null, page_size: 25 }] }),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const PaginatedAssetResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(AssetSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Asset. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedAssetResponse = v.InferOutput<typeof PaginatedAssetResponseSchema>

export const ConditionSchema = v.pipe(
  v.object({
    argument: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The argument to be evaluated. Arguments can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
        ),
        v.metadata({ examples: ['some_property'] }),
      ),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description('The operator to use in the evaluation of the condition.'),
      v.metadata({ examples: ['equal_to'] }),
    ),
    variable: v.pipe(
      v.string(),
      v.description(
        'The variable to be evaluated. Variables can be either static values or dynamic properties. Static values will always be JSON decoded so will support strings, lists, objects, numbers, and booleans. Dynamic values should be path expressions.',
      ),
      v.metadata({ examples: ['recipient.property'] }),
    ),
  }),
  v.description('A condition to be evaluated.'),
  v.metadata({
    examples: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
  }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ConditionGroupAllMatchSchema = v.pipe(
  v.partial(
    v.object({ all: v.pipe(v.array(ConditionSchema), v.description('A list of conditions.')) }),
  ),
  v.description('A group of conditions that must all be met.'),
  v.metadata({
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  }),
)

export type ConditionGroupAllMatch = v.InferOutput<typeof ConditionGroupAllMatchSchema>

export const ConditionGroupAnyMatchSchema = v.pipe(
  v.partial(
    v.object({
      any: v.pipe(
        v.array(v.union([ConditionSchema, ConditionGroupAllMatchSchema])),
        v.description('An array of conditions or nested condition groups to evaluate.'),
      ),
    }),
  ),
  v.description('A group of conditions that any must be met. Can contain nested alls.'),
  v.metadata({
    examples: [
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
  }),
)

export type ConditionGroupAnyMatch = v.InferOutput<typeof ConditionGroupAnyMatchSchema>

export const ConditionGroupSchema = v.pipe(
  v.union([ConditionGroupAllMatchSchema, ConditionGroupAnyMatchSchema]),
  v.description('A group of conditions to be evaluated.'),
  v.metadata({
    examples: [
      {
        all: [{ argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' }],
      },
    ],
  }),
)

export type ConditionGroup = v.InferOutput<typeof ConditionGroupSchema>

export const ReusableRequestSettingsSchema = v.pipe(
  v.object({
    body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The body of the request. Only used for POST or PUT requests.'),
        v.metadata({ examples: ['{"key": "value"}'] }),
      ),
    ),
    data_input_schema: v.optional(
      v.pipe(v.nullable(v.any()), v.description('A JSON schema for inputs the request accepts.')),
    ),
    data_input_values_str: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A JSON string of input values for the request.'),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'A template string that should resolve to a JSON object representing the headers.',
            ),
            v.metadata({ examples: ['{{ data.request_headers }}'] }),
          ),
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The key of the header.'),
                  v.metadata({ examples: ['X-API-Key'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the header.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
              }),
            ),
            v.description(
              'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            ),
            v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
          ),
        ]),
        v.description(
          'The headers of the request. Can be a template string or a list of key-value pairs.',
        ),
        v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
      ),
    ),
    method: v.pipe(
      v.picklist(['get', 'post', 'put', 'delete', 'patch']),
      v.description('The HTTP method of the request.'),
      v.metadata({ examples: ['post'] }),
    ),
    query_params: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'A template string that should resolve to a JSON object representing the query params.',
            ),
            v.metadata({ examples: ['{{ data.request_query_params }}'] }),
          ),
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The key of the query param.'),
                  v.metadata({ examples: ['key'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the query param.'),
                  v.metadata({ examples: ['value'] }),
                ),
              }),
            ),
            v.description(
              'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            ),
            v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
          ),
        ]),
        v.description(
          'The query params of the request. Can be a template string or a list of key-value pairs.',
        ),
        v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
      ),
    ),
    response_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A JSON path into the response that is merged into the workflow data.'),
      ),
    ),
    signing_key: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The signing key used to sign the request.')),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL of the request.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
  }),
  v.description('The HTTP request a reusable request runs.'),
  v.metadata({
    examples: [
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
  }),
)

export type ReusableRequestSettings = v.InferOutput<typeof ReusableRequestSettingsSchema>

export const ReusableRequestSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.nullable(v.union([ConditionGroupSchema, v.nullable(v.any())])),
        v.description('Conditions that must be met before the request runs.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the reusable request was created.'),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An internal note about the reusable request.')),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the reusable request exists.'),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key for the reusable request. Must be 3 to 255 characters and match ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A name for the reusable request.')),
    ),
    settings: ReusableRequestSettingsSchema,
    sha: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The SHA hash of the reusable request.')),
    ),
    type: v.pipe(
      v.literal('http_fetch'),
      v.description('The reusable request type. Only http_fetch is supported.'),
      v.metadata({ examples: ['http_fetch'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the reusable request was last updated.'),
    ),
  }),
  v.description('A reusable HTTP request that workflows can link to.'),
  v.metadata({
    examples: [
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
  }),
)

export type ReusableRequest = v.InferOutput<typeof ReusableRequestSchema>

export const WrappedReusableRequestResponseSchema = v.pipe(
  v.object({ reusable_request: ReusableRequestSchema }),
  v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedReusableRequestResponse = v.InferOutput<
  typeof WrappedReusableRequestResponseSchema
>

export const PushTemplateSchema = v.pipe(
  v.object({
    settings: v.pipe(
      v.object({
        delivery_type: v.pipe(
          v.picklist(['silent', 'content']),
          v.description(
            'The delivery type of the push notification. Set as silent to send a data-only notification. When set to `silent`, no body will be sent.',
          ),
          v.metadata({ examples: ['content'] }),
        ),
        payload_overrides: v.optional(
          v.pipe(
            v.string(),
            v.description('A JSON object that overrides the payload sent to the push provider.'),
            v.metadata({ examples: ['{"name": "John"}'] }),
          ),
        ),
      }),
      v.description(
        'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the push template.',
      ),
    ),
    text_body: v.pipe(
      v.string(),
      v.description('The body of the push notification.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the push notification.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
  }),
  v.description('A push notification template.'),
  v.metadata({
    examples: [
      {
        settings: { delivery_type: 'content', payload_overrides: '{"name": "John"}' },
        text_body: 'Hello, world!',
        title: 'Hello, world!',
      },
    ],
  }),
)

export type PushTemplate = v.InferOutput<typeof PushTemplateSchema>

export const TranslationCommitResourceMetadataSchema = v.pipe(
  v.object({
    locale_code: v.pipe(
      v.string(),
      v.description('The locale code of the translation.'),
      v.metadata({ examples: ['en'] }),
    ),
    namespace: v.pipe(
      v.nullable(v.string()),
      v.description('The namespace of the translation, or null if it has none.'),
      v.metadata({ examples: ['courses'] }),
    ),
    tenant: v.pipe(
      v.nullable(v.string()),
      v.description("The tenant the translation is scoped to, or null if it isn't tenant-scoped."),
      v.metadata({ examples: ['acme'] }),
    ),
  }),
  v.description('Details about the translation a commit changed.'),
  v.metadata({ examples: [{ locale_code: 'en', namespace: 'courses', tenant: null }] }),
)

export type TranslationCommitResourceMetadata = v.InferOutput<
  typeof TranslationCommitResourceMetadataSchema
>

export const CommitResourceSchema = v.pipe(
  v.object({
    identifier: v.pipe(v.string(), v.description('The unique identifier for the resource.')),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.union([TranslationCommitResourceMetadataSchema])),
        v.description(
          'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'audience',
        'email_layout',
        'guide',
        'message_type',
        'partial',
        'reusable_request',
        'translation',
        'workflow',
      ]),
      v.description('The type of the resource object.'),
      v.metadata({ examples: ['workflow'] }),
    ),
  }),
  v.description('The resource object associated with the commit.'),
  v.metadata({
    examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
  }),
)

export type CommitResource = v.InferOutput<typeof CommitResourceSchema>

export const MessageTypeBooleanFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.boolean(),
              v.description('The default value of the boolean field.'),
              v.metadata({ examples: [true] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the boolean field.'),
      ),
    ),
    type: v.pipe(
      v.literal('boolean'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['boolean'] }),
    ),
  }),
  v.description('A boolean field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeBooleanField = v.InferOutput<typeof MessageTypeBooleanFieldSchema>

export const MessageTypeTextFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.string()),
              v.description('The default value of the text field.'),
              v.metadata({ examples: ['A placeholder'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            max_length: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
            min_length: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the text field.'),
      ),
    ),
    type: v.pipe(
      v.literal('text'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['text'] }),
    ),
  }),
  v.description('A text field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeTextField = v.InferOutput<typeof MessageTypeTextFieldSchema>

export const MessageTypeButtonFieldSchema = v.pipe(
  v.object({
    action: MessageTypeTextFieldSchema,
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the button field.'),
      ),
    ),
    text: MessageTypeTextFieldSchema,
    type: v.pipe(
      v.literal('button'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['button'] }),
    ),
  }),
  v.description('A button field used in a message type.'),
  v.metadata({
    examples: [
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
          settings: {
            description: 'A description of the text field in the button',
            required: true,
          },
          type: 'text',
        },
        type: 'button',
      },
    ],
  }),
)

export type MessageTypeButtonField = v.InferOutput<typeof MessageTypeButtonFieldSchema>

export const MessageTypeColorFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.string()),
              v.description('The default hex color value.'),
              v.metadata({ examples: ['#FF0000'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the color field.'),
      ),
    ),
    type: v.pipe(
      v.literal('color'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['color'] }),
    ),
  }),
  v.description(
    'A hex color field (#RGB or #RRGGBB) used in a message type or partial input schema.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeColorField = v.InferOutput<typeof MessageTypeColorFieldSchema>

export const MessageTypeUrlFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.string()),
              v.description('The default value of the URL field.'),
              v.metadata({ examples: ['https://example.com'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the url field.'),
      ),
    ),
    type: v.pipe(
      v.literal('url'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['url'] }),
    ),
  }),
  v.description('A URL field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeUrlField = v.InferOutput<typeof MessageTypeUrlFieldSchema>

export const MessageTypeImageFieldSchema = v.pipe(
  v.object({
    action: MessageTypeTextFieldSchema,
    alt: MessageTypeTextFieldSchema,
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the image field.'),
      ),
    ),
    type: v.pipe(
      v.literal('image'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['image'] }),
    ),
    url: MessageTypeUrlFieldSchema,
  }),
  v.description('An image field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeImageField = v.InferOutput<typeof MessageTypeImageFieldSchema>

export const MessageTypeJsonFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.object({})),
              v.description('The default value of the JSON field.'),
              v.metadata({ examples: [{ key: 'value' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
            schema: v.pipe(
              v.nullable(v.object({})),
              v.description(
                'A JSON schema used to validate the structure of the JSON provided. Must be a valid JSON schema.',
              ),
              v.metadata({ examples: [{ properties: { key: { type: 'string' } } }] }),
            ),
          }),
        ),
        v.description('Settings for the json field.'),
      ),
    ),
    type: v.pipe(
      v.literal('json'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['json'] }),
    ),
  }),
  v.description('A JSON field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeJsonField = v.InferOutput<typeof MessageTypeJsonFieldSchema>

export const MessageTypeListFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.array(v.any())),
              v.description('The default value of the list field.'),
              v.metadata({
                examples: [[{ answer: 'A notification platform', question: 'What is Knock?' }]],
              }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            item_schema: v.pipe(
              v.nullable(v.object({})),
              v.description(
                'A JSON schema used to validate the structure of each item in the list. Must be a valid JSON schema.',
              ),
              v.metadata({
                examples: [
                  {
                    properties: { answer: { type: 'string' }, question: { type: 'string' } },
                    type: 'object',
                  },
                ],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the list field.'),
      ),
    ),
    type: v.pipe(
      v.literal('list'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['list'] }),
    ),
  }),
  v.description('A list field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeListField = v.InferOutput<typeof MessageTypeListFieldSchema>

export const MessageTypeMarkdownFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.string(),
              v.description('The default value of the markdown field.'),
              v.metadata({ examples: ['# Heading\n\nThis is **bold** and this is *italic*.'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the markdown field.'),
      ),
    ),
    type: v.pipe(
      v.literal('markdown'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['markdown'] }),
    ),
  }),
  v.description('A markdown field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeMarkdownField = v.InferOutput<typeof MessageTypeMarkdownFieldSchema>

export const MessageTypeMultiSelectFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          default: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('The default values for the multi-select field.'),
            v.metadata({ examples: [['option1', 'option3']] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: ['A description of the field, used in the UI as a hint text.'],
            }),
          ),
          options: v.pipe(
            v.array(
              v.object({
                label: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The display label for the option.'),
                    v.metadata({ examples: ['Option 1'] }),
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value for the option.'),
                  v.metadata({ examples: ['option1'] }),
                ),
              }),
            ),
            v.description('The available options for the multi-select field.'),
          ),
          placeholder: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['A placeholder for the field.'] }),
          ),
          required: v.pipe(
            v.boolean(),
            v.description('Whether the field is required.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description('Settings for the multi_select field.'),
    ),
    type: v.pipe(
      v.literal('multi_select'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['multi_select'] }),
    ),
  }),
  v.description('A multi-select field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeMultiSelectField = v.InferOutput<typeof MessageTypeMultiSelectFieldSchema>

export const MessageTypeNumberFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.number()),
              v.description('The default numeric value.'),
              v.metadata({ examples: [42] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            max: v.pipe(
              v.nullable(v.number()),
              v.description('Optional inclusive maximum allowed value.'),
            ),
            min: v.pipe(
              v.nullable(v.number()),
              v.description('Optional inclusive minimum allowed value.'),
            ),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
            unit_label: v.pipe(
              v.nullable(v.string()),
              v.description('Optional short label shown after the input (e.g. px, kg).'),
            ),
          }),
        ),
        v.description('Settings for the number field.'),
      ),
    ),
    type: v.pipe(
      v.literal('number'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['number'] }),
    ),
  }),
  v.description(
    'A numeric field used in a message type or partial input schema, with optional min/max bounds and a unit label for display.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeNumberField = v.InferOutput<typeof MessageTypeNumberFieldSchema>

export const MessageTypeSelectFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          default: v.pipe(
            v.nullable(v.string()),
            v.description('The default value for the select field.'),
            v.metadata({ examples: ['option1'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: ['A description of the field, used in the UI as a hint text.'],
            }),
          ),
          options: v.pipe(
            v.array(
              v.object({
                label: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The display label for the option.'),
                    v.metadata({ examples: ['Option 1'] }),
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value for the option.'),
                  v.metadata({ examples: ['option1'] }),
                ),
              }),
            ),
            v.description('The available options for the select field.'),
          ),
          placeholder: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['A placeholder for the field.'] }),
          ),
          required: v.pipe(
            v.boolean(),
            v.description('Whether the field is required.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description('Settings for the select field.'),
    ),
    type: v.pipe(
      v.literal('select'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['select'] }),
    ),
  }),
  v.description('A select field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeSelectField = v.InferOutput<typeof MessageTypeSelectFieldSchema>

export const MessageTypeTextareaFieldSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The unique key of the field.'),
      v.metadata({ examples: ['key'] }),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description('The label of the field.'),
      v.metadata({ examples: ['Label'] }),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.nullable(v.string()),
              v.description('The default value of the textarea field.'),
              v.metadata({ examples: ['A placeholder'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['A description of the field, used in the UI as a hint text.'],
              }),
            ),
            max_length: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
            min_length: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            placeholder: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['A placeholder for the field.'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field is required.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Settings for the textarea field.'),
      ),
    ),
    type: v.pipe(
      v.literal('textarea'),
      v.description('The type of the field.'),
      v.metadata({ examples: ['textarea'] }),
    ),
  }),
  v.description('A textarea field used in a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeTextareaField = v.InferOutput<typeof MessageTypeTextareaFieldSchema>

export const PartialRequestSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.description('The partial content.')),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    icon_name: v.optional(
      v.pipe(v.string(), v.description('The name of the icon to be used in the visual editor.')),
    ),
    input_schema: v.optional(
      v.pipe(
        v.array(
          v.union([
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
        ),
        v.description('The field types available for the partial.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the partial. Must be at maximum 255 characters in length.'),
    ),
    type: v.pipe(
      v.picklist(['html', 'text', 'json', 'markdown']),
      v.description("The partial type. One of 'html', 'json', 'markdown', 'text'."),
    ),
    visual_block_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
        ),
      ),
    ),
  }),
  v.description('A partial object with attributes to update or create a partial.'),
  v.metadata({
    examples: [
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
  }),
)

export type PartialRequest = v.InferOutput<typeof PartialRequestSchema>

export const RecipientReferenceSchema = v.pipe(
  v.union([
    v.pipe(v.string(), v.description('A user ID.'), v.metadata({ examples: ['user_1'] })),
    v.pipe(
      v.object({
        collection: v.pipe(v.string(), v.description('The collection of the object.')),
        id: v.pipe(v.string(), v.description('The ID of the object.')),
      }),
      v.description('An object reference.'),
      v.metadata({ examples: [{ collection: 'projects', id: 'project_1' }] }),
    ),
  ]),
  v.description(
    'A recipient reference, used when referencing a recipient by either their ID (for a user), or by a reference for an object.',
  ),
  v.metadata({ examples: [{ collection: 'projects', id: 'project_1' }] }),
)

export type RecipientReference = v.InferOutput<typeof RecipientReferenceSchema>

export const BrandingOverridesSchema = v.pipe(
  v.nullable(
    v.partial(
      v.strictObject({
        dark_icon_url: v.pipe(
          v.nullable(v.string()),
          v.description('A URL for a dark mode icon override.'),
        ),
        dark_logo_url: v.pipe(
          v.nullable(v.string()),
          v.description('A URL for a dark mode logo override.'),
        ),
        dark_primary_color: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The dark mode primary brand color in hex format.'),
        ),
        dark_primary_color_contrast: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The dark mode contrast color for the primary brand color in hex format.'),
        ),
        icon_url: v.pipe(
          v.nullable(v.string()),
          v.description('A URL for a light mode icon override.'),
        ),
        logo_url: v.pipe(
          v.nullable(v.string()),
          v.description('A URL for a light mode logo override.'),
        ),
        primary_color: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The light mode primary brand color in hex format.'),
        ),
        primary_color_contrast: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The light mode contrast color for the primary brand color in hex format.'),
        ),
        primary_text_color: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The light mode primary text color in hex format.'),
        ),
        secondary_text_color: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#(?:[A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/))),
          v.description('The light mode secondary text color in hex format.'),
        ),
      }),
    ),
  ),
  v.description(
    'Overrides to apply against account branding variables in an email layout, including dark mode-specific values.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type BrandingOverrides = v.InferOutput<typeof BrandingOverridesSchema>

export const EmailLayoutRequestSchema = v.pipe(
  v.object({
    branding_overrides: v.optional(BrandingOverridesSchema),
    footer_links: v.optional(
      v.pipe(
        v.array(
          v.object({
            text: v.pipe(v.string(), v.description('The text to display as the link.')),
            url: v.pipe(v.string(), v.description('The URL to link to.')),
          }),
        ),
        v.description('A list of one or more items to show in the footer of the email layout.'),
      ),
    ),
    html_layout: v.pipe(
      v.string(),
      v.description('The complete HTML or MJML content of the email layout.'),
    ),
    is_mjml: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The friendly name of this email layout.')),
    text_layout: v.pipe(
      v.string(),
      v.description('The complete plain text content of the email layout.'),
    ),
  }),
  v.description('A request to update or create an email layout.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailLayoutRequest = v.InferOutput<typeof EmailLayoutRequestSchema>

export const PreviewEmailLayoutRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, v.nullable(v.any())]),
        v.description('The actor to reference in the preview.'),
      ),
    ),
    data: v.optional(
      v.pipe(v.any(), v.description('The data to pass to the layout for rendering.')),
    ),
    email_layout: EmailLayoutRequestSchema,
    recipient: RecipientReferenceSchema,
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tenant to associate with the preview. Must not contain whitespace.'),
      ),
    ),
    workflow: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            categories: v.optional(
              v.pipe(v.nullable(v.array(v.string())), v.description('Workflow categories.')),
            ),
            key: v.pipe(v.string(), v.description('The workflow key.')),
          }),
        ),
        v.description(
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
        ),
      ),
    ),
  }),
  v.description(
    'A request to preview an email layout, without requiring a layout to be persisted within Knock.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type PreviewEmailLayoutRequest = v.InferOutput<typeof PreviewEmailLayoutRequestSchema>

export const AssetUploadRequestSchema = v.pipe(
  v.object({
    content_length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000000)),
      v.description(
        'The file size in bytes. Maximum is 5 MB. The upload URL is signed for this length.',
      ),
    ),
    filename: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The display name to echo back. The upload request does not store it. Send it again when creating the asset.',
        ),
      ),
    ),
    mime_type: v.pipe(
      v.string(),
      v.description('The MIME type of the file. One of image/jpeg, image/png, or image/gif.'),
      v.metadata({ examples: ['image/png'] }),
    ),
  }),
  v.description('A request for a time-limited URL the client uses to upload an asset file.'),
  v.metadata({
    examples: [{ content_length: 20480, filename: 'logo.png', mime_type: 'image/png' }],
  }),
)

export type AssetUploadRequest = v.InferOutput<typeof AssetUploadRequestSchema>

export const ChannelProviderSettingSchema = v.pipe(
  v.object({
    default: v.pipe(
      v.nullable(v.any()),
      v.description(
        "The value the setting takes when a channel doesn't set it, or null when it has no default.",
      ),
    ),
    enum: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('The values the setting accepts, or null when it accepts any value.'),
    ),
    name: v.pipe(v.string(), v.description("The setting's key in a channel's provider settings.")),
    required: v.pipe(
      v.boolean(),
      v.description('Whether the provider always requires the setting.'),
    ),
    secret: v.pipe(
      v.boolean(),
      v.description(
        'Whether the setting is a secret. Secret values are write-only and never returned.',
      ),
    ),
    type: v.pipe(
      v.picklist(['string', 'boolean', 'integer', 'number', 'object', 'array']),
      v.description("The JSON type of the setting's value."),
    ),
  }),
  v.description("A setting a channel provider takes in a channel's environment settings."),
  v.metadata({
    examples: [
      {
        default: null,
        enum: ['us', 'eu'],
        name: 'region',
        required: true,
        secret: false,
        type: 'string',
      },
    ],
  }),
)

export type ChannelProviderSetting = v.InferOutput<typeof ChannelProviderSettingSchema>

export const ChannelProviderSchema = v.pipe(
  v.object({
    channel_type: v.pipe(
      v.picklist(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http']),
      v.description('The type of channel the provider sends messages through.'),
    ),
    id: v.pipe(v.string(), v.description("The provider's id, used as a channel's `provider`.")),
    name: v.pipe(v.string(), v.description("The provider's display name.")),
    settings: v.pipe(
      v.array(ChannelProviderSettingSchema),
      v.description("The settings the provider takes in a channel's environment settings."),
    ),
  }),
  v.description('A channel provider, with the settings it takes.'),
  v.metadata({
    examples: [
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
  }),
)

export type ChannelProvider = v.InferOutput<typeof ChannelProviderSchema>

export const ChannelProvidersResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ChannelProviderSchema), v.description('Channel providers.')),
  }),
  v.description('Channel providers available for creating channels.'),
  v.metadata({
    examples: [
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
  }),
)

export type ChannelProvidersResponse = v.InferOutput<typeof ChannelProvidersResponseSchema>

export const AuditLogSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.string(),
      v.description('The action that was performed, such as `workflow.updated` or `seat.removed`.'),
      v.metadata({ examples: ['workflow.updated'] }),
    ),
    actor: v.pipe(
      v.nullable(
        v.object({
          email: v.pipe(v.string(), v.description('The email address of the user.')),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique identifier for the user.'),
          ),
          name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the user.'))),
        }),
      ),
      v.description('The Knock user who performed the action.'),
      v.metadata({
        examples: [
          {
            email: 'ada@example.com',
            id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
            name: 'Ada Lovelace',
          },
        ],
      }),
    ),
    agent_session_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The agent session that performed the action, when the source is an agent.'),
    ),
    environment: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The slug of the environment or branch where the action happened. Null for account-level actions.',
      ),
      v.metadata({ examples: ['development'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the audit log entry.'),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the action happened.'),
    ),
    ip_address: v.pipe(
      v.nullable(v.string()),
      v.description('The IP address of the request that performed the action.'),
    ),
    location: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            city: v.pipe(v.nullable(v.string()), v.description('The city.')),
            country_code: v.pipe(v.nullable(v.string()), v.description('The country code.')),
            region_code: v.pipe(v.nullable(v.string()), v.description('The region code.')),
          }),
        ),
      ),
      v.description('The location derived from the request IP address.'),
      v.metadata({ examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }] }),
    ),
    project_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The project the action belongs to. Null for account-level actions.'),
    ),
    request_id: v.pipe(
      v.nullable(v.string()),
      v.description('The id of the request that performed the action.'),
    ),
    request_source: v.pipe(
      v.nullable(v.picklist(['dashboard', 'mapi', 'agent'])),
      v.description('Where the action originated.'),
    ),
    resource: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The stored id of the resource. External user and object ids are not UUIDs.',
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
            ),
            v.metadata({ examples: ['welcome'] }),
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the resource.'),
          v.metadata({ examples: ['workflow'] }),
        ),
      }),
      v.description(
        'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
      ),
      v.metadata({
        examples: [
          { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
        ],
      }),
    ),
  }),
  v.description(
    'An account audit log entry. Commit rows are returned by the commits endpoint. The entry does not include the stored change diff.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const RequestTemplateHeadersSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.description(
        'A template string that should resolve to a JSON object representing the headers.',
      ),
      v.metadata({ examples: ['{{ data.request_headers }}'] }),
    ),
    v.pipe(
      v.array(
        v.object({
          key: v.pipe(
            v.string(),
            v.description('The key of the header.'),
            v.metadata({ examples: ['X-API-Key'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the header.'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        }),
      ),
      v.description(
        'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
      ),
      v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
    ),
  ]),
  v.description(
    'The headers of the request. Can be a template string or a list of key-value pairs.',
  ),
  v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
)

export type RequestTemplateHeaders = v.InferOutput<typeof RequestTemplateHeadersSchema>

export const SendWindowSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.picklist(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
      v.description('The day of the week.'),
    ),
    from: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The start time of the send window.'),
        v.metadata({ examples: ['09:00'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['send', 'do_not_send']),
      v.description('The type of send window.'),
      v.metadata({ examples: ['send'] }),
    ),
    until: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The end time of the send window.'),
        v.metadata({ examples: ['17:00'] }),
      ),
    ),
  }),
  v.description('A send window time for a notification. Describes a single day.'),
  v.metadata({ examples: [{ day: 'monday', from: '09:00', type: 'send', until: '17:00' }] }),
)

export type SendWindow = v.InferOutput<typeof SendWindowSchema>

export const WebhookTemplateSchema = v.pipe(
  v.object({
    body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The body of the request. Only used for POST or PUT requests.'),
        v.metadata({ examples: ['{"key": "value"}'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(
          v.object({
            key: v.pipe(
              v.string(),
              v.description('The key of the header.'),
              v.metadata({ examples: ['X-API-Key'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The value of the header.'),
              v.metadata({ examples: ['1234567890'] }),
            ),
          }),
        ),
        v.description(
          'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
        ),
      ),
    ),
    method: v.pipe(
      v.picklist(['get', 'post', 'put', 'delete', 'patch']),
      v.description('The HTTP method of the webhook.'),
      v.metadata({ examples: ['post'] }),
    ),
    query_params: v.optional(
      v.pipe(
        v.array(
          v.object({
            key: v.pipe(
              v.string(),
              v.description('The key of the query param.'),
              v.metadata({ examples: ['key'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The value of the query param.'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.description(
          'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
        ),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL of the webhook.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  v.description(
    'A webhook template. By default, a webhook step will use the request settings you configured in your webhook channel. You can override this as you see fit on a per-step basis.',
  ),
  v.metadata({
    examples: [
      {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
    ],
  }),
)

export type WebhookTemplate = v.InferOutput<typeof WebhookTemplateSchema>

export const WorkflowWebhookStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('http'),
        v.description('The type of the channel step. Always `http` for webhook steps.'),
        v.metadata({ examples: ['http'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: WebhookTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'A webhook step within a workflow to send an HTTP request to a generic channel. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowWebhookStep = v.InferOutput<typeof WorkflowWebhookStepSchema>

export const InAppFeedTemplateSchema = v.pipe(
  v.object({
    action_buttons: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              action: v.pipe(
                v.string(),
                v.description('The URI for this action.'),
                v.metadata({ examples: ['https://example.com'] }),
              ),
              label: v.pipe(
                v.string(),
                v.description('The label of the action button.'),
                v.metadata({ examples: ['Button 1'] }),
              ),
            }),
            v.description('A single-action button to be rendered in an in-app feed cell.'),
          ),
        ),
        v.description('The action buttons of the in-app feed message.'),
      ),
    ),
    action_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL to navigate to when the in-app feed is tapped. Can be omitted for multi-action templates, where the action buttons will be used instead.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    markdown_body: v.pipe(
      v.string(),
      v.description('The markdown body of the in-app feed.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
  }),
  v.description('An in-app feed template.'),
  v.metadata({
    examples: [
      {
        action_buttons: [{ action: 'https://example.com', label: 'Button 1' }],
        action_url: 'https://example.com',
        markdown_body: 'Hello, world!',
      },
    ],
  }),
)

export type InAppFeedTemplate = v.InferOutput<typeof InAppFeedTemplateSchema>

export const WorkflowInAppFeedStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_overrides: v.optional(
      v.pipe(
        v.union([InAppFeedChannelSettingsSchema, v.nullable(v.any())]),
        v.description('A map of channel overrides for the channel step.'),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('in_app_feed'),
        v.description('The type of the channel step. Always `in_app_feed` for in-app feed steps.'),
        v.metadata({ examples: ['in_app_feed'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: InAppFeedTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'An in-app feed step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowInAppFeedStep = v.InferOutput<typeof WorkflowInAppFeedStepSchema>

export const WorkflowInAppGuideStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_type: v.pipe(
      v.literal('in_app_guide'),
      v.description('The type of the channel step. Always `in_app_guide` for in-app guide steps.'),
      v.metadata({ examples: ['in_app_guide'] }),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    guide_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of the guide to reference. When a recipient executes this step they are added to the managed audience that backs the guide's workflow-derived targeting.",
        ),
        v.metadata({ examples: ['onboarding'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'An in-app guide step within a workflow. References a guide that will be shown to recipients who execute this step. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowInAppGuideStep = v.InferOutput<typeof WorkflowInAppGuideStepSchema>

export const ChatChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      email_based_user_id_resolution: v.pipe(
        v.boolean(),
        v.description(
          "Whether to resolve chat provider user IDs using a Knock user's email address. Only relevant for Slack channels for the time being.",
        ),
        v.metadata({ examples: [true] }),
      ),
      link_tracking: v.pipe(
        v.boolean(),
        v.description('Whether to track link clicks on chat notifications.'),
        v.metadata({ examples: [true] }),
      ),
      link_tracking_uses_short_links: v.pipe(
        v.boolean(),
        v.description(
          'Whether tracked chat links should use compact short URLs instead of long tracked links. Only applied when link tracking is enabled. Not used by WhatsApp, which already uses short links.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'Chat channel settings. Only used as configuration as part of a workflow channel step.',
  ),
  v.metadata({
    examples: [
      {
        email_based_user_id_resolution: true,
        link_tracking: true,
        link_tracking_uses_short_links: true,
      },
    ],
  }),
)

export type ChatChannelSettings = v.InferOutput<typeof ChatChannelSettingsSchema>

export const ChatTemplateSchema = v.pipe(
  v.object({
    json_body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A JSON template for the chat notification message payload. Only present if not using the markdown body.',
        ),
        v.metadata({ examples: ['{"type": "text", "text": "Hello, world!"}'] }),
      ),
    ),
    markdown_body: v.pipe(
      v.string(),
      v.description('The markdown body of the chat template.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
    summary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The summary of the chat template. Used by some chat apps in their push notifications.',
        ),
        v.metadata({ examples: ['Hello, world!'] }),
      ),
    ),
  }),
  v.description('A chat template.'),
  v.metadata({
    examples: [{ json_body: null, markdown_body: '**Hello**, world!', summary: 'Hello, world!' }],
  }),
)

export type ChatTemplate = v.InferOutput<typeof ChatTemplateSchema>

export const WorkflowChatStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_overrides: v.optional(
      v.pipe(
        v.union([ChatChannelSettingsSchema, v.nullable(v.any())]),
        v.description('A map of channel overrides for the channel step.'),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('chat'),
        v.description('The type of the channel step. Always `chat` for chat steps.'),
        v.metadata({ examples: ['chat'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: ChatTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'A chat step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowChatStep = v.InferOutput<typeof WorkflowChatStepSchema>

export const SmsTemplateSchema = v.pipe(
  v.object({
    settings: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.partial(
              v.object({
                payload_overrides: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'A JSON object that overrides the payload sent to the SMS provider.',
                  ),
                  v.metadata({ examples: ['{"name": "John"}'] }),
                ),
                to_number: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'An override for the phone number to send the SMS to. When not set, defaults to `recipient.phone_number`.',
                  ),
                  v.metadata({ examples: ['+1234567890'] }),
                ),
              }),
            ),
            v.description(
              'The [settings](https://docs.knock.app/integrations/sms/settings-and-overrides) for the SMS template.',
            ),
          ),
          v.nullable(v.any()),
        ]),
        v.description('The settings for the SMS template. Can be omitted.'),
      ),
    ),
    text_body: v.pipe(
      v.string(),
      v.description('The message of the SMS.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
  }),
  v.description('An SMS template.'),
  v.metadata({
    examples: [
      {
        settings: { payload_overrides: '{"name": "John"}', to_number: '+1234567890' },
        text_body: 'Hello, world!',
      },
    ],
  }),
)

export type SmsTemplate = v.InferOutput<typeof SmsTemplateSchema>

export const WorkflowSmsStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_overrides: v.optional(
      v.pipe(
        v.union([SmsChannelSettingsSchema, v.nullable(v.any())]),
        v.description('A map of channel overrides for the channel step.'),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('sms'),
        v.description('The type of the channel step. Always `sms` for SMS steps.'),
        v.metadata({ examples: ['sms'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: SmsTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'A SMS step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowSmsStep = v.InferOutput<typeof WorkflowSmsStepSchema>

export const PushChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      token_deregistration: v.pipe(
        v.boolean(),
        v.description(
          'Whether to deregister a push-token when a push send hard bounces. This is to prevent the same token from being used for future pushes.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'Push channel settings. Only used as configuration as part of a workflow channel step.',
  ),
  v.metadata({ examples: [{ token_deregistration: true }] }),
)

export type PushChannelSettings = v.InferOutput<typeof PushChannelSettingsSchema>

export const WorkflowPushStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_overrides: v.optional(
      v.pipe(
        v.union([PushChannelSettingsSchema, v.nullable(v.any())]),
        v.description('A map of channel overrides for the channel step.'),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('push'),
        v.description('The type of the channel step. Always `push` for push steps.'),
        v.metadata({ examples: ['push'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: PushTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'A push step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowPushStep = v.InferOutput<typeof WorkflowPushStepSchema>

export const EmailChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      bcc_address: v.pipe(
        v.nullable(v.string()),
        v.description('The BCC address on email notifications. Supports liquid.'),
        v.metadata({ examples: ['hello@example.com'] }),
      ),
      cc_address: v.pipe(
        v.nullable(v.string()),
        v.description('The CC address on email notifications. Supports liquid.'),
        v.metadata({ examples: ['hello@example.com'] }),
      ),
      from_address: v.pipe(
        v.nullable(v.string()),
        v.description('The email address from which this channel will send. Supports liquid.'),
        v.metadata({ examples: ['hello@example.com'] }),
      ),
      from_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name from which this channel will send. Supports liquid.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      json_overrides: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A JSON template for any custom overrides to merge into the API payload that is sent to the email provider. Supports liquid.',
        ),
        v.metadata({ examples: ['{"some_override": true}'] }),
      ),
      link_tracking: v.pipe(
        v.boolean(),
        v.description('Whether to track link clicks on email notifications.'),
        v.metadata({ examples: [true] }),
      ),
      open_tracking: v.pipe(
        v.boolean(),
        v.description('Whether to track opens on email notifications.'),
        v.metadata({ examples: [true] }),
      ),
      reply_to_address: v.pipe(
        v.nullable(v.string()),
        v.description('The Reply-to address on email notifications. Supports liquid.'),
        v.metadata({ examples: ['hello@example.com'] }),
      ),
      to_address: v.pipe(
        v.string(),
        v.description(
          'The email address to which this channel will send. Defaults to `recipient.email`. Supports liquid.',
        ),
        v.metadata({ examples: ['hello@example.com'] }),
      ),
    }),
  ),
  v.description(
    'Email channel settings. Only used as configuration as part of a workflow channel step.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type EmailChannelSettings = v.InferOutput<typeof EmailChannelSettingsSchema>

export const EmailButtonSetBlockButtonSchema = v.pipe(
  v.object({
    action: v.pipe(v.string(), v.description('The action of the button.')),
    label: v.pipe(v.string(), v.description('The label of the button.')),
    size_attrs: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_fullwidth: v.pipe(v.boolean(), v.description('Whether the button is full width.')),
            size: v.pipe(v.picklist(['sm', 'md', 'lg']), v.description('The size of the button.')),
          }),
        ),
        v.description('The size attributes of the button.'),
      ),
    ),
    style_attrs: v.optional(
      v.pipe(
        v.partial(
          v.object({
            background_color: v.pipe(
              v.string(),
              v.description('The background color of the button.'),
            ),
            border_color: v.pipe(v.string(), v.description('The border color of the button.')),
            border_radius: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The border radius of the button.'),
            ),
            border_width: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The border width of the button.'),
            ),
            text_color: v.pipe(v.string(), v.description('The text color of the button.')),
          }),
        ),
        v.description('The style attributes of the button.'),
      ),
    ),
    variant: v.pipe(
      v.picklist(['solid', 'outline']),
      v.description('The variant of the button.'),
      v.metadata({ examples: ['solid'] }),
    ),
  }),
  v.description('A button in a button set block.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailButtonSetBlockButton = v.InferOutput<typeof EmailButtonSetBlockButtonSchema>

export const EmailButtonSetBlockSchema = v.pipe(
  v.object({
    buttons: v.pipe(
      v.array(EmailButtonSetBlockButtonSchema),
      v.description('A list of buttons in the button set.'),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          column_gap: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The column_gap layout attribute of the block.'),
          ),
          horizontal_align: v.pipe(
            v.picklist(['left', 'center', 'right']),
            v.description('The horizontal alignment of the block.'),
          ),
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    type: v.pipe(
      v.literal('button_set'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['button_set'] }),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description('A button set block in an email template.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailButtonSetBlock = v.InferOutput<typeof EmailButtonSetBlockSchema>

export const EmailDividerBlockSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    type: v.pipe(
      v.literal('divider'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['divider'] }),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description('A divider block in an email template.'),
  v.metadata({
    examples: [
      {
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'divider',
      },
    ],
  }),
)

export type EmailDividerBlock = v.InferOutput<typeof EmailDividerBlockSchema>

export const EmailHtmlBlockSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'The HTML content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    type: v.pipe(
      v.literal('html'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['html'] }),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description('An HTML block in an email template.'),
  v.metadata({
    examples: [
      {
        content: '<p>Hello, world!</p>',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'html',
      },
    ],
  }),
)

export type EmailHtmlBlock = v.InferOutput<typeof EmailHtmlBlockSchema>

export const EmailImageBlockSchema = v.pipe(
  v.object({
    action: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional action URL for the image.')),
    ),
    alt: v.optional(v.pipe(v.nullable(v.string()), v.description('Alt text for the image.'))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          horizontal_align: v.pipe(
            v.picklist(['left', 'center', 'right']),
            v.description('The horizontal alignment of the block.'),
          ),
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    style_attrs: v.optional(
      v.pipe(
        v.partial(
          v.object({
            width: v.pipe(
              v.string(),
              v.description('The width of the image.'),
              v.metadata({ examples: ['100%'] }),
            ),
          }),
        ),
        v.description('The style attributes of the image.'),
      ),
    ),
    type: v.pipe(
      v.literal('image'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['image'] }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the image to display.')),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description('An image block in an email template.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailImageBlock = v.InferOutput<typeof EmailImageBlockSchema>

export const EmailMarkdownBlockSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'The markdown content of the block. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    type: v.pipe(
      v.literal('markdown'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['markdown'] }),
    ),
    variant: v.optional(
      v.pipe(
        v.literal('default'),
        v.description('The flavor of markdown to use for the block.'),
        v.metadata({ examples: ['default'] }),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description('A markdown block in an email template.'),
  v.metadata({
    examples: [
      {
        content: '# Hello, world!',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        type: 'markdown',
      },
    ],
  }),
)

export type EmailMarkdownBlock = v.InferOutput<typeof EmailMarkdownBlockSchema>

export const EmailPartialBlockSchema = v.pipe(
  v.object({
    attrs: v.pipe(v.any(), v.description('The attributes to pass to the partial block.')),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the block.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    key: v.pipe(v.string(), v.description('The key of the partial block to invoke.')),
    layout_attrs: v.optional(
      v.pipe(
        v.object({
          padding_bottom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_bottom layout attribute of the block.'),
          ),
          padding_left: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_left layout attribute of the block.'),
          ),
          padding_right: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_right layout attribute of the block.'),
          ),
          padding_top: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The padding_top layout attribute of the block.'),
          ),
        }),
        v.description('The layout attributes of the block.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the partial block.')),
    type: v.pipe(
      v.literal('partial'),
      v.description('The type of the block.'),
      v.metadata({ examples: ['partial'] }),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the block schema. This is automatically managed by Knock and should not be set manually. Currently all blocks are at version 1.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.description(
    'A partial block in an email template, used to render a reusable partial component.',
  ),
  v.metadata({
    examples: [
      {
        attrs: { foo: 'bar' },
        key: 'my_partial',
        layout_attrs: { padding_bottom: 8, padding_left: 4, padding_right: 4, padding_top: 8 },
        name: 'my_partial',
        type: 'partial',
      },
    ],
  }),
)

export type EmailPartialBlock = v.InferOutput<typeof EmailPartialBlockSchema>

export const EmailVisualBlocksSchema = v.pipe(
  v.array(
    v.union([
      EmailButtonSetBlockSchema,
      EmailDividerBlockSchema,
      EmailHtmlBlockSchema,
      EmailImageBlockSchema,
      EmailMarkdownBlockSchema,
      EmailPartialBlockSchema,
    ]),
  ),
  v.description('The visual blocks that make up the email template.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailVisualBlocks = v.InferOutput<typeof EmailVisualBlocksSchema>

export const EmailTemplateSchema = v.pipe(
  v.object({
    html_body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An HTML or MJML template for the email body. **Required** if `visual_blocks` is not provided. Only one of `html_body` or `visual_blocks` should be set. When `is_mjml` is true, this must contain MJML components. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
        ),
        v.metadata({ examples: ['<p>Hello, world!</p>'] }),
      ),
    ),
    is_mjml: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this template uses MJML format. When true, the template content will be compiled from MJML to HTML. Only valid when the selected layout is also MJML or when no layout is selected.',
        ),
      ),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          attachment_key: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
            ),
            v.metadata({ examples: ['attachments'] }),
          ),
          layout_key: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
            ),
            v.metadata({ examples: ['default'] }),
          ),
          pre_content: v.pipe(
            v.nullable(v.string()),
            v.description(
              'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
            ),
          ),
        }),
      ),
      v.description(
        'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
      ),
      v.metadata({ examples: [{ layout_key: 'default' }] }),
    ),
    subject: v.pipe(
      v.string(),
      v.description(
        'The subject of the email. Supports Liquid templating with variables like `{{ recipient.name }}`, `{{ actor.name }}`, `{{ vars.app_name }}`, `{{ data.custom_field }}`, and `{{ tenant.name }}`. See the [template variables reference](https://docs.knock.app/designing-workflows/template-editor/variables) for available variables.',
      ),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
    text_body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A text template for the email body. When omitted, the email template will be autogenerated from the `html_body` or `visual_blocks`.',
        ),
        v.metadata({ examples: ['Hello, world!'] }),
      ),
    ),
    visual_blocks: v.optional(
      v.pipe(
        v.union([EmailVisualBlocksSchema, v.nullable(v.any())]),
        v.description(
          'The visual blocks that make up the email template. **Required** if `html_body` is not provided. Only one of `html_body` or `visual_blocks` should be set.',
        ),
      ),
    ),
  }),
  v.description('An email message template.'),
  v.metadata({
    examples: [
      {
        html_body:
          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.sign_in_url }}'>Get started here</a>.</p>",
        settings: { layout_key: 'default' },
        subject: 'Welcome to {{ vars.app_name }}',
        text_body:
          'Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} Get started here: {{ data.sign_in_url }}.',
      },
    ],
  }),
)

export type EmailTemplate = v.InferOutput<typeof EmailTemplateSchema>

export const WorkflowEmailStepSchema = v.pipe(
  v.object({
    channel_group_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the channel group to which the channel step will be sending a notification. Either `channel_key` or `channel_group_key` must be provided, but not both.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    channel_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The key of a specific configured channel instance (e.g., 'knock-email', 'postmark', 'sendgrid-marketing') to send the notification through. Either `channel_key` or `channel_group_key` must be provided, but not both.",
        ),
        v.metadata({ examples: ['postmark'] }),
      ),
    ),
    channel_overrides: v.optional(
      v.pipe(
        v.union([EmailChannelSettingsSchema, v.nullable(v.any())]),
        v.description('A map of channel overrides for the channel step.'),
      ),
    ),
    channel_type: v.optional(
      v.pipe(
        v.literal('email'),
        v.description(
          'The category of channel for this step. Always `email` for email steps. This identifies the type of notification (email, sms, push, etc.) while `channel_key` specifies which configured provider instance to use.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this channel step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Send a message to the channel'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Channel'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['channel_step'] }),
    ),
    send_windows: v.optional(
      v.pipe(
        v.nullable(v.array(SendWindowSchema)),
        v.description(
          'A list of send window objects. Must include one send window object per day of the week.',
        ),
      ),
    ),
    template: EmailTemplateSchema,
    type: v.pipe(
      v.literal('channel'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['channel'] }),
    ),
  }),
  v.description(
    'An email step within a workflow. Read more in the [docs](https://docs.knock.app/designing-workflows/channel-step).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowEmailStep = v.InferOutput<typeof WorkflowEmailStepSchema>

export const WorkflowAIAgentStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['AI agent step description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['AI agent step'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['ai_1'] }),
    ),
    settings: v.pipe(
      v.object({
        halt_on_error: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to halt the workflow if the AI fetch fails.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        model: v.pipe(
          v.picklist([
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
          ]),
          v.description('The AI model to use in `provider:model` format.'),
          v.metadata({ examples: ['anthropic:claude-haiku-4-5'] }),
        ),
        request_prompt: v.pipe(
          v.string(),
          v.description('The prompt template for the AI request. Supports Liquid templating.'),
          v.metadata({ examples: ['You are a helpful assistant.'] }),
        ),
        response_schema: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A JSON schema string for structured output. Required when `response_type` is `json`. Must not be set when `response_type` is `text`.',
            ),
            v.metadata({
              examples: ['{"type": "object", "properties": {"summary": {"type": "string"}}}'],
            }),
          ),
        ),
        response_type: v.pipe(
          v.picklist(['text', 'json']),
          v.description('The type of response to expect from the AI model.'),
          v.metadata({ examples: ['text'] }),
        ),
        web_search_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable web search for the AI request.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
      v.description('The settings for the AI agent step.'),
    ),
    type: v.pipe(
      v.literal('ai_agent'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['ai_agent'] }),
    ),
  }),
  v.description(
    "An AI agent function step. Fetches data from an AI model and merges it into the workflow's `data` scope for use in later steps. Supports Liquid templating in the prompt. Read more in the [docs](https://docs.knock.app/designing-workflows/ai-agent-function).",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowAIAgentStep = v.InferOutput<typeof WorkflowAIAgentStepSchema>

export const DurationSchema = v.pipe(
  v.object({
    unit: v.pipe(
      v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
      v.description('The unit of time.'),
      v.metadata({ examples: ['minutes'] }),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The value of the duration.'),
      v.metadata({ examples: [10] }),
    ),
  }),
  v.description('A duration of time, represented as a unit and a value.'),
  v.metadata({ examples: [{ unit: 'minutes', value: 10 }] }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const DelayTimeWindowSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.picklist(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
      v.description('The day of the week.'),
    ),
    from: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The time the window opens. When blank, the window is open all day.'),
        v.metadata({ examples: ['09:00'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['open', 'closed']),
      v.description(
        'Whether the delay can resume on this day. A `closed` day does not support `from` and `until`.',
      ),
      v.metadata({ examples: ['open'] }),
    ),
    until: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time the window closes. When blank, the window is open until the end of the day.',
        ),
        v.metadata({ examples: ['17:00'] }),
      ),
    ),
  }),
  v.description(
    'A time window for a delay step. Describes a single day and when the delay can resume on it.',
  ),
  v.metadata({ examples: [{ day: 'monday', from: '09:00', type: 'open', until: '17:00' }] }),
)

export type DelayTimeWindow = v.InferOutput<typeof DelayTimeWindowSchema>

export const WorkflowDelayStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this delay step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Delay for 10 seconds'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Delay'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['delay_step'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          delay_for: v.pipe(
            v.union([DurationSchema, v.nullable(v.any())]),
            v.description(
              'A duration object that describes how long to wait before proceeding to the next step. Must be 365 days or less.',
            ),
          ),
          delay_until_field_path: v.pipe(
            v.string(),
            v.description(
              'When set will use the path to resolve the delay into a timestamp from the property referenced. The resolved timestamp must be 365 days or less from when the step runs.',
            ),
            v.metadata({ examples: ['recipient.delay_until'] }),
          ),
          delay_until_time_windows: v.pipe(
            v.nullable(v.array(DelayTimeWindowSchema)),
            v.description(
              'A weekly schedule of when the delay can resume. Must include one window per day, and at least one day must be open. Cannot be combined with `delay_for` or `delay_until_field_path`.',
            ),
          ),
          workflow_version_mode: v.pipe(
            v.nullable(v.picklist(['pinned', 'latest'])),
            v.description(
              'Whether the delay is pinned to the opening workflow version or continues on the latest compatible version when the delay elapses. One of: `pinned` or `latest`. New delay steps default to `latest`. Configs that omit the field hydrate as `pinned`.',
            ),
            v.metadata({ examples: ['latest'] }),
          ),
        }),
      ),
      v.description(
        'The settings for the delay step. Set `delay_for` for a fixed delay, `delay_until_field_path` for a dynamic delay, both for a relative delay, or `delay_until_time_windows` to wait until a weekly schedule is open.',
      ),
    ),
    type: v.pipe(
      v.literal('delay'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['delay'] }),
    ),
  }),
  v.description(
    'A delay function step. Read more in the [docs](https://docs.knock.app/designing-workflows/delay-function).',
  ),
  v.metadata({
    examples: [
      {
        conditions: {},
        description: 'Delay for 10 seconds',
        name: 'Delay',
        ref: 'delay_step',
        settings: { delay_for: { unit: 'seconds', value: 10 } },
        type: 'delay',
      },
    ],
  }),
)

export type WorkflowDelayStep = v.InferOutput<typeof WorkflowDelayStepSchema>

export const WorkflowWaitForEventIntegrationSourceEventSchema = v.pipe(
  v.object({
    event_key: v.pipe(
      v.string(),
      v.description('The name of the event to wait for.'),
      v.metadata({ examples: ['order.updated'] }),
    ),
    event_type: v.pipe(
      v.literal('integration_source'),
      v.description('The type of event to wait for.'),
      v.metadata({ examples: ['integration_source'] }),
    ),
    integration_source_key: v.pipe(
      v.string(),
      v.description('The key of the integration source that emits the event to wait for.'),
      v.metadata({ examples: ['segment'] }),
    ),
    recipient_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body. When omitted, a default will be automatically set.',
        ),
        v.metadata({ examples: ['body.userId'] }),
      ),
    ),
  }),
  v.description('An integration source event to wait for.'),
  v.metadata({
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'userId',
      },
    ],
  }),
)

export type WorkflowWaitForEventIntegrationSourceEvent = v.InferOutput<
  typeof WorkflowWaitForEventIntegrationSourceEventSchema
>

export const WorkflowWaitForEventMessageEventSchema = v.pipe(
  v.object({
    event_key: v.pipe(
      v.picklist([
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
      ]),
      v.description('The message lifecycle event to wait for.'),
      v.metadata({ examples: ['interacted'] }),
    ),
    event_type: v.pipe(
      v.literal('message'),
      v.description('The type of event to wait for.'),
      v.metadata({ examples: ['message'] }),
    ),
    source_key: v.pipe(
      v.string(),
      v.description('The key of the message source to scope the wait to.'),
      v.metadata({ examples: ['engagement-workflow'] }),
    ),
    source_type: v.pipe(
      v.picklist(['workflow', 'broadcast', 'guide']),
      v.description('The type of message source to scope the wait to.'),
      v.metadata({ examples: ['workflow'] }),
    ),
  }),
  v.description('A message event to wait for from a message source.'),
  v.metadata({
    examples: [
      {
        event_key: 'interacted',
        event_type: 'message',
        source_key: 'engagement-workflow',
        source_type: 'workflow',
      },
    ],
  }),
)

export type WorkflowWaitForEventMessageEvent = v.InferOutput<
  typeof WorkflowWaitForEventMessageEventSchema
>

export const WorkflowWaitForEventWorkflowEventSchema = v.pipe(
  v.object({
    event_key: v.pipe(
      v.picklist(['started', 'completed']),
      v.description('The workflow lifecycle event to wait for.'),
      v.metadata({ examples: ['completed'] }),
    ),
    event_type: v.pipe(
      v.literal('workflow'),
      v.description('The type of event to wait for.'),
      v.metadata({ examples: ['workflow'] }),
    ),
    source_key: v.pipe(
      v.string(),
      v.description('The key of the workflow whose lifecycle event should match this wait.'),
      v.metadata({ examples: ['onboarding'] }),
    ),
  }),
  v.description(
    'A workflow lifecycle event to wait for from a child workflow run for the same recipient.',
  ),
  v.metadata({
    examples: [{ event_key: 'completed', event_type: 'workflow', source_key: 'onboarding' }],
  }),
)

export type WorkflowWaitForEventWorkflowEvent = v.InferOutput<
  typeof WorkflowWaitForEventWorkflowEventSchema
>

export const WorkflowWaitForEventAudienceEventSchema = v.pipe(
  v.object({
    audience_key: v.pipe(
      v.string(),
      v.description('The key of the audience to wait for membership changes.'),
      v.metadata({ examples: ['vip-users'] }),
    ),
    event_key: v.pipe(
      v.picklist(['enter', 'exit']),
      v.description('The audience membership transition to wait for.'),
      v.metadata({ examples: ['enter'] }),
    ),
    event_type: v.pipe(
      v.literal('audience'),
      v.description('The type of event to wait for.'),
      v.metadata({ examples: ['audience'] }),
    ),
  }),
  v.description(
    'An audience membership event to wait for when a recipient enters or exits an audience.',
  ),
  v.metadata({
    examples: [{ audience_key: 'vip-users', event_key: 'enter', event_type: 'audience' }],
  }),
)

export type WorkflowWaitForEventAudienceEvent = v.InferOutput<
  typeof WorkflowWaitForEventAudienceEventSchema
>

export const WorkflowWaitForEventRecipientEventSchema = v.pipe(
  v.object({
    event_key: v.optional(
      v.pipe(
        v.literal('updated'),
        v.description('Recipient lifecycle event to wait for. Always "updated" today.'),
        v.metadata({ examples: ['updated'] }),
      ),
    ),
    event_type: v.pipe(
      v.literal('recipient'),
      v.description('The type of event to wait for.'),
      v.metadata({ examples: ['recipient'] }),
    ),
  }),
  v.description('A recipient updated event to wait for from the workflow recipient.'),
  v.metadata({ examples: [{ event_key: 'updated', event_type: 'recipient' }] }),
)

export type WorkflowWaitForEventRecipientEvent = v.InferOutput<
  typeof WorkflowWaitForEventRecipientEventSchema
>

export const WorkflowWaitForEventStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Wait for the order to be updated.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Wait for event'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['wait_for_event_1'] }),
    ),
    settings: v.pipe(
      v.union([
        v.pipe(
          v.object({
            event: WorkflowWaitForEventIntegrationSourceEventSchema,
            expires_after: v.optional(
              v.pipe(
                v.union([DurationSchema, v.nullable(v.any())]),
                v.description(
                  'A duration object that describes how long to wait for a matching event before timing out.',
                ),
              ),
            ),
            match_conditions: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      conditions: v.pipe(
                        v.array(ConditionSchema),
                        v.description('A list of conditions.'),
                      ),
                      operator: v.pipe(
                        v.literal('and'),
                        v.description('The operator used to join the conditions in the group.'),
                        v.metadata({ examples: ['and'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'A list of condition groups the incoming event must match to resolve the wait.',
                ),
              ),
            ),
            on_match: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when a matching event is received.'),
                v.metadata({ examples: ['continue'] }),
              ),
            ),
            on_timeout: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when the wait expires before a match.'),
                v.metadata({ examples: ['halt'] }),
              ),
            ),
          }),
          v.description('Settings for waiting on an integration source event.'),
        ),
        v.pipe(
          v.object({
            event: WorkflowWaitForEventMessageEventSchema,
            expires_after: v.optional(
              v.pipe(
                v.union([DurationSchema, v.nullable(v.any())]),
                v.description(
                  'A duration object that describes how long to wait for a matching event before timing out.',
                ),
              ),
            ),
            match_conditions: v.pipe(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      conditions: v.pipe(
                        v.array(ConditionSchema),
                        v.description('A list of conditions.'),
                      ),
                      operator: v.pipe(
                        v.literal('and'),
                        v.description('The operator used to join the conditions in the group.'),
                        v.metadata({ examples: ['and'] }),
                      ),
                    }),
                  ),
                ),
                v.minLength(1),
              ),
              v.description(
                'Required when waiting for a message event. A list of condition groups the incoming event must match to resolve the wait.',
              ),
            ),
            on_match: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when a matching event is received.'),
                v.metadata({ examples: ['continue'] }),
              ),
            ),
            on_timeout: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when the wait expires before a match.'),
                v.metadata({ examples: ['halt'] }),
              ),
            ),
          }),
          v.description('Settings for waiting on a message event.'),
        ),
        v.pipe(
          v.object({
            event: WorkflowWaitForEventWorkflowEventSchema,
            expires_after: v.optional(
              v.pipe(
                v.union([DurationSchema, v.nullable(v.any())]),
                v.description(
                  'A duration object that describes how long to wait for a matching event before timing out.',
                ),
              ),
            ),
            match_conditions: v.pipe(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      conditions: v.pipe(
                        v.array(ConditionSchema),
                        v.description('A list of conditions.'),
                      ),
                      operator: v.pipe(
                        v.literal('and'),
                        v.description('The operator used to join the conditions in the group.'),
                        v.metadata({ examples: ['and'] }),
                      ),
                    }),
                  ),
                ),
                v.minLength(1),
              ),
              v.description(
                'Required when waiting for a workflow event. A list of condition groups the incoming event must match to resolve the wait.',
              ),
            ),
            on_match: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when a matching event is received.'),
                v.metadata({ examples: ['continue'] }),
              ),
            ),
            on_timeout: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when the wait expires before a match.'),
                v.metadata({ examples: ['halt'] }),
              ),
            ),
          }),
          v.description('Settings for waiting on a workflow event.'),
        ),
        v.pipe(
          v.object({
            event: WorkflowWaitForEventAudienceEventSchema,
            expires_after: v.optional(
              v.pipe(
                v.union([DurationSchema, v.nullable(v.any())]),
                v.description(
                  'A duration object that describes how long to wait for a matching event before timing out.',
                ),
              ),
            ),
            match_conditions: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      conditions: v.pipe(
                        v.array(ConditionSchema),
                        v.description('A list of conditions.'),
                      ),
                      operator: v.pipe(
                        v.literal('and'),
                        v.description('The operator used to join the conditions in the group.'),
                        v.metadata({ examples: ['and'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'A list of condition groups the incoming event must match to resolve the wait.',
                ),
              ),
            ),
            on_match: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when a matching event is received.'),
                v.metadata({ examples: ['continue'] }),
              ),
            ),
            on_timeout: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when the wait expires before a match.'),
                v.metadata({ examples: ['halt'] }),
              ),
            ),
          }),
          v.description('Settings for waiting on an audience membership event.'),
        ),
        v.pipe(
          v.object({
            event: WorkflowWaitForEventRecipientEventSchema,
            expires_after: v.optional(
              v.pipe(
                v.union([DurationSchema, v.nullable(v.any())]),
                v.description(
                  'A duration object that describes how long to wait for a matching event before timing out.',
                ),
              ),
            ),
            match_conditions: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      conditions: v.pipe(
                        v.array(ConditionSchema),
                        v.description('A list of conditions.'),
                      ),
                      operator: v.pipe(
                        v.literal('and'),
                        v.description('The operator used to join the conditions in the group.'),
                        v.metadata({ examples: ['and'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'A list of condition groups the incoming event must match to resolve the wait.',
                ),
              ),
            ),
            on_match: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when a matching event is received.'),
                v.metadata({ examples: ['continue'] }),
              ),
            ),
            on_timeout: v.optional(
              v.pipe(
                v.picklist(['continue', 'halt']),
                v.description('The action to take when the wait expires before a match.'),
                v.metadata({ examples: ['halt'] }),
              ),
            ),
          }),
          v.description('Settings for waiting on a recipient change event.'),
        ),
      ]),
      v.description(
        'The settings for the wait for event step. When `event.event_type` is `message` or `workflow`, `match_conditions` is required.',
      ),
    ),
    type: v.pipe(
      v.literal('wait_for_event'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['wait_for_event'] }),
    ),
  }),
  v.description(
    'A wait for event function step that pauses a workflow until a matching event is received.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowWaitForEventStep = v.InferOutput<typeof WorkflowWaitForEventStepSchema>

export const WorkflowBatchStepSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Batch step description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Batch step'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['batch_step'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          batch_execution_mode: v.pipe(
            v.nullable(v.picklist(['accumulate', 'flush_leading'])),
            v.description(
              'The execution mode of the batch step. One of: `accumulate` or `flush_leading`. When set to `flush_leading`, the first item in the batch will be executed immediately, and the rest will be batched. See [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch) for more information.',
            ),
            v.metadata({ examples: ['accumulate'] }),
          ),
          batch_items_max_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The maximum number of batch items allowed in a batch. Between: 2 and 1000.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          batch_items_render_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The maximum number of batch items allowed to be rendered into a template. Between: 1 and 100. Defaults to 10.',
            ),
            v.metadata({ examples: [10] }),
          ),
          batch_key: v.pipe(
            v.nullable(v.string()),
            v.description('The data property to use to batch notifications per recipient.'),
            v.metadata({ examples: ['data.project_id'] }),
          ),
          batch_order: v.pipe(
            v.nullable(v.picklist(['asc', 'desc'])),
            v.description(
              'The order describing whether to return the first or last ten batch items in the activities variable. One of: `asc` or `desc`.',
            ),
            v.metadata({ examples: ['asc'] }),
          ),
          batch_until_field_path: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The data path to resolve the batch window. The resolved value must be an ISO-8601 timestamp 90 days or less from when the batch opens.',
            ),
            v.metadata({ examples: ['recipient.batch_until'] }),
          ),
          batch_window: v.pipe(
            v.union([DurationSchema, v.nullable(v.any())]),
            v.description(
              'The window of time to collect events in the batch. Must be 90 days or less.',
            ),
          ),
          batch_window_extension_limit: v.pipe(
            v.union([DurationSchema, v.nullable(v.any())]),
            v.description(
              'A duration object that describes the maximum duration a batch window can be extended to from opening when using a [sliding batch window](https://docs.knock.app/designing-workflows/batch-function#using-a-sliding-batch-window). Must be 90 days or less.',
            ),
          ),
          batch_window_type: v.pipe(
            v.nullable(v.picklist(['fixed', 'sliding'])),
            v.description('The type of the batch window used. One of: `fixed` or `sliding`.'),
            v.metadata({ examples: ['fixed'] }),
          ),
          workflow_version_mode: v.pipe(
            v.nullable(v.picklist(['pinned', 'latest'])),
            v.description(
              'Whether the batch is pinned to the opening workflow version or continues on the latest compatible version. One of: `pinned` or `latest`. New batch steps default to `latest`. Configs that omit the field hydrate as `pinned`. When set to `latest`, compatible triggers share a cross-version batch and resume on the latest published workflow after close.',
            ),
            v.metadata({ examples: ['latest'] }),
          ),
        }),
      ),
      v.description('The settings for the batch step.'),
    ),
    type: v.pipe(
      v.literal('batch'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['batch'] }),
    ),
  }),
  v.description(
    'A batch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/batch-function).',
  ),
  v.metadata({
    examples: [
      {
        description: 'Batch step description',
        name: 'Batch step',
        ref: 'batch_step',
        settings: { batch_key: 'data.project_id', batch_window: { unit: 'minutes', value: 10 } },
        type: 'batch',
      },
    ],
  }),
)

export type WorkflowBatchStep = v.InferOutput<typeof WorkflowBatchStepSchema>

export const RequestTemplateSchema = v.pipe(
  v.object({
    body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The body of the request. Only used for POST or PUT requests.'),
        v.metadata({ examples: ['{"key": "value"}'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'A template string that should resolve to a JSON object representing the headers.',
            ),
            v.metadata({ examples: ['{{ data.request_headers }}'] }),
          ),
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The key of the header.'),
                  v.metadata({ examples: ['X-API-Key'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the header.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
              }),
            ),
            v.description(
              'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
            ),
            v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
          ),
        ]),
        v.description(
          'The headers of the request. Can be a template string or a list of key-value pairs.',
        ),
        v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
      ),
    ),
    method: v.pipe(
      v.picklist(['get', 'post', 'put', 'delete', 'patch']),
      v.description('The HTTP method of the request.'),
      v.metadata({ examples: ['post'] }),
    ),
    query_params: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'A template string that should resolve to a JSON object representing the query params.',
            ),
            v.metadata({ examples: ['{{ data.request_query_params }}'] }),
          ),
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The key of the query param.'),
                  v.metadata({ examples: ['key'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the query param.'),
                  v.metadata({ examples: ['value'] }),
                ),
              }),
            ),
            v.description(
              'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
            ),
            v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
          ),
        ]),
        v.description(
          'The query params of the request. Can be a template string or a list of key-value pairs.',
        ),
        v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL of the request.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  v.description('A request template for a fetch function step.'),
  v.metadata({
    examples: [
      {
        body: null,
        headers: [{ key: 'X-API-Key', value: '1234567890' }],
        method: 'get',
        query_params: [{ key: 'key', value: 'value' }],
        url: 'https://example.com',
      },
    ],
  }),
)

export type RequestTemplate = v.InferOutput<typeof RequestTemplateSchema>

export const WorkflowFetchStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Fetch step description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Fetch step'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['fetch_step'] }),
    ),
    settings: RequestTemplateSchema,
    type: v.pipe(
      v.literal('http_fetch'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['http_fetch'] }),
    ),
  }),
  v.description(
    "A fetch function step. Retrieves data from an external source and merges it into the workflow's `data` scope for use in later steps. Read more in the [docs](https://docs.knock.app/designing-workflows/fetch-function).",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowFetchStep = v.InferOutput<typeof WorkflowFetchStepSchema>

export const WorkflowUpdateDataStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Update data step description.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Update data'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['update_data_1'] }),
    ),
    settings: v.pipe(
      v.object({
        data: v.pipe(
          v.string(),
          v.description(
            "A JSON string or Liquid template that evaluates to the data to merge into the workflow's data scope.",
          ),
          v.metadata({ examples: ['{"key": "value"}'] }),
        ),
      }),
      v.description('The settings for the update data step.'),
    ),
    type: v.pipe(
      v.literal('update_data'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['update_data'] }),
    ),
  }),
  v.description(
    "An update data function step. Merges data into the workflow's `data` scope for use in subsequent steps.",
  ),
  v.metadata({
    examples: [
      {
        description: 'Update data step description.',
        name: 'Update data',
        ref: 'update_data_1',
        settings: { data: '{"key": "value"}' },
        type: 'update_data',
      },
    ],
  }),
)

export type WorkflowUpdateDataStep = v.InferOutput<typeof WorkflowUpdateDataStepSchema>

export const WorkflowUpdateObjectStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Update object step description.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Update object'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['update_object_1'] }),
    ),
    settings: v.pipe(
      v.object({
        recipient_gid: v.pipe(
          v.string(),
          v.description(
            'The global identifier (GID) of the object to update. Format: gid://Object/{collection}/{id}',
          ),
          v.metadata({ examples: ['gid://Object/projects/123'] }),
        ),
        update_properties: v.pipe(
          v.string(),
          v.description(
            'A JSON string or Liquid template that evaluates to the properties to update on the object.',
          ),
          v.metadata({ examples: ['{"status": "active", "updated_at": "{{ timestamp }}"}'] }),
        ),
      }),
      v.description('The settings for the update object step.'),
    ),
    type: v.pipe(
      v.literal('update_object'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['update_object'] }),
    ),
  }),
  v.description(
    'An update object step. Updates properties of a specific object referenced in the workflow.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowUpdateObjectStep = v.InferOutput<typeof WorkflowUpdateObjectStepSchema>

export const WorkflowUpdateTenantStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Update tenant step description.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Update tenant'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['update_tenant_1'] }),
    ),
    settings: v.pipe(
      v.object({
        recipient_gid: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The global identifier (GID) of the tenant to update. Required when recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}",
            ),
            v.metadata({ examples: ['gid://Object/$tenants/tenant-123'] }),
          ),
        ),
        recipient_mode: v.pipe(
          v.picklist(['current', 'reference']),
          v.description(
            "The recipient mode determining how the tenant is selected. 'current' uses the workflow's current tenant. 'reference' uses a specific tenant ID.",
          ),
          v.metadata({ examples: ['reference'] }),
        ),
        update_properties: v.pipe(
          v.string(),
          v.description(
            'A JSON string or Liquid template that evaluates to the properties to update on the tenant.',
          ),
          v.metadata({ examples: ['{"name": "Updated Tenant", "status": "active"}'] }),
        ),
      }),
      v.description('The settings for the update tenant step.'),
    ),
    type: v.pipe(
      v.literal('update_tenant'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['update_tenant'] }),
    ),
  }),
  v.description(
    'An update tenant step. Updates properties of a specific tenant referenced in the workflow.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowUpdateTenantStep = v.InferOutput<typeof WorkflowUpdateTenantStepSchema>

export const WorkflowUpdateUserStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Update user step description.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Update user'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['update_user_1'] }),
    ),
    settings: v.pipe(
      v.object({
        recipient_gid: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The global identifier (GID) of the user to update. Required when recipient_mode is 'reference'. Format: gid://Object/$users/{id}",
            ),
            v.metadata({ examples: ['gid://Object/$users/user-123'] }),
          ),
        ),
        recipient_mode: v.pipe(
          v.picklist(['current', 'reference']),
          v.description(
            "The recipient mode determining how the user is selected. 'current' uses the workflow's current user. 'reference' uses a specific user ID.",
          ),
          v.metadata({ examples: ['reference'] }),
        ),
        update_properties: v.pipe(
          v.string(),
          v.description(
            'A JSON string or Liquid template that evaluates to the properties to update on the user.',
          ),
          v.metadata({ examples: ['{"name": "Updated User", "email": "user@example.com"}'] }),
        ),
      }),
      v.description('The settings for the update user step.'),
    ),
    type: v.pipe(
      v.literal('update_user'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['update_user'] }),
    ),
  }),
  v.description(
    'An update user step. Updates properties of a specific user referenced in the workflow.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowUpdateUserStep = v.InferOutput<typeof WorkflowUpdateUserStepSchema>

export const WorkflowThrottleStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met in order for the step to be executed.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Throttle step description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Throttle step'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['throttle_step'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          throttle_key: v.pipe(
            v.nullable(v.string()),
            v.description('The data property to use to throttle notifications per recipient.'),
            v.metadata({ examples: ['data.project_id'] }),
          ),
          throttle_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The maximum number of workflows to allow within the duration window. Defaults to 1.',
            ),
            v.metadata({ examples: [1] }),
          ),
          throttle_window: v.pipe(
            v.nullable(v.union([DurationSchema, v.nullable(v.any())])),
            v.description('The duration of the throttle window.'),
          ),
          throttle_window_field_path: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The data path to resolve a dynamic throttle window. The resolved value must be an ISO-8601 timestamp. See more in the [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).',
            ),
            v.metadata({ examples: ['recipient.throttle_window'] }),
          ),
        }),
      ),
      v.description('The settings for the throttle step.'),
    ),
    type: v.pipe(
      v.literal('throttle'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['throttle'] }),
    ),
  }),
  v.description(
    'A throttle function step. Read more in the [docs](https://docs.knock.app/designing-workflows/throttle-function).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowThrottleStep = v.InferOutput<typeof WorkflowThrottleStepSchema>

export const WorkflowTriggerWorkflowStepSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this trigger workflow step.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A description for the workflow step.'),
        v.metadata({ examples: ['Trigger workflow step description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Trigger workflow step'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['trigger_workflow_step'] }),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          actor: v.pipe(
            v.string(),
            v.description('The actor to trigger the workflow with. Supports liquid.'),
            v.metadata({ examples: ['{{ actor.id }}'] }),
          ),
          cancellation_key: v.pipe(
            v.string(),
            v.description('The cancellation key to trigger the workflow with. Supports liquid.'),
            v.metadata({ examples: ['{{ workflow.cancellation_key }}'] }),
          ),
          data: v.pipe(
            v.string(),
            v.description('The data to be supplied to the workflow. Supports liquid.'),
            v.metadata({ examples: ['{{ data | json }}'] }),
          ),
          recipients: v.pipe(
            v.string(),
            v.description(
              'The recipients or recipient to trigger the workflow for. Supports liquid.',
            ),
            v.metadata({ examples: ['{{ recipient.id }}'] }),
          ),
          tenant: v.pipe(
            v.string(),
            v.description('The tenant to trigger the workflow with. Supports liquid.'),
            v.metadata({ examples: ['{{ tenant.id }}'] }),
          ),
          workflow_key: v.pipe(
            v.string(),
            v.description('The key of the workflow to trigger. Supports liquid.'),
            v.metadata({ examples: ['dinosaurs-loose'] }),
          ),
        }),
      ),
      v.description('The settings for the workflow trigger workflow step.'),
    ),
    type: v.pipe(
      v.literal('trigger_workflow'),
      v.description('The type of the workflow step.'),
      v.metadata({ examples: ['trigger_workflow'] }),
    ),
  }),
  v.description(
    'A workflow trigger function step. Read more in the [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowTriggerWorkflowStep = v.InferOutput<typeof WorkflowTriggerWorkflowStepSchema>

type WorkflowRandomCohortStepType = {
  cohort_branches: v.InferOutput<typeof WorkflowRandomCohortStepBranchSchema>[]
  cohort_key?: (string | null) | undefined
  description?: (string | null) | undefined
  name?: (string | null) | undefined
  ref: string
  type: 'random_cohort'
}

export const WorkflowRandomCohortStepSchema: v.GenericSchema<WorkflowRandomCohortStepType> = v.pipe(
  v.object({
    cohort_branches: v.pipe(
      v.array(v.lazy(() => WorkflowRandomCohortStepBranchSchema)),
      v.description(
        'A list of cohort branches. Must have between 2 and 10 branches, and percentages must sum to 100.',
      ),
    ),
    cohort_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key used to deterministically assign recipients to cohorts. Defaults to the recipient ID if not provided.',
        ),
        v.metadata({ examples: ['tenant.id'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Experiment step description.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Experiment'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['experiment_1'] }),
    ),
    type: v.pipe(
      v.literal('random_cohort'),
      v.description('The type of step.'),
      v.metadata({ examples: ['random_cohort'] }),
    ),
  }),
  v.description(
    'An experiment step. Deterministically assigns recipients to percentage-based cohorts for A/B testing and experimentation.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowRandomCohortStep = v.InferOutput<typeof WorkflowRandomCohortStepSchema>

type WorkflowRandomCohortStepBranchType = {
  name?: string | undefined
  percentage: string
  steps?: v.InferOutput<typeof WorkflowStepSchema>[] | undefined
  terminates?: boolean | undefined
}

export const WorkflowRandomCohortStepBranchSchema: v.GenericSchema<WorkflowRandomCohortStepBranchType> =
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the cohort branch.'),
          v.metadata({ examples: ['Control'] }),
        ),
      ),
      percentage: v.pipe(
        v.string(),
        v.description(
          'The percentage of recipients to assign to this cohort. Must be between 0 and 100 with at most 1 decimal place. All branch percentages must sum to 100. Sent as a number in requests; returned as a decimal string in responses (e.g. "50", "33.3").',
        ),
        v.metadata({ examples: ['50'] }),
      ),
      steps: v.optional(
        v.pipe(
          v.array(v.lazy(() => WorkflowStepSchema)),
          v.description(
            'A list of steps that will be executed for recipients assigned to this cohort.',
          ),
        ),
      ),
      terminates: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
    v.description('A cohort branch in an experiment step.'),
    v.metadata({ examples: [{ name: 'Control', percentage: '50', steps: [], terminates: false }] }),
  )

export type WorkflowRandomCohortStepBranch = v.InferOutput<
  typeof WorkflowRandomCohortStepBranchSchema
>

type WorkflowStepType =
  | v.InferOutput<typeof WorkflowWebhookStepSchema>
  | v.InferOutput<typeof WorkflowInAppFeedStepSchema>
  | v.InferOutput<typeof WorkflowInAppGuideStepSchema>
  | v.InferOutput<typeof WorkflowChatStepSchema>
  | v.InferOutput<typeof WorkflowSmsStepSchema>
  | v.InferOutput<typeof WorkflowPushStepSchema>
  | v.InferOutput<typeof WorkflowEmailStepSchema>
  | v.InferOutput<typeof WorkflowAIAgentStepSchema>
  | v.InferOutput<typeof WorkflowDelayStepSchema>
  | v.InferOutput<typeof WorkflowWaitForEventStepSchema>
  | v.InferOutput<typeof WorkflowBatchStepSchema>
  | v.InferOutput<typeof WorkflowFetchStepSchema>
  | v.InferOutput<typeof WorkflowUpdateDataStepSchema>
  | v.InferOutput<typeof WorkflowUpdateObjectStepSchema>
  | v.InferOutput<typeof WorkflowUpdateTenantStepSchema>
  | v.InferOutput<typeof WorkflowUpdateUserStepSchema>
  | v.InferOutput<typeof WorkflowThrottleStepSchema>
  | v.InferOutput<typeof WorkflowBranchStepSchema>
  | v.InferOutput<typeof WorkflowRandomCohortStepSchema>
  | v.InferOutput<typeof WorkflowTriggerWorkflowStepSchema>

export const WorkflowStepSchema: v.GenericSchema<WorkflowStepType> = v.pipe(
  v.union([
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
    v.lazy(() => WorkflowBranchStepSchema),
    v.lazy(() => WorkflowRandomCohortStepSchema),
    WorkflowTriggerWorkflowStepSchema,
  ]),
  v.description(
    'A step within a workflow. Each workflow step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowStep = v.InferOutput<typeof WorkflowStepSchema>

type WorkflowBranchStepType = {
  branches: {
    conditions?:
      | (v.InferOutput<typeof ConditionGroupSchema> | ({ [key: string]: unknown } | null))
      | undefined
    name?: string | undefined
    steps?: v.InferOutput<typeof WorkflowStepSchema>[] | undefined
    terminates?: boolean | undefined
  }[]
  description?: string | undefined
  name?: (string | null) | undefined
  ref: string
  type: 'branch'
}

export const WorkflowBranchStepSchema: v.GenericSchema<WorkflowBranchStepType> = v.pipe(
  v.object({
    branches: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              conditions: v.pipe(
                v.union([ConditionGroupSchema, v.nullable(v.any())]),
                v.description('A set of conditions to be evaluated for this branch.'),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the branch.'),
                v.metadata({ examples: ['The name of the branch.'] }),
              ),
              steps: v.pipe(
                v.array(v.lazy(() => WorkflowStepSchema)),
                v.description('A list of steps that will be executed if the branch is chosen.'),
              ),
              terminates: v.pipe(
                v.boolean(),
                v.description(
                  'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description('A branch in a branch step.'),
          v.metadata({
            examples: [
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
        ),
      ),
      v.description('A list of workflow branches to be evaluated.'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a workflow step. Useful for adding notes about the workflow for internal purposes.',
        ),
        v.metadata({ examples: ['Branch description'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A name for the workflow step.'),
        v.metadata({ examples: ['Branch'] }),
      ),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference key of the workflow step. Must be unique per workflow.'),
      v.metadata({ examples: ['branch_step'] }),
    ),
    type: v.pipe(
      v.literal('branch'),
      v.description('The type of step.'),
      v.metadata({ examples: ['branch'] }),
    ),
  }),
  v.description(
    'A branch function step. Read more in the [docs](https://docs.knock.app/designing-workflows/branch-function).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowBranchStep = v.InferOutput<typeof WorkflowBranchStepSchema>

export const MessageTypeVariantSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.array(
        v.union([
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
      ),
      v.description('The field types available for the variant.'),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the variant. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the variant. Must be at maximum 255 characters in length.'),
    ),
  }),
  v.description('A variant of a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeVariant = v.InferOutput<typeof MessageTypeVariantSchema>

export const MessageTypeRequestSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
      ),
    ),
    icon_name: v.optional(v.pipe(v.string(), v.description('The icon name of the message type.'))),
    name: v.pipe(
      v.string(),
      v.description('A name for the message type. Must be at maximum 255 characters in length.'),
    ),
    preview: v.pipe(
      v.string(),
      v.description('An HTML/liquid template for the message type preview.'),
    ),
    semver: v.optional(
      v.pipe(
        v.string(),
        v.description('The semantic version of the message type.'),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    ),
    variants: v.optional(
      v.pipe(v.array(MessageTypeVariantSchema), v.description('The variants of the message type.')),
    ),
  }),
  v.description('A request to create a message type.'),
  v.metadata({
    examples: [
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
  }),
)

export type MessageTypeRequest = v.InferOutput<typeof MessageTypeRequestSchema>

export const VariableRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
        ),
      ),
    ),
    environment_values: v.optional(
      v.pipe(
        v.record(v.string(), v.nullable(v.string())),
        v.description(
          'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['public', 'secret']),
      v.description(
        'The type of the variable. Required, and it cannot be changed after the variable is created.',
      ),
    ),
    value: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
        ),
      ),
    ),
  }),
  v.description('A request to create or update a variable.'),
  v.metadata({
    examples: [
      {
        description: 'Source signing secret',
        environment_values: { development: 'my_dev_secret_value', production: '' },
        type: 'secret',
        value: 'my_secret_value',
      },
    ],
  }),
)

export type VariableRequest = v.InferOutput<typeof VariableRequestSchema>

export const GoalConditionSchema = v.pipe(
  v.object({
    event: v.pipe(
      v.union([
        WorkflowWaitForEventIntegrationSourceEventSchema,
        WorkflowWaitForEventAudienceEventSchema,
      ]),
      v.description('The event to track. Supports integration_source and audience event types.'),
    ),
    match_conditions: v.optional(
      v.pipe(
        v.array(ConditionGroupSchema),
        v.description(
          'Optional list of condition groups; each group uses an operator (and/or) with nested conditions.',
        ),
      ),
    ),
  }),
  v.description(
    'A goal condition consisting of a polymorphic event and optional match conditions.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type GoalCondition = v.InferOutput<typeof GoalConditionSchema>

export const GoalSchema = v.pipe(
  v.object({
    condition: GoalConditionSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the goal was created. (read-only).'),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional description for the goal. Maximum of 280 characters allowed.'),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the goal exists. (read-only).'),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      ),
    ),
    sha: v.pipe(v.string(), v.description('The SHA hash of the goal data. (read-only).')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the goal was last updated. (read-only).'),
    ),
  }),
  v.description(
    'A goal defines an event condition that is tracked and attributed to messaging resources.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Goal = v.InferOutput<typeof GoalSchema>

export const PaginatedGoalResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(GoalSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Goal. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedGoalResponse = v.InferOutput<typeof PaginatedGoalResponseSchema>

export const GoalAttachmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      attribution_window_days: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)),
        v.description(
          'The number of days after a message is sent in which a goal completion is attributed to it. Must be between 1 and 30. When omitted, re-saving the attached goal keeps its window; otherwise 7.',
        ),
      ),
    }),
  ),
  v.description('Settings for the goal attachment.'),
  v.metadata({ examples: [{ attribution_window_days: 7 }] }),
)

export type GoalAttachmentRequest = v.InferOutput<typeof GoalAttachmentRequestSchema>

export const SourceEventActionMappingSchema = v.pipe(
  v.object({
    action_parameters: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The action-specific parameters for the mapping.')),
    ),
    action_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The action that is performed when this mapping matches a source event.'),
    ),
    active: v.pipe(
      v.boolean(),
      v.description(
        'Whether the mapping is active. Inactive mappings are skipped during execution.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the mapping was created.'),
    ),
    event_type: v.pipe(
      v.string(),
      v.description('The decoded event type that triggers the action.'),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description(
        "Whether the mapping has been deleted. When true, this indicates the trigger is present in the workflow's published version and may be active until the workflow is committed and published.",
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the mapping was last updated.'),
    ),
  }),
  v.description('An action mapping attached to a source event.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceEventActionMapping = v.InferOutput<typeof SourceEventActionMappingSchema>

export const SourcePreprocessScriptSchema = v.pipe(
  v.object({
    language: v.pipe(
      v.literal('javascript'),
      v.description('The programming language used by the preprocess script.'),
    ),
    source: v.pipe(v.string(), v.description('The source code for the preprocess script.')),
  }),
  v.description('A script that runs before source events are mapped.'),
  v.metadata({ examples: [{ language: 'javascript', source: 'return event;' }] }),
)

export type SourcePreprocessScript = v.InferOutput<typeof SourcePreprocessScriptSchema>

export const SourceEnvironmentSettingsSchema = v.pipe(
  v.object({
    mappings: v.pipe(
      v.array(SourceEventActionMappingSchema),
      v.description('Event action mappings configured for this source in the environment.'),
    ),
    settings: v.pipe(
      v.partial(
        v.looseObject({
          endpoint: v.pipe(
            v.string(),
            v.description('The public endpoint that receives source events for this environment.'),
          ),
          enforce_idempotency: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the source processes events idempotently (CDP legacy sources only).',
            ),
          ),
          enforce_verification: v.boolean(),
          event_type_path: v.nullable(v.string()),
          handle_identifies: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the source processes identify calls (CDP legacy sources only).'),
          ),
          idempotency_key_path: v.nullable(v.string()),
          preprocess_script: v.pipe(
            v.nullable(v.union([SourcePreprocessScriptSchema])),
            v.description(
              'The resolved preprocess script for this source environment, if configured.',
            ),
          ),
          timestamp_path: v.nullable(v.string()),
        }),
      ),
      v.description(
        'Source settings for this environment, including endpoint, verification behavior, and preprocess script.',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when these environment settings were last updated.'),
    ),
  }),
  v.description('Environment-specific settings for a source.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceEnvironmentSettings = v.InferOutput<typeof SourceEnvironmentSettingsSchema>

export const SourceSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the source was created.'),
    ),
    custom_image_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional URL for a custom image representing the source.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description of the source.')),
    ),
    environment_settings: v.pipe(
      v.record(v.string(), SourceEnvironmentSettingsSchema),
      v.description('Per-environment settings keyed by environment slug.'),
    ),
    key: v.pipe(v.string(), v.description('The unique key for the source within the project.')),
    name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the source was last updated.'),
    ),
  }),
  v.description('A source that receives external events and maps them to Knock actions.'),
  v.metadata({
    examples: [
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
  }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const WrappedSourceResponseSchema = v.pipe(
  v.object({ source: SourceSchema }),
  v.description('Wraps the Source response under the `source` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedSourceResponse = v.InferOutput<typeof WrappedSourceResponseSchema>

export const RequestTemplateQueryParamsStringSchema = v.pipe(
  v.string(),
  v.description(
    'A template string that should resolve to a JSON object representing the query params.',
  ),
  v.metadata({ examples: ['{{ data.request_query_params }}'] }),
)

export type RequestTemplateQueryParamsString = v.InferOutput<
  typeof RequestTemplateQueryParamsStringSchema
>

export const GuideActivationUrlPatternSchema = v.pipe(
  v.object({
    directive: v.pipe(
      v.optional(v.picklist(['allow', 'block']), 'allow'),
      v.description('Whether to allow or block the guide at the specified location.'),
    ),
    pathname: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL pathname pattern to match against. Must be a valid URI path.'),
        v.metadata({ examples: ['/dashboard/*'] }),
      ),
    ),
    search: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL query string pattern to match against (without the leading '?'). Supports URLPattern API syntax.",
        ),
        v.metadata({ examples: ['tab=settings&*'] }),
      ),
    ),
  }),
  v.description(
    "A rule that controls when a guide should be shown based on the user's location in the application. At least one of `pathname` or `search` must be provided.",
  ),
  v.metadata({
    examples: [{ directive: 'allow', pathname: '/dashboard/*', search: 'tab=settings' }],
  }),
)

export type GuideActivationUrlPattern = v.InferOutput<typeof GuideActivationUrlPatternSchema>

export const GuideStepSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('A name for the step.'))),
    ref: v.pipe(
      v.string(),
      v.description(
        'The unique reference string for the step. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
      v.metadata({ examples: ['welcome-step'] }),
    ),
    schema_key: v.pipe(
      v.string(),
      v.description('The key of the template schema to use for this step.'),
      v.metadata({ examples: ['tooltip'] }),
    ),
    schema_semver: v.pipe(
      v.string(),
      v.description('The semantic version of the template schema to use.'),
      v.metadata({ examples: ['1.0.0'] }),
    ),
    schema_variant_key: v.pipe(
      v.string(),
      v.description('The key of the template schema variant to use.'),
      v.metadata({ examples: ['default'] }),
    ),
    values: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "A map of values that make up the step's content. Each value must conform to its respective template schema field settings.",
        ),
        v.metadata({ examples: [{ text_field: 'value' }] }),
      ),
    ),
  }),
  v.description('A step in a guide that corresponds to a piece of UI and its content.'),
  v.metadata({
    examples: [
      {
        name: 'Welcome to the App',
        ref: 'welcome-step',
        schema_key: 'tooltip',
        schema_semver: '1.0.0',
        schema_variant_key: 'default',
        values: { text_field: 'value' },
      },
    ],
  }),
)

export type GuideStep = v.InferOutput<typeof GuideStepSchema>

export const GuideRequestSchema = v.pipe(
  v.object({
    activation_url_patterns: v.optional(
      v.pipe(
        v.array(GuideActivationUrlPatternSchema),
        v.description(
          'A list of activation url patterns that describe when the guide should be shown.',
        ),
      ),
    ),
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the guide was archived.'),
      ),
    ),
    channel_key: v.pipe(
      v.string(),
      v.description('The key of the channel in which the guide exists.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the guide was deleted.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    guide_audience_conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the guide. Must be at maximum 255 characters in length.'),
    ),
    steps: v.pipe(
      v.array(GuideStepSchema),
      v.description('A list of guide step objects in the guide.'),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use tags to organize resources internally within your account. For example, by team or product area.',
        ),
      ),
    ),
    target_audience_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the target audience for the guide. When not set, will default to targeting all users.',
        ),
      ),
    ),
    target_property_conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
        ),
      ),
    ),
  }),
  v.description('A request to create or update a guide.'),
  v.metadata({
    examples: [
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
          all: [
            { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
          ],
        },
      },
    ],
  }),
)

export type GuideRequest = v.InferOutput<typeof GuideRequestSchema>

export const WebhookSchema = v.pipe(
  v.object({
    active: v.pipe(v.boolean(), v.description('Whether the webhook is currently active.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the webhook was created.'),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description of the webhook.')),
    ),
    event_types: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of event types that this webhook is subscribed to, in dotted format (e.g. `message.sent`).',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the webhook.'),
    ),
    secret_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The secret key used to sign webhook payloads. Only returned when a webhook is first created.',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the webhook was last updated.'),
    ),
    url: v.pipe(v.string(), v.description('The URL that the webhook will send events to.')),
  }),
  v.description('An outbound webhook that receives event notifications.'),
  v.metadata({
    examples: [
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
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const MemberUserSchema = v.pipe(
  v.object({
    avatar_url: v.optional(
      v.pipe(v.nullable(v.string()), v.description("The URL of the user's avatar image.")),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the user was created.'),
    ),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description("The user's email address.")),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The user's unique identifier."),
    ),
    name: v.optional(v.pipe(v.nullable(v.string()), v.description("The user's display name."))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the user was last updated.'),
    ),
  }),
  v.description(
    'Information about a user within the Knock dashboard. Not to be confused with an external user (recipient) of a workflow.',
  ),
  v.metadata({
    examples: [
      {
        avatar_url: 'https://www.gravatar.com/avatar/abc123',
        created_at: '2024-01-10T08:00:00Z',
        email: 'jane@example.com',
        id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
        name: 'Jane Doe',
        updated_at: '2024-06-18T12:00:00Z',
      },
    ],
  }),
)

export type MemberUser = v.InferOutput<typeof MemberUserSchema>

export const GoalCompletedEventSchema = v.pipe(
  v.object({
    event_type: v.pipe(
      v.literal('goal_completed'),
      v.description('The type of event.'),
      v.metadata({ examples: ['goal_completed'] }),
    ),
  }),
  v.description("The workflow's attached goal completed."),
  v.metadata({ examples: [{ event_type: 'goal_completed' }] }),
)

export type GoalCompletedEvent = v.InferOutput<typeof GoalCompletedEventSchema>

export const ExitCriteriaIntegrationSourceEventSchema = v.pipe(
  v.object({
    event_key: v.pipe(
      v.string(),
      v.description('The name of the event.'),
      v.metadata({ examples: ['order.updated'] }),
    ),
    event_type: v.pipe(
      v.literal('integration_source'),
      v.description('The type of event.'),
      v.metadata({ examples: ['integration_source'] }),
    ),
    integration_source_key: v.pipe(
      v.string(),
      v.description('The key of the integration source that emits the event.'),
      v.metadata({ examples: ['segment'] }),
    ),
    recipient_path: v.pipe(
      v.string(),
      v.description(
        'JSON path into the source event that yields the recipient user ID, for example, body.userId. For legacy sources, use the field name without prefixing body.',
      ),
      v.metadata({ examples: ['body.userId'] }),
    ),
  }),
  v.description('An integration source event that exits the run.'),
  v.metadata({
    examples: [
      {
        event_key: 'order.updated',
        event_type: 'integration_source',
        integration_source_key: 'segment',
        recipient_path: 'body.userId',
      },
    ],
  }),
)

export type ExitCriteriaIntegrationSourceEvent = v.InferOutput<
  typeof ExitCriteriaIntegrationSourceEventSchema
>

export const ExitCriteriaSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.array(
        v.pipe(
          v.object({
            event: v.pipe(
              v.union([
                GoalCompletedEventSchema,
                ExitCriteriaIntegrationSourceEventSchema,
                WorkflowWaitForEventAudienceEventSchema,
              ]),
              v.description(
                'The event to track. Supports goal_completed, integration_source, and audience.',
              ),
            ),
            match_conditions: v.optional(
              v.pipe(
                v.array(ConditionGroupSchema),
                v.description(
                  'Optional list of condition groups. The rule matches when any group matches, and a group matches when all of its conditions match. Must be empty for goal_completed.',
                ),
              ),
            ),
          }),
          v.description('A goal condition: an event plus optional match conditions.'),
        ),
      ),
      v.maxLength(5),
    ),
  ),
  v.description(
    'Exits in-flight workflow runs when any entry matches. Each entry is a goal condition. At most five entries.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ExitCriteria = v.InferOutput<typeof ExitCriteriaSchema>

export const AudienceTriggerSchema = v.pipe(
  v.object({
    audience_action_type: v.pipe(
      v.literal('member_added'),
      v.description('The action type that triggers the workflow.'),
    ),
    audience_key: v.pipe(
      v.string(),
      v.description('The unique key of the audience that triggers the workflow.'),
    ),
    type: v.pipe(v.literal('audience'), v.description('The trigger event type.')),
  }),
  v.description(
    'An audience trigger that automatically triggers the workflow when a user enters an audience. Read more in the [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).',
  ),
  v.metadata({
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  }),
)

export type AudienceTrigger = v.InferOutput<typeof AudienceTriggerSchema>

export const TriggerParametersSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        actor: v.pipe(
          v.nullable(v.string()),
          v.description('A liquid template string that will be evaluated to determine the actor.'),
        ),
        cancellation_key: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A liquid template string that will be evaluated to determine the cancellation key.',
          ),
        ),
        data: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A liquid template string that will be evaluated and passed as the data payload.',
          ),
        ),
        recipients: v.pipe(
          v.nullable(v.string()),
          v.description('A liquid template string that will be evaluated to determine recipients.'),
        ),
        tenant: v.pipe(
          v.nullable(v.string()),
          v.description('A liquid template string that will be evaluated to determine the tenant.'),
        ),
      }),
    ),
  ),
  v.description('Optional parameters to customize the triggered workflow run.'),
  v.metadata({
    examples: [
      {
        actor: '{{ event.actorId }}',
        data: '{{ event.data }}',
        recipients: '[{{ event.userId }}]',
      },
    ],
  }),
)

export type TriggerParameters = v.InferOutput<typeof TriggerParametersSchema>

export const SourceEventTriggerSchema = v.pipe(
  v.object({
    event_name: v.pipe(
      v.string(),
      v.description('The name of the event that triggers the workflow.'),
    ),
    event_type: v.pipe(
      v.literal('track'),
      v.description("The type of event. Currently only 'track' is supported."),
    ),
    integration_source_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the integration source that emits the event.'),
    ),
    trigger_parameters: v.optional(TriggerParametersSchema),
    type: v.pipe(v.literal('source_event'), v.description('The trigger event type.')),
  }),
  v.description(
    'A source event trigger that triggers the workflow when an event is received from an integration source. Read more in the [docs](https://docs.knock.app/integrations/sources/streams).',
  ),
  v.metadata({
    examples: [
      {
        event_name: 'user.signed_up',
        event_type: 'track',
        integration_source_id: '123e4567-e89b-12d3-a456-426614174000',
        trigger_parameters: { data: '{{ event.data }}', recipients: '[{{ event.userId }}]' },
        type: 'source_event',
      },
    ],
  }),
)

export type SourceEventTrigger = v.InferOutput<typeof SourceEventTriggerSchema>

export const WorkflowTriggerEventsSchema = v.pipe(
  v.union([
    v.intersect([AudienceTriggerSchema, v.object({ type: v.literal('audience') })]),
    v.intersect([SourceEventTriggerSchema, v.object({ type: v.literal('source_event') })]),
  ]),
  v.description(
    'A trigger event that can automatically trigger a workflow. Can be an audience trigger or a source event trigger.',
  ),
  v.metadata({
    examples: [
      { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
    ],
  }),
)

export type WorkflowTriggerEvents = v.InferOutput<typeof WorkflowTriggerEventsSchema>

export const ShowWorkflowResponseSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
        ),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
        ),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the workflow was created. (read-only).'),
    ),
    created_by: v.optional(
      v.pipe(
        v.union([MemberUserSchema, v.nullable(v.any())]),
        v.description(
          'Information about the user who created the workflow. Only included in detailed views. (read-only).',
        ),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of when the workflow was deleted. (read-only).'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the workflow exists. (read-only).'),
    ),
    exit_criteria: v.optional(ExitCriteriaSchema),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the workflow. Must be at maximum 255 characters in length.'),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_commercial: v.pipe(
              v.boolean(),
              v.description('Whether the workflow is commercial. Defaults to false.'),
              v.metadata({ examples: [false] }),
            ),
            override_preferences: v.pipe(
              v.boolean(),
              v.description(
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('A map of workflow settings.'),
      ),
    ),
    sha: v.pipe(v.string(), v.description('The SHA hash of the workflow data. (read-only).')),
    steps: v.pipe(
      v.array(WorkflowStepSchema),
      v.description('A list of workflow step objects in the workflow.'),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use tags to organize resources internally within your account. For example, by team or product area.',
        ),
      ),
    ),
    trigger_data_json_schema: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        ),
      ),
    ),
    trigger_events: v.optional(
      v.pipe(
        v.array(WorkflowTriggerEventsSchema),
        v.description(
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
        ),
      ),
    ),
    trigger_frequency: v.optional(
      v.pipe(
        v.picklist(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant']),
        v.description(
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        ),
        v.metadata({ examples: ['every_trigger'] }),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the workflow was last updated. (read-only).'),
    ),
    updated_by: v.optional(
      v.pipe(
        v.union([MemberUserSchema, v.nullable(v.any())]),
        v.description(
          'Information about the user who last updated the workflow. Only included in detailed views. (read-only).',
        ),
      ),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('Whether the workflow and its steps are in a valid state. (read-only).'),
    ),
  }),
  v.description('A workflow object.'),
  v.metadata({
    examples: [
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
  }),
)

export type ShowWorkflowResponse = v.InferOutput<typeof ShowWorkflowResponseSchema>

export const StaticAudienceRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('A description of the audience.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the audience.')),
    type: v.pipe(
      v.literal('static'),
      v.description('The type of audience. Set to `static` for static audiences.'),
    ),
  }),
  v.description('Request body for creating/updating a static audience.'),
  v.metadata({
    examples: [
      { description: 'Manually managed list of beta testers', name: 'Beta users', type: 'static' },
    ],
  }),
)

export type StaticAudienceRequest = v.InferOutput<typeof StaticAudienceRequestSchema>

export const AudienceConditionSchema = v.pipe(
  v.object({
    argument: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The argument to compare against. Can be a static value (string, number, boolean) or a dynamic path expression. For `is_timestamp_between`, a JSON object with ISO 8601 `start` and `end` datetimes, where `start` is before `end`.',
        ),
        v.metadata({ examples: ['premium'] }),
      ),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The operator to use when evaluating the condition. `is_audience_member` and `is_not_audience_member` can't be used when creating or updating an audience.",
      ),
      v.metadata({ examples: ['equal_to'] }),
    ),
    property: v.pipe(
      v.string(),
      v.description(
        'The property to be evaluated. Properties are dynamic values using path expressions like `recipient.plan` or `recipient.created_at`.',
      ),
      v.metadata({ examples: ['recipient.plan'] }),
    ),
  }),
  v.description('A condition to evaluate for audience membership.'),
  v.metadata({
    examples: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
  }),
)

export type AudienceCondition = v.InferOutput<typeof AudienceConditionSchema>

export const DynamicAudienceRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('A description of the audience.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the audience.')),
    segments: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              conditions: v.pipe(
                v.pipe(v.array(AudienceConditionSchema), v.maxLength(10)),
                v.description(
                  'A list of conditions within this segment, joined by AND. At most 10 conditions.',
                ),
              ),
            }),
          ),
          v.maxLength(10),
        ),
        v.description(
          'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR. At most 10 segments.',
        ),
      ),
    ),
    type: v.pipe(
      v.literal('dynamic'),
      v.description('The type of audience. Set to `dynamic` for dynamic audiences.'),
    ),
  }),
  v.description('Request body for creating/updating a dynamic audience.'),
  v.metadata({
    examples: [
      {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    ],
  }),
)

export type DynamicAudienceRequest = v.InferOutput<typeof DynamicAudienceRequestSchema>

export const AudienceRequestSchema = v.pipe(
  v.union([
    v.intersect([StaticAudienceRequestSchema, v.object({ type: v.literal('static') })]),
    v.intersect([DynamicAudienceRequestSchema, v.object({ type: v.literal('dynamic') })]),
  ]),
  v.description(
    'An audience object with attributes to create or update an audience. Use `type: static` for audiences with explicitly managed members, or `type: dynamic` for audiences with segment-based membership.',
  ),
  v.metadata({
    examples: [
      {
        description: 'Users on the premium plan',
        name: 'Premium users',
        segments: [
          {
            conditions: [{ argument: 'premium', operator: 'equal_to', property: 'recipient.plan' }],
          },
        ],
        type: 'dynamic',
      },
    ],
  }),
)

export type AudienceRequest = v.InferOutput<typeof AudienceRequestSchema>

export const InlineIdentifyUserRequestSchema = v.pipe(
  v.strictObject({
    email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The email address to set on the user.')),
    ),
    id: v.pipe(v.string(), v.description('The ID of the user.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The display name to set on the user.')),
    ),
  }),
  v.description(
    'A user recipient with optional identify properties. When email or name are provided, the user is created or updated as part of the workflow run. The collection is always `$users` and should not be sent.',
  ),
  v.metadata({ examples: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }] }),
)

export type InlineIdentifyUserRequest = v.InferOutput<typeof InlineIdentifyUserRequestSchema>

export const WorkflowSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        'Whether the workflow is [active](https://docs.knock.app/concepts/workflows#workflow-status) in the current environment. (read-only).',
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
        ),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
        ),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the workflow was created. (read-only).'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of when the workflow was deleted. (read-only).'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the workflow exists. (read-only).'),
    ),
    exit_criteria: v.optional(ExitCriteriaSchema),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the workflow object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the workflow. Must be at maximum 255 characters in length.'),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_commercial: v.pipe(
              v.boolean(),
              v.description('Whether the workflow is commercial. Defaults to false.'),
              v.metadata({ examples: [false] }),
            ),
            override_preferences: v.pipe(
              v.boolean(),
              v.description(
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('A map of workflow settings.'),
      ),
    ),
    sha: v.pipe(v.string(), v.description('The SHA hash of the workflow data. (read-only).')),
    steps: v.pipe(
      v.array(WorkflowStepSchema),
      v.description('A list of workflow step objects in the workflow.'),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use tags to organize resources internally within your account. For example, by team or product area.',
        ),
      ),
    ),
    trigger_data_json_schema: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        ),
      ),
    ),
    trigger_events: v.optional(
      v.pipe(
        v.array(WorkflowTriggerEventsSchema),
        v.description(
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
        ),
      ),
    ),
    trigger_frequency: v.optional(
      v.pipe(
        v.picklist(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant']),
        v.description(
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        ),
        v.metadata({ examples: ['every_trigger'] }),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the workflow was last updated. (read-only).'),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('Whether the workflow and its steps are in a valid state. (read-only).'),
    ),
  }),
  v.description(
    'A workflow object. Read more in the [docs](https://docs.knock.app/concepts/workflows).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WarehouseSyncChangeTrackingSchema = v.pipe(
  v.partial(
    v.object({
      is_deleted_column: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A boolean column that marks a row as deleted. Requires `last_modified_column`.',
        ),
      ),
      last_modified_column: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A timestamp column that changes whenever a row changes. With it, each run reads only rows changed since the last run.',
        ),
      ),
    }),
  ),
  v.description('How the sync detects changed and deleted rows.'),
  v.metadata({
    examples: [{ is_deleted_column: 'is_deleted', last_modified_column: 'updated_at' }],
  }),
)

export type WarehouseSyncChangeTracking = v.InferOutput<typeof WarehouseSyncChangeTrackingSchema>

export const WarehouseSyncMappingSchema = v.pipe(
  v.object({
    on_null: v.pipe(
      v.optional(v.picklist(['set_null', 'preserve']), 'set_null'),
      v.description(
        'What to do when the column is `NULL`. `set_null` clears the Knock field, and `preserve` keeps its current value.',
      ),
    ),
    source_column: v.pipe(
      v.string(),
      v.description(
        'The column to read. Can be a dotted path into an object column, such as `PROPERTIES.plan`.',
      ),
    ),
    target_field: v.pipe(v.string(), v.description('The Knock field to write the value to.')),
  }),
  v.description('Maps one column from the warehouse to one field in Knock.'),
  v.metadata({
    examples: [{ on_null: 'set_null', source_column: 'email', target_field: 'email' }],
  }),
)

export type WarehouseSyncMapping = v.InferOutput<typeof WarehouseSyncMappingSchema>

export const WarehouseSyncSourceSchema = v.pipe(
  v.object({
    mode: v.pipe(
      v.picklist(['relation', 'sql']),
      v.description('Whether the sync reads a table or view, or a SQL query.'),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The name of the table or view. Required when `mode` is `relation`.'),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The SQL query to read. Required when `mode` is `sql`.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The schema of the table or view. Required when `mode` is `relation`.'),
      ),
    ),
  }),
  v.description(
    'The rows a warehouse sync reads: a table or view (`relation`), or the result of a SQL query (`sql`).',
  ),
  v.metadata({
    examples: [{ mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' }],
  }),
)

export type WarehouseSyncSource = v.InferOutput<typeof WarehouseSyncSourceSchema>

export const WarehouseSyncTargetSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        audience_key: v.pipe(
          v.nullable(v.string()),
          v.description('The key of the static audience the rows become members of.'),
        ),
        collection: v.pipe(
          v.nullable(v.string()),
          v.description('The object collection the rows are written to.'),
        ),
      }),
    ),
  ),
  v.description(
    'The collection or audience the sync writes to. `object` and `subscription` syncs set `collection`, and `static_audience_membership` syncs set `audience_key`. Null for `user` and `tenant` syncs.',
  ),
  v.metadata({ examples: [{ collection: 'projects' }] }),
)

export type WarehouseSyncTarget = v.InferOutput<typeof WarehouseSyncTargetSchema>

export const WarehouseSyncSchema = v.pipe(
  v.object({
    change_tracking: v.optional(WarehouseSyncChangeTrackingSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the sync was created. (read-only).'),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional description of the sync. Maximum of 280 characters allowed.'),
      ),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether the sync runs on its schedule.')),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment the sync belongs to. (read-only).'),
    ),
    frequency_minutes: v.pipe(
      v.union([
        v.literal(10),
        v.literal(15),
        v.literal(60),
        v.literal(360),
        v.literal(720),
        v.literal(1440),
      ]),
      v.description('How often the sync runs, in minutes.'),
    ),
    has_unpublished_changes: v.pipe(
      v.boolean(),
      v.description("Whether the sync has a draft that hasn't been published."),
    ),
    key: v.pipe(v.string(), v.description('The unique key of the sync in its environment.')),
    last_failure: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              message: v.pipe(v.string(), v.description('What went wrong.')),
              stage: v.pipe(
                v.picklist(['extract', 'load', 'apply']),
                v.description(
                  'Where the run failed: reading the warehouse (`extract`), sending rows to Knock (`load`), or applying them (`apply`).',
                ),
              ),
            }),
          ),
        ),
        v.description('The last run failure, cleared when a run succeeds.'),
      ),
    ),
    last_published_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the sync was last published.'),
      ),
    ),
    mappings: v.pipe(
      v.array(WarehouseSyncMappingSchema),
      v.description('How columns map to Knock fields.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
      ),
    ),
    primary_key_column: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The column that uniquely identifies each row.'),
      ),
    ),
    publish_error: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("Why the last publish didn't go live, when it failed."),
      ),
    ),
    sha: v.pipe(v.string(), v.description("The SHA hash of the sync's definition. (read-only).")),
    source: v.optional(WarehouseSyncSourceSchema),
    status: v.pipe(
      v.picklist(['draft', 'publishing', 'delivery_failed', 'paused', 'needs_attention', 'live']),
      v.description('The status of the sync.'),
    ),
    target: v.optional(WarehouseSyncTargetSchema),
    target_type: v.pipe(
      v.picklist(['user', 'tenant', 'object', 'static_audience_membership', 'subscription']),
      v.description("What each row becomes in Knock. Can't change after creation."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the returned version was saved. (read-only).'),
    ),
    version_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the version returned. Send it back when saving to make sure nobody saved since.',
      ),
    ),
    warehouse_key: v.pipe(
      v.string(),
      v.description("The key of the warehouse the sync reads from. Can't change after creation."),
    ),
  }),
  v.description(
    'A warehouse sync reads rows from a warehouse on a schedule and writes them to Knock as users, tenants, objects, audience members, or subscriptions.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WarehouseSync = v.InferOutput<typeof WarehouseSyncSchema>

export const GoalResourceAttachmentSchema = v.pipe(
  v.object({
    attribution_window_days: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)),
      v.description(
        'The number of days after a message is sent in which a goal completion is attributed to it.',
      ),
    ),
    goal_key: v.pipe(v.string(), v.description('The key of the attached goal.')),
    resource_key: v.pipe(
      v.string(),
      v.description('The key of the workflow, guide, or broadcast.'),
    ),
    resource_type: v.pipe(
      v.picklist(['workflow', 'guide', 'broadcast']),
      v.description('The type of resource the goal is attached to.'),
    ),
  }),
  v.description(
    'A goal attached to a workflow, guide, or broadcast in one environment. An attachment goes live without a commit.',
  ),
  v.metadata({
    examples: [
      {
        attribution_window_days: 7,
        goal_key: 'trial-conversion',
        resource_key: 'trial-onboarding',
        resource_type: 'workflow',
      },
    ],
  }),
)

export type GoalResourceAttachment = v.InferOutput<typeof GoalResourceAttachmentSchema>

export const VariableSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The description of the variable.')),
    ),
    environment_values: v.optional(
      v.pipe(
        v.record(v.string(), v.nullable(v.string())),
        v.description(
          'A map of environment slugs to their override values. Only present for project-scoped responses.',
        ),
      ),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the variable was created.'),
    ),
    key: v.pipe(v.string(), v.description('The key of the variable.')),
    type: v.pipe(
      v.optional(v.picklist(['public', 'secret']), 'public'),
      v.description('The type of the variable.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the variable was last updated.'),
    ),
    value: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The default value of the variable. For secret variables, this is obfuscated.',
        ),
      ),
    ),
  }),
  v.description('An environment variable object.'),
  v.metadata({
    examples: [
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
  }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const PaginatedVariableResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(VariableSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Variable. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedVariableResponse = v.InferOutput<typeof PaginatedVariableResponseSchema>

export const WarehouseSchema = v.pipe(
  v.object({
    connection_error: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'The error from the last connection test, with a `code` and a `message`. Null when the last test passed.',
        ),
      ),
    ),
    connection_settings: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'How Knock connects to the warehouse. The fields depend on the warehouse type, such as `host`, `port`, `database`, and `username`, or `project_id`, `region`, and `service_account_email` for BigQuery. Credentials such as passwords are never returned.',
        ),
      ),
    ),
    connection_status: v.pipe(
      v.picklist([
        'not_configured',
        'key_not_installed',
        'failed',
        'connecting',
        'untested',
        'connected',
      ]),
      v.description("The status of the warehouse's connection."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the warehouse was created.'),
    ),
    key: v.pipe(v.string(), v.description('The unique key of the warehouse.')),
    last_tested_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the connection was last tested.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the warehouse.')),
    type: v.pipe(
      v.picklist(['redshift', 'snowflake', 'postgres', 'bigquery']),
      v.description('The type of data warehouse.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the warehouse was last updated.'),
    ),
  }),
  v.description(
    'A warehouse is one database in your data warehouse that Knock reads from. Warehouses belong to the project and are shared by every environment.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Warehouse = v.InferOutput<typeof WarehouseSchema>

export const DetachGoalResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the detach operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from detaching a goal.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type DetachGoalResponse = v.InferOutput<typeof DetachGoalResponseSchema>

export const WrappedTranslationResponseSchema = v.pipe(
  v.object({ translation: TranslationSchema }),
  v.description('Wraps the Translation response under the `translation` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedTranslationResponse = v.InferOutput<typeof WrappedTranslationResponseSchema>

export const WorkflowBranchStepBranchSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description('A set of conditions to be evaluated for this branch.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the branch.'),
        v.metadata({ examples: ['The name of the branch.'] }),
      ),
      steps: v.pipe(
        v.array(WorkflowStepSchema),
        v.description('A list of steps that will be executed if the branch is chosen.'),
      ),
      terminates: v.pipe(
        v.boolean(),
        v.description(
          'If the workflow should halt at the end of the branch. Defaults to false if not provided.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('A branch in a branch step.'),
  v.metadata({
    examples: [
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
)

export type WorkflowBranchStepBranch = v.InferOutput<typeof WorkflowBranchStepBranchSchema>

export const WrappedEmailLayoutRequestRequestSchema = v.pipe(
  v.object({ email_layout: EmailLayoutRequestSchema }),
  v.description('Wraps the EmailLayoutRequest request under the email_layout key.'),
  v.metadata({
    examples: [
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
)

export type WrappedEmailLayoutRequestRequest = v.InferOutput<
  typeof WrappedEmailLayoutRequestRequestSchema
>

export const ChannelGroupRuleRequestSchema = v.pipe(
  v.object({
    argument: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For conditional rules, the value to compare against. Required for `if` and `unless` rules unless the operator takes no value, such as `exists`. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        ),
      ),
    ),
    channel_key: v.pipe(v.string(), v.description('The key of the channel this rule applies to.')),
    index: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The order index of this rule within the channel group.'),
      ),
    ),
    operator: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description(
          'For conditional rules, the operator to apply. Required for `if` and `unless` rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
        ),
        v.metadata({ examples: ['equal_to'] }),
      ),
    ),
    rule_type: v.pipe(
      v.picklist(['if', 'unless', 'always']),
      v.description(
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      ),
    ),
    variable: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For conditional rules, the variable to evaluate. Required for `if` and `unless` rules, except with an audience operator. For `is_in_random_cohort`, must be `recipient.id`.',
        ),
      ),
    ),
  }),
  v.description(
    'A rule that determines if a channel should be executed as part of a channel group.',
  ),
  v.metadata({ examples: [{ channel_key: 'email-channel', index: 0, rule_type: 'always' }] }),
)

export type ChannelGroupRuleRequest = v.InferOutput<typeof ChannelGroupRuleRequestSchema>

export const ChannelGroupRequestSchema = v.pipe(
  v.object({
    channel_rules: v.optional(
      v.pipe(
        v.array(ChannelGroupRuleRequestSchema),
        v.description('Rules for determining which channels should be used.'),
      ),
    ),
    channel_type: v.pipe(
      v.picklist(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http']),
      v.description('The type of channels contained in this group.'),
    ),
    name: v.pipe(v.string(), v.description('The human-readable name of the channel group.')),
    operator: v.optional(
      v.pipe(
        v.picklist(['any', 'all']),
        v.description(
          "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel. Defaults to `any`.",
        ),
      ),
    ),
    visible_in: v.optional(
      v.pipe(
        v.array(v.picklist(['workflow', 'broadcast'])),
        v.description(
          'Optional. Where the channel group is visible as a step destination. Defaults to both workflow and broadcast when creating; omitted on update preserves the existing value.',
        ),
      ),
    ),
  }),
  v.description('A request to create or update a channel group.'),
  v.metadata({
    examples: [
      {
        channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
        channel_type: 'push',
        name: 'Push Notification Group',
        operator: 'any',
      },
    ],
  }),
)

export type ChannelGroupRequest = v.InferOutput<typeof ChannelGroupRequestSchema>

export const WrappedChannelGroupRequestRequestSchema = v.pipe(
  v.object({ channel_group: ChannelGroupRequestSchema }),
  v.description('Wraps the ChannelGroupRequest request under the channel_group key.'),
  v.metadata({
    examples: [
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
)

export type WrappedChannelGroupRequestRequest = v.InferOutput<
  typeof WrappedChannelGroupRequestRequestSchema
>

export const StaticAudienceSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the audience was created.'),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('A description of the audience.'),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the audience exists.'),
    ),
    key: v.pipe(v.string(), v.description('The unique key of the audience.')),
    name: v.pipe(v.string(), v.description('The name of the audience.')),
    sha: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The SHA hash of the audience data.')),
    ),
    type: v.pipe(
      v.literal('static'),
      v.description('The type of audience. Always `static` for static audiences.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the audience was last updated.'),
    ),
  }),
  v.description('A static audience where members are explicitly added or removed via the API.'),
  v.metadata({
    examples: [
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
  }),
)

export type StaticAudience = v.InferOutput<typeof StaticAudienceSchema>

export const DynamicAudienceSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the audience was created.'),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('A description of the audience.'),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the audience exists.'),
    ),
    key: v.pipe(v.string(), v.description('The unique key of the audience.')),
    name: v.pipe(v.string(), v.description('The name of the audience.')),
    segments: v.pipe(
      v.array(
        v.object({
          conditions: v.pipe(
            v.array(AudienceConditionSchema),
            v.description('A list of conditions within this segment, joined by AND.'),
          ),
        }),
      ),
      v.description(
        'A list of segments that define the dynamic audience membership criteria. Each segment contains one or more conditions joined by AND. Multiple segments are joined by OR.',
      ),
    ),
    sha: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The SHA hash of the audience data.')),
    ),
    type: v.pipe(
      v.literal('dynamic'),
      v.description('The type of audience. Always `dynamic` for dynamic audiences.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the audience was last updated.'),
    ),
  }),
  v.description(
    'A dynamic audience where membership is determined by segment conditions evaluated at runtime.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type DynamicAudience = v.InferOutput<typeof DynamicAudienceSchema>

export const AudienceSchema = v.pipe(
  v.union([
    v.intersect([StaticAudienceSchema, v.object({ type: v.literal('static') })]),
    v.intersect([DynamicAudienceSchema, v.object({ type: v.literal('dynamic') })]),
  ]),
  v.description(
    'An audience defines a set of users that can be targeted for notifications. Can be either a `StaticAudience` (members explicitly added/removed) or a `DynamicAudience` (members determined by segment conditions).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Audience = v.InferOutput<typeof AudienceSchema>

export const PaginatedAudienceResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(AudienceSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Audience. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedAudienceResponse = v.InferOutput<typeof PaginatedAudienceResponseSchema>

export const RequestTemplateQueryParamsSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.description(
        'A template string that should resolve to a JSON object representing the query params.',
      ),
      v.metadata({ examples: ['{{ data.request_query_params }}'] }),
    ),
    v.pipe(
      v.array(
        v.object({
          key: v.pipe(
            v.string(),
            v.description('The key of the query param.'),
            v.metadata({ examples: ['key'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the query param.'),
            v.metadata({ examples: ['value'] }),
          ),
        }),
      ),
      v.description(
        'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
      ),
      v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
    ),
  ]),
  v.description(
    'The query params of the request. Can be a template string or a list of key-value pairs.',
  ),
  v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
)

export type RequestTemplateQueryParams = v.InferOutput<typeof RequestTemplateQueryParamsSchema>

export const EnvironmentDefaultsPreferenceSetSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        categories: v.pipe(
          v.object({}),
          v.description(
            'A map of category key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          ),
        ),
        channel_types: v.pipe(
          v.object({}),
          v.description(
            'A map of channel type to a boolean or an object containing `conditions`. Valid channel types are `email`, `sms`, `push`, `chat`, `in_app_feed`, and `http`.',
          ),
        ),
        channels: v.pipe(
          v.object({}),
          v.description('A map of channel ID to a boolean or an object containing `conditions`.'),
        ),
        commercial_subscribed: v.pipe(
          v.union([v.boolean(), v.object({})]),
          v.description(
            'Whether the recipient is subscribed to commercial messages, as a boolean or a settings object.',
          ),
        ),
        workflows: v.pipe(
          v.object({}),
          v.description(
            'A map of workflow key to a boolean or an object containing `channel_types`, `channels`, and `conditions`.',
          ),
        ),
      }),
    ),
  ),
  v.description(
    'A preference set applied to every recipient in the environment unless the recipient overrides it. The `__persistence_strategy__` and `__strategy__` keys are not supported, because defaults are always replaced in full.',
  ),
  v.metadata({
    examples: [
      {
        categories: {
          marketing: false,
          transactional: { channel_types: { email: true, push: true } },
        },
        channel_types: { email: true, sms: false },
        workflows: { 'new-comment': { channel_types: { push: false } } },
      },
    ],
  }),
)

export type EnvironmentDefaultsPreferenceSet = v.InferOutput<
  typeof EnvironmentDefaultsPreferenceSetSchema
>

export const WarehouseSyncRunSchema = v.pipe(
  v.object({
    ended_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the run ended.'),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              message: v.pipe(v.string(), v.description('What went wrong.')),
              stage: v.pipe(
                v.picklist(['extract', 'load', 'apply']),
                v.description('Where the run failed.'),
              ),
            }),
          ),
        ),
        v.description('Why the run failed.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the run.')),
    load_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The ID of the delivery of rows to Knock. Null when the run hasn't sent rows yet, failed before sending them, or found no changes.",
        ),
      ),
    ),
    records_errored: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('How many rows failed before reaching Knock.'),
      ),
    ),
    records_processed: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('How many changed rows were read from the warehouse.'),
      ),
    ),
    rows_applied: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('How many rows were applied in Knock.'),
      ),
    ),
    rows_failed: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('How many rows failed to apply in Knock.'),
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the run started.'),
      ),
    ),
    status: v.pipe(
      v.picklist(['running', 'completed', 'completed_with_errors', 'failed']),
      v.description('The status of the run.'),
    ),
    submitted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the run was queued.'),
      ),
    ),
  }),
  v.description(
    'One run of a warehouse sync: reading changed rows from the warehouse, then applying them in Knock.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WarehouseSyncRun = v.InferOutput<typeof WarehouseSyncRunSchema>

export const CloneGoalRequestSchema = v.pipe(
  v.object({
    environment: v.pipe(v.string(), v.description('The destination environment slug.')),
    key: v.pipe(v.string(), v.description('The key for the cloned goal.')),
    name: v.pipe(v.string(), v.description('The name for the cloned goal.')),
  }),
  v.description('The destination key, name, and environment for the cloned goal.'),
  v.metadata({
    examples: [
      { environment: 'production', key: 'trial-conversion-copy', name: 'Trial Conversion Copy' },
    ],
  }),
)

export type CloneGoalRequest = v.InferOutput<typeof CloneGoalRequestSchema>

export const WrappedCloneGoalRequestRequestSchema = v.pipe(
  v.object({ clone: CloneGoalRequestSchema }),
  v.description('Wraps the CloneGoalRequest request under the clone key.'),
  v.metadata({
    examples: [
      {
        clone: {
          environment: 'production',
          key: 'trial-conversion-copy',
          name: 'Trial Conversion Copy',
        },
      },
    ],
  }),
)

export type WrappedCloneGoalRequestRequest = v.InferOutput<
  typeof WrappedCloneGoalRequestRequestSchema
>

export const CreateEnvironmentRequestSchema = v.pipe(
  v.object({
    hide_pii_data: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      ),
    ),
    label_color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A 3- or 6-digit hex color code for the environment label in the dashboard. A color is picked at random when omitted.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "A human-readable name for the environment. The environment's slug is derived from it and must be unique in the project.",
      ),
    ),
    preceding_environment: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The slug of the environment the new environment comes directly after. Cannot be the last environment (Production). Defaults to the environment just before Production.',
        ),
      ),
    ),
  }),
  v.description('A request to create an environment.'),
  v.metadata({
    examples: [
      {
        hide_pii_data: false,
        label_color: '#14B8A7',
        name: 'Staging',
        preceding_environment: 'development',
      },
    ],
  }),
)

export type CreateEnvironmentRequest = v.InferOutput<typeof CreateEnvironmentRequestSchema>

export const WarehouseSyncRequestSchema = v.pipe(
  v.partial(
    v.object({
      change_tracking: WarehouseSyncChangeTrackingSchema,
      description: v.pipe(
        v.nullable(v.string()),
        v.description('An optional description of the sync. Maximum of 280 characters allowed.'),
      ),
      mappings: v.pipe(
        v.array(WarehouseSyncMappingSchema),
        v.description('How columns map to Knock fields.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the sync. Must be at minimum 1 character and at maximum 255 characters in length.',
        ),
      ),
      primary_key_column: v.pipe(
        v.nullable(v.string()),
        v.description('The column that uniquely identifies each row.'),
      ),
      source: WarehouseSyncSourceSchema,
      target: WarehouseSyncTargetSchema,
      target_type: v.pipe(
        v.picklist(['user', 'tenant', 'object', 'static_audience_membership', 'subscription']),
        v.description("What each row becomes in Knock. Can't change after creation."),
      ),
      version_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "The `version_id` of the sync you last read. When it isn't the current version, someone saved since, and the request is refused.",
        ),
      ),
      warehouse_key: v.pipe(
        v.string(),
        v.description("The key of the warehouse the sync reads from. Can't change after creation."),
      ),
    }),
  ),
  v.description(
    "A warehouse sync payload for upsert or validate. Fields left out keep their current values. `warehouse_key`, `target_type`, and `target` are required to create a sync and can't change after. Change `enabled` and `frequency_minutes` with the settings endpoint.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WarehouseSyncRequest = v.InferOutput<typeof WarehouseSyncRequestSchema>

export const WrappedWarehouseSyncRequestResponseSchema = v.pipe(
  v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
  v.description('Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.'),
  v.metadata({
    examples: [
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
  }),
)

export type WrappedWarehouseSyncRequestResponse = v.InferOutput<
  typeof WrappedWarehouseSyncRequestResponseSchema
>

export const BroadcastSchema = v.pipe(
  v.object({
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the broadcast was archived.'),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of categories that the broadcast belongs to.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the broadcast was created. (read-only).'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the broadcast exists. (read-only).'),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the broadcast object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the broadcast. Must be at maximum 255 characters in length.'),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the broadcast is scheduled to be sent.'),
      ),
    ),
    sent_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the broadcast was sent. (read-only).'),
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_commercial: v.pipe(
              v.boolean(),
              v.description('Whether the broadcast is commercial. Defaults to true.'),
              v.metadata({ examples: [true] }),
            ),
            override_preferences: v.pipe(
              v.boolean(),
              v.description(
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('A map of broadcast settings.'),
      ),
    ),
    sha: v.pipe(v.string(), v.description('The SHA hash of the workflow data. (read-only).')),
    status: v.pipe(
      v.picklist(['draft', 'scheduled', 'sent']),
      v.description('The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.'),
    ),
    steps: v.pipe(
      v.array(
        v.pipe(
          v.union([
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
          ]),
          v.description(
            'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
          ),
        ),
      ),
      v.description(
        'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
        ),
      ),
    ),
    target_audience_key: v.optional(
      v.pipe(v.string(), v.description('The key of the audience to target for this broadcast.')),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the broadcast was last updated. (read-only).'),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('Whether the broadcast and its steps are in a valid state. (read-only).'),
    ),
  }),
  v.description('A broadcast object.'),
  v.metadata({
    examples: [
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
  }),
)

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

export const PaginatedBroadcastResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(BroadcastSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Broadcast. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedBroadcastResponse = v.InferOutput<typeof PaginatedBroadcastResponseSchema>

export const EmailLayoutSchema = v.pipe(
  v.object({
    branding_overrides: v.optional(BrandingOverridesSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the email layout was created.'),
    ),
    environment: v.optional(
      v.pipe(v.string(), v.description('The environment of the email layout.')),
    ),
    footer_links: v.optional(
      v.pipe(
        v.array(
          v.object({
            text: v.pipe(v.string(), v.description('The text to display as the link.')),
            url: v.pipe(v.string(), v.description('The URL to link to.')),
          }),
        ),
        v.description('A list of one or more items to show in the footer of the email layout.'),
      ),
    ),
    html_layout: v.pipe(
      v.string(),
      v.description('The complete HTML or MJML content of the email layout.'),
    ),
    is_mjml: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this layout uses MJML format. When true, html_layout must contain <mjml> tags.',
        ),
      ),
    ),
    key: v.pipe(v.string(), v.description('The unique key for this email layout.')),
    name: v.pipe(v.string(), v.description('The human-readable name of this email layout.')),
    sha: v.pipe(v.string(), v.description('The SHA of the email layout.')),
    text_layout: v.pipe(
      v.string(),
      v.description('The complete plaintext content of the email layout.'),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of when the email layout was last updated.'),
      ),
    ),
  }),
  v.description('A versioned email layout used within an environment.'),
  v.metadata({
    examples: [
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
  }),
)

export type EmailLayout = v.InferOutput<typeof EmailLayoutSchema>

export const PaginatedEmailLayoutResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(EmailLayoutSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of EmailLayout. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedEmailLayoutResponse = v.InferOutput<typeof PaginatedEmailLayoutResponseSchema>

export const WrappedBroadcastResponseSchema = v.pipe(
  v.object({ broadcast: BroadcastSchema }),
  v.description('Wraps the Broadcast response under the `broadcast` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedBroadcastResponse = v.InferOutput<typeof WrappedBroadcastResponseSchema>

export const RunWorkflowResponseSchema = v.pipe(
  v.object({
    workflow_run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the workflow run.'),
    ),
  }),
  v.description('A response to a run workflow request.'),
  v.metadata({ examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }] }),
)

export type RunWorkflowResponse = v.InferOutput<typeof RunWorkflowResponseSchema>

export const ChannelEnvironmentSettingsSchema = v.pipe(
  v.object({
    channel_settings: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Channel-type-specific settings (e.g., from_address for email). Structure varies by channel type.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for these environment settings.'),
    ),
    is_sandbox: v.pipe(
      v.boolean(),
      v.description(
        'Whether the channel is in sandbox mode for this environment. Sandbox mode may prevent actual message delivery.',
      ),
    ),
    is_valid: v.pipe(
      v.boolean(),
      v.description(
        'Whether the channel configuration is valid and ready to send messages in this environment.',
      ),
    ),
    provider_settings: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Provider-specific settings (e.g., API keys, credentials). Structure varies by provider. Secret values are obfuscated unless they are Liquid templates.',
        ),
      ),
    ),
  }),
  v.description('Environment-specific settings for a channel.'),
  v.metadata({
    examples: [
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
  }),
)

export type ChannelEnvironmentSettings = v.InferOutput<typeof ChannelEnvironmentSettingsSchema>

export const ChannelSchema = v.pipe(
  v.object({
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the channel was deleted.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the channel was created.'),
    ),
    custom_icon_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional URL to a custom icon for the channel. Only used for display purposes in the dashboard.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("Optional description of the channel's purpose or usage."),
      ),
    ),
    environment_settings: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), ChannelEnvironmentSettingsSchema)),
        v.description(
          "Per-environment settings for this channel, keyed by environment slug (e.g., 'development', 'production'). Only included when requested via the `include` parameter or when retrieving a single channel.",
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier for the channel.')),
    key: v.pipe(
      v.string(),
      v.description('Unique identifier for the channel within a project (immutable once created).'),
    ),
    name: v.pipe(v.string(), v.description('The human-readable name of the channel.')),
    provider: v.pipe(
      v.string(),
      v.description(
        'The ID of the provider that this channel uses to deliver messages. Learn more about the providers available [in our documentation](https://docs.knock.app/integrations/overview).',
      ),
    ),
    type: v.pipe(
      v.picklist(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http']),
      v.description('The type of channel, determining what kind of messages it can send.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the channel was last updated.'),
    ),
    visible_in: v.optional(
      v.pipe(
        v.array(v.picklist(['workflow', 'broadcast'])),
        v.description(
          'The resources where this channel is visible as a step destination (e.g. workflow, broadcast).',
        ),
      ),
    ),
  }),
  v.description('A configured channel, which is a way to route messages to a provider.'),
  v.metadata({
    examples: [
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
  }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelGroupRuleSchema = v.pipe(
  v.object({
    argument: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For conditional rules, the value to compare against. For `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.',
        ),
      ),
    ),
    channel: ChannelSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the rule was created.'),
    ),
    index: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The order index of this rule within the channel group.'),
    ),
    operator: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description(
          'For conditional rules, the operator to apply. For `is_in_random_cohort`, `variable` must be `recipient.id` and `argument` is a 0–100 percentage.',
        ),
        v.metadata({ examples: ['equal_to'] }),
      ),
    ),
    rule_type: v.pipe(
      v.picklist(['if', 'unless', 'always']),
      v.description(
        'The type of rule (if = conditional, unless = negative conditional, always = always apply).',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the rule was last updated.'),
    ),
    variable: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must be `recipient.id`.',
        ),
      ),
    ),
  }),
  v.description(
    'A rule that determines if a channel should be executed as part of a channel group.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ChannelGroupRule = v.InferOutput<typeof ChannelGroupRuleSchema>

export const WrappedAudienceResponseSchema = v.pipe(
  v.object({ audience: AudienceSchema }),
  v.description('Wraps the Audience response under the `audience` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedAudienceResponse = v.InferOutput<typeof WrappedAudienceResponseSchema>

export const ArchiveWebhookResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a webhook.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveWebhookResponse = v.InferOutput<typeof ArchiveWebhookResponseSchema>

export const CommitSchema = v.pipe(
  v.object({
    author: v.pipe(
      v.object({
        email: v.pipe(v.string(), v.description('The email address of the commit author.')),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the commit author.')),
        ),
      }),
      v.description('The author of the commit.'),
      v.metadata({ examples: [{ email: 'john.doe@example.com', name: 'John Doe' }] }),
    ),
    commit_message: v.optional(
      v.pipe(v.string(), v.description('The optional message about the commit.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the commit was created.'),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The environment of the commit.'),
      v.metadata({ examples: ['development'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the commit.'),
    ),
    promote_group_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The identifier of the promote that created this commit, shared by every commit copied into the environment by the same promote. Null if the commit was not created by a promote.',
      ),
    ),
    promoted_from_commit_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of the commit this commit was promoted from. Null if the commit was not created by a promote.',
      ),
    ),
    resource: v.pipe(
      v.object({
        identifier: v.pipe(v.string(), v.description('The unique identifier for the resource.')),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.union([TranslationCommitResourceMetadataSchema])),
            v.description(
              'Additional details about the resource, based on its type. Set for translation resources, and null for every other type.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ]),
          v.description('The type of the resource object.'),
          v.metadata({ examples: ['workflow'] }),
        ),
      }),
      v.description('The resource object associated with the commit.'),
      v.metadata({
        examples: [{ identifier: 'my-email-layout', metadata: null, type: 'email_layout' }],
      }),
    ),
  }),
  v.description('A commit is a change to a resource within an environment, made by an author.'),
  v.metadata({
    examples: [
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
  }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

export const RevertCommitResponseSchema = v.pipe(
  v.object({ commit: CommitSchema }),
  v.description('The response from reverting a commit, with the new commit under `commit`.'),
  v.metadata({
    examples: [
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
)

export type RevertCommitResponse = v.InferOutput<typeof RevertCommitResponseSchema>

export const PreviewPartialResponseSchema = v.pipe(
  v.object({
    content: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The rendered partial content. Present when result is `success`.'),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.object({
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The partial field that caused the error, if available.'),
                ),
              ),
              message: v.pipe(
                v.string(),
                v.description('A human-readable description of the error.'),
              ),
            }),
          ),
        ),
        v.description(
          'A list of errors encountered during rendering. Present when result is `error`.',
        ),
      ),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('The result of the preview.')),
    type: v.pipe(
      v.picklist(['html', 'text', 'json', 'markdown']),
      v.description('The partial type that was rendered.'),
    ),
  }),
  v.description('A response to a partial preview request.'),
  v.metadata({ examples: [{ content: '<p>Hello, Jane!</p>', result: 'success', type: 'html' }] }),
)

export type PreviewPartialResponse = v.InferOutput<typeof PreviewPartialResponseSchema>

export const ItemSchemaPropertySchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The description of the property.')),
    ),
    item_type: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The referenced item type when the property stores an item reference.'),
      ),
    ),
    key: v.pipe(v.string(), v.description('The property key.')),
    preview_text: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The property preview text.')),
    ),
    type: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The primitive or referenced item type for the property.'),
      ),
    ),
    visible: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the property is visible in the schema management UI.'),
      ),
    ),
  }),
  v.description('A property definition within an item schema.'),
  v.metadata({
    examples: [
      {
        description: "The user's current billing plan.",
        item_type: null,
        key: 'plan',
        preview_text: 'Enterprise',
        type: 'string',
        visible: true,
      },
    ],
  }),
)

export type ItemSchemaProperty = v.InferOutput<typeof ItemSchemaPropertySchema>

export const ItemSchemaSchema = v.pipe(
  v.object({
    item_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The object collection key. Only present for object schemas.'),
      ),
    ),
    item_type: v.pipe(
      v.picklist(['user', 'tenant', 'object']),
      v.description('The item type the schema applies to.'),
    ),
    properties: v.pipe(
      v.array(ItemSchemaPropertySchema),
      v.description('The managed properties for the schema.'),
    ),
  }),
  v.description('A managed schema configuration for users, tenants, or objects.'),
  v.metadata({
    examples: [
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
  }),
)

export type ItemSchema = v.InferOutput<typeof ItemSchemaSchema>

export const PaginatedWarehouseSyncRunResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(WarehouseSyncRunSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedWarehouseSyncRunResponse = v.InferOutput<
  typeof PaginatedWarehouseSyncRunResponseSchema
>

export const BroadcastSendRequestSchema = v.pipe(
  v.partial(
    v.object({
      send_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
        ),
        v.metadata({ examples: ['2024-03-20T10:00:00Z'] }),
      ),
    }),
  ),
  v.description('A request to send or schedule a broadcast.'),
  v.metadata({ examples: [{ send_at: '2024-03-20T10:00:00Z' }] }),
)

export type BroadcastSendRequest = v.InferOutput<typeof BroadcastSendRequestSchema>

export const PaginatedWebhookResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(WebhookSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Webhook. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedWebhookResponse = v.InferOutput<typeof PaginatedWebhookResponseSchema>

export const TagSchema = v.pipe(
  v.object({
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional hex color for the tag (e.g. #3B82F6).'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the tag was created.'),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description of the tag.')),
    ),
    name: v.pipe(v.string(), v.description('The unique name of the tag within a project.')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the tag was last updated.'),
    ),
  }),
  v.description("A named tag in a project's resource-tag catalog."),
  v.metadata({
    examples: [
      {
        color: '#3B82F6',
        created_at: '2021-01-01T00:00:00Z',
        description: 'Billing-related workflows',
        name: 'billing',
        updated_at: '2021-01-01T00:00:00Z',
      },
    ],
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const WarehouseSyncSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether the sync runs on its schedule.')),
      frequency_minutes: v.pipe(
        v.union([
          v.literal(10),
          v.literal(15),
          v.literal(60),
          v.literal(360),
          v.literal(720),
          v.literal(1440),
        ]),
        v.description('How often the sync runs, in minutes.'),
      ),
    }),
  ),
  v.description(
    "The sync's schedule settings. They take effect right away and aren't versioned. Fields left out keep their current values.",
  ),
  v.metadata({ examples: [{ enabled: false, frequency_minutes: 1440 }] }),
)

export type WarehouseSyncSettingsRequest = v.InferOutput<typeof WarehouseSyncSettingsRequestSchema>

export const WrappedGuideRequestRequestSchema = v.pipe(
  v.object({ guide: GuideRequestSchema }),
  v.description('Wraps the GuideRequest request under the guide key.'),
  v.metadata({
    examples: [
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
)

export type WrappedGuideRequestRequest = v.InferOutput<typeof WrappedGuideRequestRequestSchema>

export const AuditLogActorSchema = v.pipe(
  v.nullable(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the user.')),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for the user.'),
      ),
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the user.'))),
    }),
  ),
  v.description('The Knock user who performed the action.'),
  v.metadata({
    examples: [
      {
        email: 'ada@example.com',
        id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
        name: 'Ada Lovelace',
      },
    ],
  }),
)

export type AuditLogActor = v.InferOutput<typeof AuditLogActorSchema>

export const BranchSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the branch was created.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the branch was deleted.'),
      ),
    ),
    last_commit_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of the most-recent commit in the branch.'),
      ),
    ),
    slug: v.pipe(
      v.string(),
      v.description('A unique slug for the branch. Cannot exceed 255 characters.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the branch was last updated.'),
    ),
  }),
  v.description('A branch object.'),
  v.metadata({
    examples: [
      {
        created_at: '2022-10-31T19:59:03Z',
        deleted_at: null,
        last_commit_at: '2022-10-31T19:59:03Z',
        slug: 'feature-branch',
        updated_at: '2022-10-31T19:59:03Z',
      },
    ],
  }),
)

export type Branch = v.InferOutput<typeof BranchSchema>

export const BroadcastRequestSchema = v.pipe(
  v.object({
    categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of categories that the broadcast belongs to.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a broadcast object. Useful for adding notes about the broadcast for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the broadcast. Must be at maximum 255 characters in length.'),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the broadcast is scheduled to be sent.'),
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_commercial: v.pipe(
              v.boolean(),
              v.description('Whether the broadcast is commercial. Defaults to true.'),
              v.metadata({ examples: [true] }),
            ),
            override_preferences: v.pipe(
              v.boolean(),
              v.description(
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('A map of broadcast settings.'),
      ),
    ),
    steps: v.pipe(
      v.array(
        v.pipe(
          v.union([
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
          ]),
          v.description(
            'A step within a broadcast. Each step, regardless of its type, share a common set of core attributes (`type`, `ref`, `name`, `description`, `conditions`).',
          ),
        ),
      ),
      v.description(
        'A list of broadcast step objects in the broadcast. Broadcasts only support channel, branch, and delay steps.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "A list of resource tags attached to the broadcast. Tags must exist in the project's tag catalog.",
        ),
      ),
    ),
    target_audience_key: v.optional(
      v.pipe(v.string(), v.description('The key of the audience to target for this broadcast.')),
    ),
  }),
  v.description('A broadcast request for upserting a broadcast.'),
  v.metadata({
    examples: [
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
  }),
)

export type BroadcastRequest = v.InferOutput<typeof BroadcastRequestSchema>

export const WrappedBroadcastRequestRequestSchema = v.pipe(
  v.object({ broadcast: BroadcastRequestSchema }),
  v.description('Wraps the BroadcastRequest request under the broadcast key.'),
  v.metadata({
    examples: [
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
)

export type WrappedBroadcastRequestRequest = v.InferOutput<
  typeof WrappedBroadcastRequestRequestSchema
>

export const SourceProviderResponseSchema = v.pipe(
  v.object({
    default_action_mappings: v.optional(
      v.pipe(
        v.array(
          v.object({
            action_parameters: v.pipe(
              v.any(),
              v.description('Action-specific data paths and options.'),
            ),
            action_type: v.pipe(
              v.picklist([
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
              ]),
              v.description('The action performed when the mapping matches a source event.'),
            ),
            event_type: v.pipe(v.string(), v.description('Event type to match.')),
          }),
        ),
        v.description(
          'Default event action mappings for the provider. Only present when `include` contains `default_action_mappings`.',
        ),
      ),
    ),
    default_settings: v.pipe(
      v.object({
        enforce_verification: v.pipe(
          v.boolean(),
          v.description('Whether the source should enforce webhook verification.'),
        ),
        event_type_path: v.pipe(
          v.string(),
          v.description('Path to find the event type from the data.'),
        ),
        idempotency_key_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to find the idempotency key from the data.'),
          ),
        ),
        preprocessing_script: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.object({
                  language: v.pipe(v.literal('javascript'), v.description('Script language.')),
                  source: v.pipe(v.string(), v.description('Verification script source code.')),
                }),
              ]),
            ),
            v.description(
              'Verification script source code. Only present when `include` contains `preprocessing_script`.',
            ),
          ),
        ),
        timestamp_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to find the timestamp from the data.'),
          ),
        ),
      }),
      v.description('Default source settings for this provider.'),
    ),
    example_payloads: v.optional(
      v.pipe(
        v.nullable(
          v.union([
            v.pipe(
              v.record(
                v.string(),
                v.array(
                  v.partial(
                    v.object({
                      body: v.pipe(v.nullable(v.any()), v.description('Example payload body.')),
                      headers: v.pipe(
                        v.nullable(v.any()),
                        v.description('Example payload headers.'),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Example payloads keyed by event type.'),
            ),
          ]),
        ),
        v.description(
          'Example payloads keyed by event type. Only present when `include` contains `example_payloads`.',
        ),
      ),
    ),
    key: v.pipe(v.string(), v.description('Provider key.')),
    provider: v.pipe(
      v.object({
        branding: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.object({
                  colors: v.optional(
                    v.nullable(
                      v.union([
                        v.object({
                          primary: v.pipe(v.string(), v.description('Primary brand color.')),
                          secondary: v.pipe(v.string(), v.description('Secondary brand color.')),
                        }),
                      ]),
                    ),
                  ),
                  icon_image: v.pipe(v.string(), v.description('Provider icon image URL or path.')),
                  wordmark_images: v.object({
                    dark: v.pipe(
                      v.string(),
                      v.description('Wordmark image URL or path for dark backgrounds.'),
                    ),
                    light: v.pipe(
                      v.string(),
                      v.description('Wordmark image URL or path for light backgrounds.'),
                    ),
                  }),
                }),
              ]),
            ),
            v.description(
              'Provider branding assets. Only present when `include` contains `branding`.',
            ),
          ),
        ),
        categories: v.pipe(
          v.array(
            v.picklist([
              'Billing',
              'Infrastructure',
              'Analytics',
              'CRM',
              'Ecommerce',
              'Communications',
              'Identity',
            ]),
          ),
          v.description('Provider categories for filtering and grouping.'),
        ),
        description: v.pipe(v.string(), v.description('Provider display description.')),
        knock_tutorial_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Knock tutorial URL for setting up the provider.'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider display name.')),
        webhook_config_deep_link: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Provider webhook configuration URL.')),
        ),
        webhook_docs_url: v.pipe(v.string(), v.description('Provider webhook documentation URL.')),
        website_url: v.pipe(v.nullable(v.string()), v.description('Provider website URL.')),
      }),
      v.description('Provider display metadata.'),
    ),
    static_fields: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'JSON Schema fields needed to configure the source. Only present when `include` contains `static_fields`.',
        ),
      ),
    ),
    version: v.pipe(v.string(), v.description('Provider version.')),
  }),
  v.description('A source provider available for creating sources.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceProviderResponse = v.InferOutput<typeof SourceProviderResponseSchema>

export const RequestTemplateHeadersArraySchema = v.pipe(
  v.array(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The key of the header.'),
        v.metadata({ examples: ['X-API-Key'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the header.'),
        v.metadata({ examples: ['1234567890'] }),
      ),
    }),
  ),
  v.description(
    'A list of key-value pairs for the request headers. Each object should contain key and value fields with string values.',
  ),
  v.metadata({ examples: [[{ key: 'X-API-Key', value: '1234567890' }]] }),
)

export type RequestTemplateHeadersArray = v.InferOutput<typeof RequestTemplateHeadersArraySchema>

export const PaginatedTranslationResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(TranslationSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of Translation. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedTranslationResponse = v.InferOutput<typeof PaginatedTranslationResponseSchema>

export const PaginatedBranchResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(BranchSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Branch. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedBranchResponse = v.InferOutput<typeof PaginatedBranchResponseSchema>

export const SourceRehearseRequestSchema = v.pipe(
  v.object({
    payload: v.pipe(
      v.any(),
      v.description(
        "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
      ),
    ),
  }),
  v.description('Request body for rehearsing a source event.'),
  v.metadata({
    examples: [
      {
        payload: {
          body: { event: 'order.created', order_id: 'ord_123' },
          headers: { 'content-type': 'application/json' },
        },
      },
    ],
  }),
)

export type SourceRehearseRequest = v.InferOutput<typeof SourceRehearseRequestSchema>

export const PreferenceCenterRequestSchema = v.pipe(
  v.object({
    config: v.pipe(v.object({}), v.description('The preference center configuration document.')),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the preference center is enabled for recipients.'),
      ),
    ),
  }),
  v.description('A preference center configuration payload.'),
  v.metadata({
    examples: [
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
)

export type PreferenceCenterRequest = v.InferOutput<typeof PreferenceCenterRequestSchema>

export const SourceRequestSchema = v.pipe(
  v.object({
    custom_image_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional URL for a custom image representing the source.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description of the source.')),
    ),
    environment_settings: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.partial(
              v.object({
                mappings: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        action_parameters: v.optional(
                          v.pipe(
                            v.nullable(v.any()),
                            v.description('The action-specific parameters for the mapping.'),
                          ),
                        ),
                        action_type: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            'The action that is performed when this mapping matches a source event.',
                          ),
                        ),
                        active: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the mapping is active. Set to false to deactivate the mapping without deleting it. Defaults to true.',
                            ),
                          ),
                        ),
                        event_type: v.pipe(
                          v.string(),
                          v.description('The decoded event type that triggers the action.'),
                        ),
                        is_deleted: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether to delete the mapping. Workflow trigger mappings must be marked deleted before they can be removed.',
                            ),
                          ),
                        ),
                      }),
                      v.description('An action mapping to configure for a source event.'),
                    ),
                  ),
                  v.description(
                    'Event action mappings to configure for this source in the environment.',
                  ),
                ),
                settings: v.pipe(
                  v.partial(
                    v.looseObject({
                      enforce_verification: v.boolean(),
                      event_type_path: v.nullable(v.string()),
                      idempotency_key_path: v.nullable(v.string()),
                      preprocess_script: v.pipe(
                        v.nullable(v.union([SourcePreprocessScriptSchema])),
                        v.description(
                          'The preprocess script to configure for this source environment.',
                        ),
                      ),
                      timestamp_path: v.nullable(v.string()),
                    }),
                  ),
                  v.description('Writable source settings for this environment.'),
                ),
              }),
            ),
            v.description('Environment-specific source settings to configure.'),
          ),
        ),
        v.description('Per-environment settings keyed by environment slug.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
    preconfigured_provider: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When creating a source, bootstraps configuration from a preconfigured provider template. Ignored when updating an existing source.',
        ),
      ),
    ),
  }),
  v.description(
    'A source request for setting a source and its environment-specific configuration.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type SourceRequest = v.InferOutput<typeof SourceRequestSchema>

export const WrappedSourceRequestRequestSchema = v.pipe(
  v.object({ source: SourceRequestSchema }),
  v.description('Wraps the SourceRequest request under the source key.'),
  v.metadata({
    examples: [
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
)

export type WrappedSourceRequestRequest = v.InferOutput<typeof WrappedSourceRequestRequestSchema>

export const WrappedAudienceRequestRequestSchema = v.pipe(
  v.object({ audience: AudienceRequestSchema }),
  v.description('Wraps the AudienceRequest request under the audience key.'),
  v.metadata({
    examples: [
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
)

export type WrappedAudienceRequestRequest = v.InferOutput<
  typeof WrappedAudienceRequestRequestSchema
>

export const BroadcastRunResponseSchema = v.pipe(
  v.strictObject({
    broadcast_run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the broadcast run.'),
    ),
    request_id: v.pipe(v.string(), v.description('The ID of the run request.')),
  }),
  v.description('A response to a broadcast run request.'),
  v.metadata({
    examples: [{ broadcast_run_id: '123e4567-e89b-12d3-a456-426614174000', request_id: 'req_123' }],
  }),
)

export type BroadcastRunResponse = v.InferOutput<typeof BroadcastRunResponseSchema>

export const GuideActivationParamsSchema = v.pipe(
  v.union([
    v.pipe(
      v.object({
        status: v.pipe(
          v.boolean(),
          v.description('Whether to activate or deactivate the guide.'),
          v.metadata({ examples: [true] }),
        ),
      }),
      v.description('A request to activate or deactivate a guide.'),
      v.metadata({ examples: [{ status: true }] }),
    ),
    v.pipe(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
            ),
            v.metadata({ examples: ['2024-03-20T10:00:00Z'] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
            ),
            v.metadata({ examples: ['2024-03-21T10:00:00Z'] }),
          ),
        }),
      ),
      v.description(
        'A request to schedule the activation of a guide. At least one of from or until must be provided.',
      ),
      v.metadata({ examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }] }),
    ),
  ]),
  v.description('A request to activate or schedule the activation of a guide.'),
  v.metadata({ examples: [{ active: true }] }),
)

export type GuideActivationParams = v.InferOutput<typeof GuideActivationParamsSchema>

export const PromoteGroupSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.nullable(v.partial(v.object({ email: v.string(), name: v.nullable(v.string()) }))),
        v.description('The user who performed the promote.'),
      ),
    ),
    commit_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of commits copied into the destination environment.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the promote happened.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the promote group.'),
    ),
    source: v.pipe(
      v.string(),
      v.description('The slug of the environment or branch the commits were promoted from.'),
    ),
    source_type: v.pipe(
      v.picklist(['environment', 'branch']),
      v.description('Whether the source is an environment or a branch.'),
    ),
    to_environment: v.pipe(
      v.string(),
      v.description('The slug of the environment the commits were promoted to.'),
    ),
  }),
  v.description(
    "A summary of a promote. Every commit copied into the destination environment by the same promote shares the group's ID, which you can use to list them with the `promote_group_id` filter on the list commits endpoint.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type PromoteGroup = v.InferOutput<typeof PromoteGroupSchema>

export const PreviewPartialRequestSchema = v.pipe(
  v.object({
    data: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
        ),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              key: v.pipe(
                v.nullable(v.string()),
                v.description('The key of an existing email layout to use.'),
              ),
            }),
          ),
        ),
        v.description(
          'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
        ),
      ),
    ),
    partial: PartialRequestSchema,
  }),
  v.description(
    'A request to preview a partial, without requiring a partial to be persisted within Knock.',
  ),
  v.metadata({
    examples: [
      {
        data: { name: 'Jane' },
        partial: { content: '<p>Hello, {{ name }}!</p>', name: 'My Partial', type: 'html' },
      },
    ],
  }),
)

export type PreviewPartialRequest = v.InferOutput<typeof PreviewPartialRequestSchema>

export const WorkflowRequestSchema = v.pipe(
  v.object({
    categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that the workflow belongs to.',
        ),
      ),
    ),
    conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met for the workflow to be executed. (optional).',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a workflow object. Useful for adding notes about the workflow for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    exit_criteria: v.optional(ExitCriteriaSchema),
    name: v.pipe(
      v.string(),
      v.description('A name for the workflow. Must be at maximum 255 characters in length.'),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_commercial: v.pipe(
              v.boolean(),
              v.description('Whether the workflow is commercial. Defaults to false.'),
              v.metadata({ examples: [false] }),
            ),
            override_preferences: v.pipe(
              v.boolean(),
              v.description(
                'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('A map of workflow settings.'),
      ),
    ),
    steps: v.pipe(
      v.array(WorkflowStepSchema),
      v.description('A list of workflow step objects in the workflow.'),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use tags to organize resources internally within your account. For example, by team or product area.',
        ),
      ),
    ),
    trigger_data_json_schema: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "A JSON schema for the expected structure of the workflow trigger's `data` payload (available in templates as `{{ data.field_name }}`). Used to validate trigger requests. Read more in the [docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        ),
      ),
    ),
    trigger_events: v.optional(
      v.pipe(
        v.array(WorkflowTriggerEventsSchema),
        v.description(
          'Events that automatically trigger this workflow: audience triggers (a user enters an audience) or source event triggers (an event is received from an integration source). All entries must share the same `type`. Omit or pass an empty list for workflows triggered via the API.',
        ),
      ),
    ),
    trigger_frequency: v.optional(
      v.pipe(
        v.picklist(['every_trigger', 'once_per_recipient', 'once_per_recipient_per_tenant']),
        v.description(
          'The frequency at which the workflow should be triggered. One of: `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults to `every_trigger`. Read more in [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).',
        ),
        v.metadata({ examples: ['every_trigger'] }),
      ),
    ),
  }),
  v.description('A workflow request for upserting a workflow.'),
  v.metadata({
    examples: [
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
  }),
)

export type WorkflowRequest = v.InferOutput<typeof WorkflowRequestSchema>

export const WrappedWorkflowRequestRequestSchema = v.pipe(
  v.object({ workflow: WorkflowRequestSchema }),
  v.description('Wraps the WorkflowRequest request under the workflow key.'),
  v.metadata({
    examples: [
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
)

export type WrappedWorkflowRequestRequest = v.InferOutput<
  typeof WrappedWorkflowRequestRequestSchema
>

export const ArchiveReusableRequestResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a reusable request.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveReusableRequestResponse = v.InferOutput<
  typeof ArchiveReusableRequestResponseSchema
>

export const TagRequestSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(
        v.nullable(v.string()),
        v.description('An optional hex color for the tag (e.g. #3B82F6).'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('An optional description of the tag.'),
      ),
    }),
  ),
  v.description(
    'A request to create or update a tag. The tag name is taken from the path. On conflict, omitted description and color fields are set to null.',
  ),
  v.metadata({ examples: [{ color: '#3B82F6', description: 'Billing-related workflows' }] }),
)

export type TagRequest = v.InferOutput<typeof TagRequestSchema>

export const SourceLogActionSchema = v.pipe(
  v.object({
    action_parameters: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The configured mapping parameters used to derive the action payload.'),
      ),
    ),
    action_payload: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The parsed values generated from the mapping parameters for this action.'),
      ),
    ),
    action_result: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The result returned by the action.')),
    ),
    action_status: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The status of the action.')),
    ),
    action_type: v.optional(
      v.pipe(v.string(), v.description('The type of action that was executed.')),
    ),
    id: v.pipe(v.string(), v.description('The action log ID.')),
    inserted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the action log was created.'),
      ),
    ),
  }),
  v.description('An action executed after receiving a source event.'),
  v.metadata({
    examples: [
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
        action_result: { id: 'e8b3383f-78a0-5ddc-9c48-f93d115f06cd' },
        action_status: 'success',
        action_type: 'workflows_trigger',
        id: 'action_log_123',
        inserted_at: '2024-01-15T12:00:01Z',
      },
    ],
  }),
)

export type SourceLogAction = v.InferOutput<typeof SourceLogActionSchema>

export const SourceLogSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.pipe(
        v.array(SourceLogActionSchema),
        v.description(
          'The actions executed after receiving the source event. Only present when `include` contains `actions`.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'The full event data sent from the source. For legacy sources, this is the properties or traits object.',
        ),
      ),
    ),
    event: v.pipe(v.string(), v.description('The decoded source event name.')),
    id: v.pipe(v.string(), v.description('The source log ID.')),
    inserted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the source log was created.'),
      ),
    ),
    preprocess_output: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The output returned by the preprocess script.')),
    ),
    source: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Indicates the origin of the log; if the log is a product of a test event. This is typically null for regular source events received from the data source.',
        ),
      ),
    ),
    verification_status: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The verification status for the received event.'),
      ),
    ),
  }),
  v.description('A log entry for an event received by a source.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceLog = v.InferOutput<typeof SourceLogSchema>

export const WrappedWarehouseSyncResponseSchema = v.pipe(
  v.object({ warehouse_sync: WarehouseSyncSchema }),
  v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
  v.metadata({
    examples: [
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
  }),
)

export type WrappedWarehouseSyncResponse = v.InferOutput<typeof WrappedWarehouseSyncResponseSchema>

export const ArchiveAssetResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving an asset.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveAssetResponse = v.InferOutput<typeof ArchiveAssetResponseSchema>

export const HeadlessAccountClaimRequestSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email of the person who will own the account. Only they can finish the claim.',
      ),
    ),
  }),
  v.description('The person an agent wants to hand a headless account to.'),
  v.metadata({ examples: [{ email: 'founder@example.com' }] }),
)

export type HeadlessAccountClaimRequest = v.InferOutput<typeof HeadlessAccountClaimRequestSchema>

export const AssetCreateRequestSchema = v.pipe(
  v.object({
    filename: v.pipe(v.string(), v.description('The display name for this asset.')),
    key: v.pipe(
      v.string(),
      v.description('The storage key from the upload request. The file must already be uploaded.'),
    ),
  }),
  v.description('Records a library asset for a key returned by an upload request.'),
  v.metadata({
    examples: [
      { filename: 'logo.png', key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png' },
    ],
  }),
)

export type AssetCreateRequest = v.InferOutput<typeof AssetCreateRequestSchema>

export const RequestTemplateQueryParamsArraySchema = v.pipe(
  v.array(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The key of the query param.'),
        v.metadata({ examples: ['key'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the query param.'),
        v.metadata({ examples: ['value'] }),
      ),
    }),
  ),
  v.description(
    'A list of key-value pairs for the request query params. Each object should contain key and value fields with string values.',
  ),
  v.metadata({ examples: [[{ key: 'key', value: 'value' }]] }),
)

export type RequestTemplateQueryParamsArray = v.InferOutput<
  typeof RequestTemplateQueryParamsArraySchema
>

export const SourceStatusResponseSchema = v.pipe(
  v.object({
    events_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of source events received in the last 30 days.'),
    ),
    last_event_received: v.pipe(
      v.nullable(v.string()),
      v.description('The timestamp of the most recently received source event.'),
    ),
    mappings_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of event action mappings for the source environment.'),
    ),
    mappings_requiring_commit: v.pipe(
      v.array(
        v.object({
          action_type: v.pipe(
            v.literal('workflows_trigger'),
            v.description('The action that is performed when this mapping matches a source event.'),
          ),
          active: v.pipe(
            v.boolean(),
            v.description(
              'Whether the mapping is active. Inactive mappings are skipped during execution.',
            ),
          ),
          event_type: v.pipe(
            v.string(),
            v.description('The decoded event type that triggers the action.'),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the mapping is pending deletion.'),
          ),
          resource_key: v.pipe(
            v.string(),
            v.description('The key of the workflow resource referenced by the mapping.'),
          ),
          status: v.pipe(
            v.picklist(['deleted', 'updated']),
            v.description('Whether the mapping is pending deletion or update.'),
          ),
        }),
      ),
      v.description(
        'Workflow trigger event action mappings that need a workflow commit before their changes are applied.',
      ),
    ),
  }),
  v.description('Status information for a source in an environment.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourceStatusResponse = v.InferOutput<typeof SourceStatusResponseSchema>

export const WrappedFeedbackResponseSchema = v.pipe(
  v.object({ feedback: FeedbackSchema }),
  v.description('Wraps the Feedback response under the `feedback` key.'),
  v.metadata({
    examples: [
      {
        feedback: {
          created_at: '2021-01-01T00:00:00Z',
          id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
        },
      },
    ],
  }),
)

export type WrappedFeedbackResponse = v.InferOutput<typeof WrappedFeedbackResponseSchema>

export const PreferenceCategorySchema = v.pipe(
  v.object({
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the preference category was archived.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the preference category was created.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The unique name of the preference category within a project.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the preference category was last updated.'),
    ),
  }),
  v.description("A named preference category in a project's catalog."),
  v.metadata({
    examples: [
      { created_at: '2021-01-01T00:00:00Z', name: 'billing', updated_at: '2021-01-01T00:00:00Z' },
    ],
  }),
)

export type PreferenceCategory = v.InferOutput<typeof PreferenceCategorySchema>

export const CommitAuthorSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('The email address of the commit author.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The name of the commit author.')),
    ),
  }),
  v.description('The author of the commit.'),
  v.metadata({ examples: [{ email: 'john.doe@example.com', name: 'John Doe' }] }),
)

export type CommitAuthor = v.InferOutput<typeof CommitAuthorSchema>

export const WrappedWebhookResponseSchema = v.pipe(
  v.object({ webhook: WebhookSchema }),
  v.description('Wraps the Webhook response under the `webhook` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedWebhookResponse = v.InferOutput<typeof WrappedWebhookResponseSchema>

export const RunWorkflowRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema, v.nullable(v.any())]),
        v.description('The actor to reference in the the workflow run.'),
      ),
    ),
    cancellation_key: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A key to cancel the workflow run.')),
    ),
    data: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        ),
      ),
    ),
    recipients: v.pipe(
      v.array(v.union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema])),
      v.description(
        'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
      ),
    ),
    step_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        ),
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The tenant to associate the workflow run with. Must not contain whitespace.',
        ),
      ),
    ),
  }),
  v.description('A request to run (test) a workflow.'),
  v.metadata({
    examples: [
      {
        data: { park_id: 1 },
        recipients: [{ email: 'jane@example.com', id: 'user_1', name: 'Jane Doe' }],
      },
    ],
  }),
)

export type RunWorkflowRequest = v.InferOutput<typeof RunWorkflowRequestSchema>

export const ListGoalAttachmentsResponseSchema = v.pipe(
  v.object({
    attachments: v.pipe(
      v.array(GoalResourceAttachmentSchema),
      v.description("The goal's attachments in the environment."),
    ),
  }),
  v.description("The goal's attachments in the environment."),
  v.metadata({
    examples: [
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
)

export type ListGoalAttachmentsResponse = v.InferOutput<typeof ListGoalAttachmentsResponseSchema>

export const ReusableRequestRequestSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.nullable(v.union([ConditionGroupSchema, v.nullable(v.any())])),
        v.description('Conditions that must be met before the request runs.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An internal note about the reusable request.')),
    ),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A name for the reusable request.')),
    ),
    settings: ReusableRequestSettingsSchema,
    type: v.pipe(
      v.literal('http_fetch'),
      v.description('The reusable request type. Only http_fetch is supported.'),
      v.metadata({ examples: ['http_fetch'] }),
    ),
  }),
  v.description(
    'A reusable request object with attributes to update or create a reusable request.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ReusableRequestRequest = v.InferOutput<typeof ReusableRequestRequestSchema>

export const MessageTypeSchema = v.pipe(
  v.object({
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the message type was deleted.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the message type was created.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the message type was deleted.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a message type object. Useful for adding notes about the message type for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.pipe(v.string(), v.description('The environment of the message type.')),
    icon_name: v.optional(v.pipe(v.string(), v.description('The icon name of the message type.'))),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the message type object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the message type. Must be at maximum 255 characters in length.'),
    ),
    owner: v.pipe(v.picklist(['system', 'user']), v.description('The owner of the message type.')),
    preview: v.pipe(
      v.string(),
      v.description('An HTML/liquid template for the message type preview.'),
    ),
    semver: v.pipe(
      v.string(),
      v.description('The semantic version of the message type.'),
      v.metadata({ examples: ['1.0.0'] }),
    ),
    sha: v.pipe(v.string(), v.description('The SHA hash of the message type.')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the message type was last updated.'),
    ),
    valid: v.pipe(v.boolean(), v.description('Whether the message type is valid.')),
    variants: v.pipe(
      v.array(MessageTypeVariantSchema),
      v.description('The variants of the message type.'),
    ),
  }),
  v.description(
    'A message type is a schema for a message that maps to a UI component or element within your application.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const FeedbackRequestSchema = v.pipe(
  v.object({
    context: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.looseObject({
              actual: v.pipe(
                v.nullable(v.string()),
                v.description('What happened, including any error text.'),
              ),
              expected: v.pipe(
                v.nullable(v.string()),
                v.description('What you expected to happen.'),
              ),
              impact: v.pipe(
                v.nullable(v.string()),
                v.description('The time spent, retries, or workarounds used.'),
              ),
              model: v.pipe(
                v.nullable(v.string()),
                v.description('The name of the model used for the task.'),
              ),
              product: v.pipe(
                v.nullable(v.string()),
                v.description('The Knock product involved, such as workflows or guides.'),
              ),
              task: v.pipe(v.nullable(v.string()), v.description('What you were trying to do.')),
              tool: v.pipe(
                v.nullable(v.string()),
                v.description('The tool, command, or endpoint affected.'),
              ),
              type: v.pipe(
                v.nullable(v.string()),
                v.description('A category such as bug, friction, or feature.'),
              ),
            }),
          ),
        ),
        v.description(
          'Relevant details about the feedback, up to 64 KiB when JSON encoded. The listed keys are recommended and any other keys are accepted.',
        ),
      ),
    ),
    message: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description('Your feedback. Must contain non-whitespace text.'),
    ),
  }),
  v.description(
    'Feedback about Knock. Do not include credentials, secrets, personally identifiable information, or full conversations.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type FeedbackRequest = v.InferOutput<typeof FeedbackRequestSchema>

export const BillingCreditBlockSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('The Orb custom pricing-unit identifier, such as mnr_credits or ai_credits.'),
    ),
    effective_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the block becomes effective.'),
    ),
    expires_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the block expires.'),
    ),
    id: v.pipe(v.string(), v.description('The Orb credit block id.')),
    name: v.pipe(v.string(), v.description('The display name for the credit currency.')),
    quantity: v.pipe(v.number(), v.description("The block's original allocation.")),
    remaining: v.pipe(v.number(), v.description("The block's remaining balance.")),
    status: v.pipe(
      v.picklist(['active', 'depleted', 'scheduled']),
      v.description(
        'Derived block status: scheduled when not yet effective, depleted when remaining is zero or less, otherwise active.',
      ),
    ),
  }),
  v.description('An unexpired Orb credit block, including scheduled and depleted allotments.'),
  v.metadata({
    examples: [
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
  }),
)

export type BillingCreditBlock = v.InferOutput<typeof BillingCreditBlockSchema>

export const BillingUsageRecordSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('The billed dollar amount for this metric after credits and adjustments.'),
    ),
    credits_applied: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Prepaid credits applied to this metric during the current service period.'),
    ),
    metric_id: v.pipe(v.string(), v.description('The Orb billable metric id.')),
    name: v.pipe(v.string(), v.description('The Orb billable metric name.')),
    pricing_currency: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The Orb price currency for this line item, used to correlate usage with credit blocks.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Orb line-item usage quantity for this period. This is not replaced by credits_applied.',
      ),
    ),
    quantity_type: v.pipe(
      v.picklist(['usage', 'credits']),
      v.description(
        'Whether the GraphQL usage quantity is raw usage or credits applied. Prefer quantity and credits_applied for new clients.',
      ),
    ),
  }),
  v.description('Usage for a single Orb billable metric on the current draft invoice.'),
  v.metadata({
    examples: [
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
  }),
)

export type BillingUsageRecord = v.InferOutput<typeof BillingUsageRecordSchema>

export const BillingSummarySchema = v.pipe(
  v.object({
    amount_due: v.pipe(
      v.string(),
      v.description('The amount due on the draft invoice, as a decimal string.'),
    ),
    credits: v.pipe(
      v.array(BillingCreditBlockSchema),
      v.description(
        'Unexpired Orb credit blocks for custom pricing units on the draft invoice, including scheduled and depleted allotments.',
      ),
    ),
    currency: v.pipe(
      v.nullable(v.string()),
      v.description('The invoice currency code, such as USD.'),
    ),
    invoice_id: v.pipe(
      v.nullable(v.string()),
      v.description('The Orb draft invoice id, if present.'),
    ),
    period_end: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The end of the current usage period, hoisted from the first usage line item.'),
    ),
    period_start: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The start of the current usage period, hoisted from the first usage line item.',
      ),
    ),
    plan: v.pipe(
      v.object({
        display_name: v.pipe(v.string(), v.description('The human-readable plan name.')),
        id: v.pipe(v.string(), v.description('The unique identifier of the plan.')),
        type: v.pipe(
          v.picklist(['free', 'starter', 'growth', 'enterprise']),
          v.description('The plan type.'),
        ),
      }),
      v.description('The Knock plan currently assigned to the account.'),
    ),
    target_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the draft invoice is scheduled to be issued.'),
    ),
    usage: v.pipe(
      v.array(BillingUsageRecordSchema),
      v.description('Per-metric usage line items from the draft invoice.'),
    ),
  }),
  v.description(
    'A snapshot of the current draft Orb invoice for the account, including plan, per-metric usage, and remaining credit blocks.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type BillingSummary = v.InferOutput<typeof BillingSummarySchema>

export const PreviewTemplateResponseSchema = v.pipe(
  v.object({
    content_type: v.pipe(
      v.picklist(['email', 'in_app_feed', 'push', 'chat', 'sms']),
      v.description('The content type of the preview.'),
    ),
    errors: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.object({
                field: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The template field that caused the error, if available.'),
                  ),
                ),
                line: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('The line number where the error occurred, if available.'),
                  ),
                ),
                message: v.pipe(
                  v.string(),
                  v.description('A human-readable description of the error.'),
                ),
              }),
              v.description('A rendering error with optional location information.'),
              v.metadata({
                examples: [
                  {
                    field: 'html_content',
                    line: 1,
                    message: 'Reason: expected end of string, line: 1',
                  },
                ],
              }),
            ),
          ),
        ),
        v.description(
          'A list of errors encountered during rendering. Present when result is "error".',
        ),
      ),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('The result of the preview.')),
    template: v.optional(
      v.pipe(
        v.union([
          EmailTemplateSchema,
          InAppFeedTemplateSchema,
          PushTemplateSchema,
          ChatTemplateSchema,
          SmsTemplateSchema,
        ]),
        v.description('The rendered template, ready to be previewed.'),
      ),
    ),
  }),
  v.description('A response to a template preview request.'),
  v.metadata({
    examples: [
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
  }),
)

export type PreviewTemplateResponse = v.InferOutput<typeof PreviewTemplateResponseSchema>

export const SourceLogsResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(SourceLogSchema),
      v.description('The source logs for the requested source and environment.'),
    ),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of source logs. Include `actions` in the `include` query parameter to return action details for each log.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type SourceLogsResponse = v.InferOutput<typeof SourceLogsResponseSchema>

export const SourceRehearseResponseSchema = v.pipe(
  v.object({
    action_logs_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of action logs produced by the rehearsal.'),
    ),
    errors: v.optional(
      v.pipe(
        v.nullable(v.array(v.object({ field: v.string(), message: v.string() }))),
        v.description('Errors returned while rehearsing the source event.'),
      ),
    ),
    failed_action_logs_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of failed action logs produced by the rehearsal.'),
    ),
    log_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the source event log created by the rehearsal.'),
    ),
    status: v.pipe(
      v.picklist(['ok', 'error']),
      v.description('Whether the rehearsal completed without action errors.'),
    ),
    successful_action_logs_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of successful action logs produced by the rehearsal.'),
    ),
  }),
  v.description('The result of a simulated source event rehearsal.'),
  v.metadata({
    examples: [
      {
        action_logs_count: 1,
        errors: null,
        failed_action_logs_count: 0,
        log_id: 'log_123',
        status: 'ok',
        successful_action_logs_count: 1,
      },
    ],
  }),
)

export type SourceRehearseResponse = v.InferOutput<typeof SourceRehearseResponseSchema>

export const GuideBooleanActivationParamsSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.boolean(),
      v.description('Whether to activate or deactivate the guide.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('A request to activate or deactivate a guide.'),
  v.metadata({ examples: [{ status: true }] }),
)

export type GuideBooleanActivationParams = v.InferOutput<typeof GuideBooleanActivationParamsSchema>

export const ChannelGroupSchema = v.pipe(
  v.object({
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the channel group was archived (soft deleted).'),
      ),
    ),
    channel_rules: v.pipe(
      v.array(ChannelGroupRuleSchema),
      v.description('Rules for determining which channels should be used.'),
    ),
    channel_type: v.pipe(
      v.picklist(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http']),
      v.description('The type of channels contained in this group.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the channel group was created.'),
    ),
    key: v.pipe(
      v.string(),
      v.description('Unique identifier for the channel group within a project.'),
    ),
    name: v.pipe(v.string(), v.description('The human-readable name of the channel group.')),
    operator: v.pipe(
      v.picklist(['any', 'all']),
      v.description(
        "How many matching rules send. `any` sends through the first matching rule's channel only. `all` sends through every matching rule's channel.",
      ),
    ),
    source: v.pipe(
      v.picklist(['system', 'user']),
      v.description('Whether this channel group was created by the system or a user.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the channel group was last updated.'),
    ),
    visible_in: v.optional(
      v.pipe(
        v.array(v.picklist(['workflow', 'broadcast'])),
        v.description(
          'The resources where this channel group is visible as a step destination (e.g. workflow, broadcast).',
        ),
      ),
    ),
  }),
  v.description('A group of channels with rules for when they are applicable.'),
  v.metadata({
    examples: [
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
  }),
)

export type ChannelGroup = v.InferOutput<typeof ChannelGroupSchema>

export const WrappedChannelGroupResponseSchema = v.pipe(
  v.object({ channel_group: ChannelGroupSchema }),
  v.description('Wraps the ChannelGroup response under the `channel_group` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedChannelGroupResponse = v.InferOutput<typeof WrappedChannelGroupResponseSchema>

export const PaginatedWarehouseSyncResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(WarehouseSyncSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of WarehouseSync. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedWarehouseSyncResponse = v.InferOutput<
  typeof PaginatedWarehouseSyncResponseSchema
>

export const WrappedGoalResourceAttachmentResponseSchema = v.pipe(
  v.object({ attachment: GoalResourceAttachmentSchema }),
  v.description('Wraps the GoalResourceAttachment response under the `attachment` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedGoalResourceAttachmentResponse = v.InferOutput<
  typeof WrappedGoalResourceAttachmentResponseSchema
>

export const WrappedEmailLayoutResponseSchema = v.pipe(
  v.object({ email_layout: EmailLayoutSchema }),
  v.description('Wraps the EmailLayout response under the `email_layout` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedEmailLayoutResponse = v.InferOutput<typeof WrappedEmailLayoutResponseSchema>

export const UpdateEnvironmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      hide_pii_data: v.pipe(
        v.boolean(),
        v.description(
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        ),
      ),
      label_color: v.pipe(
        v.string(),
        v.description('A 3- or 6-digit hex color code for the environment label in the dashboard.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
        ),
      ),
    }),
  ),
  v.description(
    'A request to update an environment. Omitted fields are left unchanged, and at least one field is required.',
  ),
  v.metadata({ examples: [{ hide_pii_data: true, label_color: '#6678D6', name: 'QA' }] }),
)

export type UpdateEnvironmentRequest = v.InferOutput<typeof UpdateEnvironmentRequestSchema>

export const SourceEventSchema = v.pipe(
  v.object({
    event: v.pipe(v.string(), v.description('The decoded event name.')),
    last_received_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The timestamp of when this event was last received.'),
    ),
  }),
  v.description('A known unique event received by a source.'),
  v.metadata({ examples: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] }),
)

export type SourceEvent = v.InferOutput<typeof SourceEventSchema>

export const SourceEventsResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(SourceEventSchema),
      v.description('The known unique events for the requested source and environment.'),
    ),
  }),
  v.description('A list of known unique source events.'),
  v.metadata({
    examples: [{ entries: [{ event: 'user.created', last_received_at: '2024-01-15T12:00:00Z' }] }],
  }),
)

export type SourceEventsResponse = v.InferOutput<typeof SourceEventsResponseSchema>

export const WrappedPartialRequestRequestSchema = v.pipe(
  v.object({ partial: PartialRequestSchema }),
  v.description('Wraps the PartialRequest request under the partial key.'),
  v.metadata({
    examples: [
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
)

export type WrappedPartialRequestRequest = v.InferOutput<typeof WrappedPartialRequestRequestSchema>

export const WrappedGoalResponseSchema = v.pipe(
  v.object({ goal: GoalSchema }),
  v.description('Wraps the Goal response under the `goal` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedGoalResponse = v.InferOutput<typeof WrappedGoalResponseSchema>

export const HeadlessAccountSchema = v.pipe(
  v.object({
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the account and its token are deleted unless a person claims the account first.',
      ),
    ),
    status: v.pipe(
      v.literal('provisioning'),
      v.description('The account is still being set up. Poll the status endpoint.'),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'A service token for the Management API. It is only returned once and keeps working after a person claims the account.',
      ),
    ),
  }),
  v.description(
    'A headless account an agent created, with the service token the agent uses to work in it.',
  ),
  v.metadata({
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'provisioning',
        token: 'knock_st_1234567890',
      },
    ],
  }),
)

export type HeadlessAccount = v.InferOutput<typeof HeadlessAccountSchema>

export const ArchiveWorkflowResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
    workflow: WorkflowSchema,
  }),
  v.description('The response from archiving a workflow.'),
  v.metadata({
    examples: [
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
  }),
)

export type ArchiveWorkflowResponse = v.InferOutput<typeof ArchiveWorkflowResponseSchema>

export const ObjectRecipientReferenceSchema = v.pipe(
  v.object({
    collection: v.pipe(v.string(), v.description('The collection of the object.')),
    id: v.pipe(v.string(), v.description('The ID of the object.')),
  }),
  v.description('An object reference.'),
  v.metadata({ examples: [{ collection: 'projects', id: 'project_1' }] }),
)

export type ObjectRecipientReference = v.InferOutput<typeof ObjectRecipientReferenceSchema>

export const EnvironmentDefaultsSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The timestamp of when the defaults were first set. Null when no defaults have been set.',
      ),
    ),
    preference_set: EnvironmentDefaultsPreferenceSetSchema,
    updated_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The timestamp of when the defaults were last updated. Null when no defaults have been set.',
      ),
    ),
  }),
  v.description('The default settings for an environment.'),
  v.metadata({
    examples: [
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
  }),
)

export type EnvironmentDefaults = v.InferOutput<typeof EnvironmentDefaultsSchema>

export const PreviewTemplateRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, v.nullable(v.any())]),
        v.description('The actor to reference in the preview.'),
      ),
    ),
    channel_type: v.pipe(
      v.picklist(['email', 'sms', 'push', 'chat', 'in_app_feed']),
      v.description('The channel type of the template to preview.'),
    ),
    data: v.optional(
      v.pipe(v.any(), v.description('The data to pass to the template for rendering.')),
    ),
    layout: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              html_content: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
                ),
              ),
              key: v.pipe(
                v.nullable(v.string()),
                v.description('The key of an existing email layout to use.'),
              ),
              text_content: v.pipe(
                v.nullable(v.string()),
                v.description('Inline text content for the layout.'),
              ),
            }),
          ),
        ),
        v.description(
          'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
        ),
      ),
    ),
    recipient: RecipientReferenceSchema,
    template: v.pipe(
      v.union([
        EmailTemplateSchema,
        SmsTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        InAppFeedTemplateSchema,
      ]),
      v.description('The template content to preview. Structure depends on channel_type.'),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tenant to associate with the preview. Must not contain whitespace.'),
      ),
    ),
    workflow: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            categories: v.optional(
              v.pipe(v.nullable(v.array(v.string())), v.description('Workflow categories.')),
            ),
            commercial: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('Whether the workflow is marked as commercial messaging.'),
              ),
            ),
            key: v.pipe(v.string(), v.description('The workflow key.')),
            override_preferences: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
        ),
      ),
    ),
  }),
  v.description(
    'A request to preview a template, without requiring a template to be persisted within Knock.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type PreviewTemplateRequest = v.InferOutput<typeof PreviewTemplateRequestSchema>

export const UserRecipientReferenceSchema = v.pipe(
  v.string(),
  v.description('A user ID.'),
  v.metadata({ examples: ['user_1'] }),
)

export type UserRecipientReference = v.InferOutput<typeof UserRecipientReferenceSchema>

export const ArchiveGuideResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a guide.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveGuideResponse = v.InferOutput<typeof ArchiveGuideResponseSchema>

export const BroadcastRunRequestSchema = v.pipe(
  v.strictObject({
    recipient: v.pipe(
      v.strictObject({ id: v.pipe(v.string(), v.description('The ID of the user.')) }),
      v.description('The user to run the broadcast for.'),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            sandbox_mode: v.pipe(
              v.boolean(),
              v.description(
                "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
              ),
            ),
            skip_delay: v.pipe(
              v.boolean(),
              v.description('Whether to skip delay steps during the run.'),
            ),
          }),
        ),
        v.description('Settings that control how the broadcast run executes.'),
      ),
    ),
    step_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        ),
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The tenant to associate the broadcast run with. Must not contain whitespace.',
        ),
      ),
    ),
  }),
  v.description('A request to run a broadcast for a recipient.'),
  v.metadata({
    examples: [
      {
        recipient: { id: 'user_1' },
        settings: { sandbox_mode: true, skip_delay: true },
        tenant: 'tenant_1',
      },
    ],
  }),
)

export type BroadcastRunRequest = v.InferOutput<typeof BroadcastRunRequestSchema>

export const GoalRequestSchema = v.pipe(
  v.object({
    condition: GoalConditionSchema,
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional description for the goal. Maximum of 280 characters allowed.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'A name for the goal. Must be at minimum 1 character and at maximum 255 characters in length.',
      ),
    ),
  }),
  v.description('A goal payload for upsert or validate.'),
  v.metadata({
    examples: [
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
  }),
)

export type GoalRequest = v.InferOutput<typeof GoalRequestSchema>

export const WrappedGoalRequestRequestSchema = v.pipe(
  v.object({ goal: GoalRequestSchema }),
  v.description('Wraps the GoalRequest request under the goal key.'),
  v.metadata({
    examples: [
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
)

export type WrappedGoalRequestRequest = v.InferOutput<typeof WrappedGoalRequestRequestSchema>

export const ArchiveGoalResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a goal.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveGoalResponse = v.InferOutput<typeof ArchiveGoalResponseSchema>

export const PartialSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.description('The partial content.')),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string attached to a partial object. Useful for adding notes about the partial for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.optional(
      v.pipe(v.string(), v.description('The slug of the environment in which the partial exists.')),
    ),
    icon_name: v.optional(
      v.pipe(v.string(), v.description('The name of the icon to be used in the visual editor.')),
    ),
    input_schema: v.optional(
      v.pipe(
        v.array(
          v.union([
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
        ),
        v.description('The field types available for the partial.'),
      ),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the partial was created.'),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the partial object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the partial. Must be at maximum 255 characters in length.'),
    ),
    type: v.pipe(
      v.picklist(['html', 'text', 'json', 'markdown']),
      v.description("The partial type. One of 'html', 'json', 'markdown', 'text'."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the partial was last updated.'),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('Whether the partial and its content are in a valid state.'),
    ),
    visual_block_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the partial can be used in the visual editor. Only applies to HTML partials.',
        ),
      ),
    ),
  }),
  v.description('A partial is a reusable piece of content that can be used in a template.'),
  v.metadata({
    examples: [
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
  }),
)

export type Partial = v.InferOutput<typeof PartialSchema>

export const WrappedPartialResponseSchema = v.pipe(
  v.object({ partial: PartialSchema }),
  v.description('Wraps the Partial response under the `partial` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedPartialResponse = v.InferOutput<typeof WrappedPartialResponseSchema>

export const WrappedTagRequestRequestSchema = v.pipe(
  v.object({ tag: TagRequestSchema }),
  v.description('Wraps the TagRequest request under the tag key.'),
  v.metadata({
    examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
  }),
)

export type WrappedTagRequestRequest = v.InferOutput<typeof WrappedTagRequestRequestSchema>

export const PreviewEmailLayoutResponseSchema = v.pipe(
  v.object({
    errors: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.object({
                field: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The layout field that caused the error, if available.'),
                  ),
                ),
                line: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('The line number where the error occurred, if available.'),
                  ),
                ),
                message: v.pipe(
                  v.string(),
                  v.description('A human-readable description of the error.'),
                ),
              }),
              v.description('A rendering error with optional location information.'),
            ),
          ),
        ),
        v.description(
          'A list of errors encountered during rendering. Present when result is "error".',
        ),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              html_body: v.pipe(
                v.nullable(v.string()),
                v.description('The fully rendered HTML body of the email layout.'),
              ),
              text_body: v.pipe(
                v.nullable(v.string()),
                v.description('The fully rendered plain text body of the email layout.'),
              ),
            }),
          ),
        ),
        v.description('The rendered email layout, ready to be previewed.'),
      ),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('The result of the preview.')),
  }),
  v.description('A response to an email layout preview request.'),
  v.metadata({
    examples: [
      {
        layout: {
          html_body: '<html><body>Hello John! Welcome to Acme!</body></html>',
          text_body: 'Hello John! Welcome to Acme!',
        },
        result: 'success',
      },
    ],
  }),
)

export type PreviewEmailLayoutResponse = v.InferOutput<typeof PreviewEmailLayoutResponseSchema>

export const ArchivePartialResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a partial.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchivePartialResponse = v.InferOutput<typeof ArchivePartialResponseSchema>

export const AssetUploadSchema = v.pipe(
  v.object({
    content_length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The byte length the PUT must send as Content-Length.'),
    ),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Seconds until the upload URL expires.'),
    ),
    filename: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The filename from the request, when one was sent.'),
      ),
    ),
    key: v.pipe(v.string(), v.description('The storage key to send when creating the asset.')),
    mime_type: v.pipe(
      v.string(),
      v.description('The MIME type the PUT must send as Content-Type.'),
    ),
    upload_url: v.pipe(
      v.string(),
      v.description(
        'The URL to PUT the file bytes to. The signature covers Content-Type and Content-Length, and the PUT must send both.',
      ),
    ),
  }),
  v.description('A time-limited permission to upload an asset file directly to storage.'),
  v.metadata({
    examples: [
      {
        content_length: 20480,
        expires_in: 300,
        filename: 'logo.png',
        key: 'acc_123/proj_123/018f02cd-9230-71d2-8f70-b40e5e2a4f6d.png',
        mime_type: 'image/png',
        upload_url: 'https://account-assets.example/acc_123/proj_123/file.png?X-Amz-Signature=sig',
      },
    ],
  }),
)

export type AssetUpload = v.InferOutput<typeof AssetUploadSchema>

export const UpsertEnvironmentDefaultsRequestSchema = v.pipe(
  v.object({ preference_set: EnvironmentDefaultsPreferenceSetSchema }),
  v.description(
    'A request to replace the default settings for an environment. Send `preference_set` as `null` to clear the defaults.',
  ),
  v.metadata({
    examples: [
      {
        preference_set: {
          categories: { marketing: false },
          channel_types: { email: true, sms: false },
          workflows: { 'new-comment': { channel_types: { push: false } } },
        },
      },
    ],
  }),
)

export type UpsertEnvironmentDefaultsRequest = v.InferOutput<
  typeof UpsertEnvironmentDefaultsRequestSchema
>

export const AuditLogLocationSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        city: v.pipe(v.nullable(v.string()), v.description('The city.')),
        country_code: v.pipe(v.nullable(v.string()), v.description('The country code.')),
        region_code: v.pipe(v.nullable(v.string()), v.description('The region code.')),
      }),
    ),
  ),
  v.description('The location derived from the request IP address.'),
  v.metadata({ examples: [{ city: 'New York', country_code: 'US', region_code: 'NY' }] }),
)

export type AuditLogLocation = v.InferOutput<typeof AuditLogLocationSchema>

export const WrappedWorkflowResponseSchema = v.pipe(
  v.object({ workflow: WorkflowSchema }),
  v.description('Wraps the Workflow response under the `workflow` key.'),
  v.metadata({
    examples: [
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
  }),
)

export type WrappedWorkflowResponse = v.InferOutput<typeof WrappedWorkflowResponseSchema>

export const PaginatedMessageTypeResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(MessageTypeSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of MessageType. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedMessageTypeResponse = v.InferOutput<typeof PaginatedMessageTypeResponseSchema>

export const HeadlessAccountChallengeSchema = v.pipe(
  v.object({
    algorithm: v.pipe(v.literal('sha256'), v.description('The hash function to use.')),
    challenge: v.pipe(
      v.string(),
      v.description('The challenge to hash. It can be used for one account.'),
    ),
    difficulty: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('How many leading zero bits the hash must have.'),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the challenge stops being accepted.'),
    ),
  }),
  v.description(
    'A proof-of-work challenge. Find a nonce for which the SHA-256 hash of `<challenge>:<nonce>` starts with `difficulty` zero bits, then send both when creating the account. A difficulty of 0 means no proof of work is needed right now.',
  ),
  v.metadata({
    examples: [
      {
        algorithm: 'sha256',
        challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
        difficulty: 20,
        expires_at: '2026-10-29T12:05:00.000Z',
      },
    ],
  }),
)

export type HeadlessAccountChallenge = v.InferOutput<typeof HeadlessAccountChallengeSchema>

export const ExchangeForApiKeyResponseSchema = v.pipe(
  v.object({
    api_key: v.pipe(
      v.string(),
      v.description('The API key exchanged from the service token, of the requested `type`.'),
    ),
  }),
  v.description('Returns an API key that can be used to make requests to the public API.'),
  v.metadata({ examples: [{ api_key: 'sk_1234567890' }] }),
)

export type ExchangeForApiKeyResponse = v.InferOutput<typeof ExchangeForApiKeyResponseSchema>

export const GuideScheduledActivationParamsSchema = v.pipe(
  v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When to activate the guide. If provided, the guide will be scheduled to activate at this time. Must be in ISO 8601 UTC format.',
        ),
        v.metadata({ examples: ['2024-03-20T10:00:00Z'] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When to deactivate the guide. If provided, the guide will be scheduled to deactivate at this time. Must be in ISO 8601 UTC format.',
        ),
        v.metadata({ examples: ['2024-03-21T10:00:00Z'] }),
      ),
    }),
  ),
  v.description(
    'A request to schedule the activation of a guide. At least one of from or until must be provided.',
  ),
  v.metadata({ examples: [{ from: '2024-03-20T10:00:00Z', until: '2024-03-21T10:00:00Z' }] }),
)

export type GuideScheduledActivationParams = v.InferOutput<
  typeof GuideScheduledActivationParamsSchema
>

export const PreviewWorkflowTemplateRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, v.nullable(v.any())]),
        v.description('The actor to reference in the the workflow run.'),
      ),
    ),
    data: v.optional(
      v.pipe(v.any(), v.description('The data to pass to the workflow template for rendering.')),
    ),
    recipient: RecipientReferenceSchema,
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tenant to associate the workflow with. Must not contain whitespace.'),
      ),
    ),
  }),
  v.description('A request to preview a workflow template.'),
  v.metadata({
    examples: [{ actor: 'dnedry', data: { park_id: 1 }, recipient: 'dnedry', tenant: 'acme-corp' }],
  }),
)

export type PreviewWorkflowTemplateRequest = v.InferOutput<
  typeof PreviewWorkflowTemplateRequestSchema
>

export const TagsResponseSchema = v.pipe(
  v.object({ entries: v.pipe(v.array(TagSchema), v.description('Tags, ordered by name.')) }),
  v.description("A list of tags in the project's catalog."),
  v.metadata({
    examples: [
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
  }),
)

export type TagsResponse = v.InferOutput<typeof TagsResponseSchema>

export const TranslationRequestSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'A JSON encoded string containing the key-value pairs of translation references and translation strings.',
      ),
    ),
    format: v.pipe(
      v.picklist(['json', 'po']),
      v.description(
        'Indicates whether content is a JSON encoded object string or a string in the PO format.',
      ),
      v.metadata({ examples: ['json'] }),
    ),
  }),
  v.description(
    'A translation object with a content attribute used to update or create a translation.',
  ),
  v.metadata({ examples: [{ content: '{"hello":"Hello, world!"}', format: 'json' }] }),
)

export type TranslationRequest = v.InferOutput<typeof TranslationRequestSchema>

export const WrappedTranslationRequestRequestSchema = v.pipe(
  v.object({ translation: TranslationRequestSchema }),
  v.description('Wraps the TranslationRequest request under the translation key.'),
  v.metadata({
    examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
  }),
)

export type WrappedTranslationRequestRequest = v.InferOutput<
  typeof WrappedTranslationRequestRequestSchema
>

export const PaginatedWorkflowResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(WorkflowSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Workflow. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
  }),
)

export type PaginatedWorkflowResponse = v.InferOutput<typeof PaginatedWorkflowResponseSchema>

export const MemberSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the member joined the account.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the member.'),
    ),
    role: v.pipe(
      v.picklist(['owner', 'admin', 'member', 'production_only_member', 'billing', 'support']),
      v.description("The member's role in the account."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the member was last updated.'),
    ),
    user: MemberUserSchema,
  }),
  v.description('A member of the account.'),
  v.metadata({
    examples: [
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
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const PaginatedMemberResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(MemberSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Member. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedMemberResponse = v.InferOutput<typeof PaginatedMemberResponseSchema>

export const PaginatedAuditLogResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(AuditLogSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of AuditLog. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedAuditLogResponse = v.InferOutput<typeof PaginatedAuditLogResponseSchema>

export const SourcesResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(
        v.pipe(
          v.object({
            custom_image_url: v.optional(
              v.pipe(v.nullable(v.string()), v.description('Custom image URL for the source.')),
            ),
            description: v.optional(
              v.pipe(v.nullable(v.string()), v.description('Source description.')),
            ),
            environment_settings: v.optional(
              v.pipe(
                v.nullable(v.record(v.string(), SourceEnvironmentSettingsSchema)),
                v.description(
                  'Per-environment settings keyed by environment slug. Present only when requested via `include`.',
                ),
              ),
            ),
            key: v.pipe(v.string(), v.description('Source key.')),
            name: v.pipe(v.string(), v.description('Source display name.')),
          }),
          v.description('A source summary.'),
        ),
      ),
      v.description('Sources.'),
    ),
  }),
  v.description('Sources connected to the project.'),
  v.metadata({
    examples: [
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
  }),
)

export type SourcesResponse = v.InferOutput<typeof SourcesResponseSchema>

export const AuditLogResourceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The stored id of the resource. External user and object ids are not UUIDs.'),
    ),
    identifier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The public handle for the resource, such as a key, slug, email, or `locale/namespace` for a translation.',
        ),
        v.metadata({ examples: ['welcome'] }),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of the resource.'),
      v.metadata({ examples: ['workflow'] }),
    ),
  }),
  v.description(
    'The resource the action changed. `type` and `identifier` follow the commit resource for promotable resources, including `reusable_request`. `identifier` is null when the resource has no public handle or the row no longer exists.',
  ),
  v.metadata({
    examples: [
      { id: '99999999-aaaa-bbbb-cccc-dddddddddddd', identifier: 'welcome', type: 'workflow' },
    ],
  }),
)

export type AuditLogResource = v.InferOutput<typeof AuditLogResourceSchema>

export const PaginatedWarehouseResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(WarehouseSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Warehouse. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedWarehouseResponse = v.InferOutput<typeof PaginatedWarehouseResponseSchema>

export const HeadlessAccountStatusSchema = v.pipe(
  v.object({
    expires_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When an unclaimed account is deleted, or null once it has been claimed.'),
    ),
    status: v.pipe(
      v.picklist(['provisioning', 'unclaimed', 'claimed', 'expired']),
      v.description(
        'Whether the account is still being set up, waiting to be claimed, claimed by a person, or expired because its claim window closed or its setup never finished.',
      ),
    ),
    usage_limits: v.pipe(
      v.object({
        message_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('How many messages the account can send.'),
        ),
        workflow_run_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('How many workflow runs, one per recipient, the account can trigger.'),
        ),
      }),
      v.description(
        'How much the account can use per UTC calendar month until a person claims it. Each limit is null when there is none, which is always the case once the account is claimed.',
      ),
    ),
  }),
  v.description('Where a headless account stands, from the point of view of the agent.'),
  v.metadata({
    examples: [
      {
        expires_at: '2026-10-29T12:00:00.000Z',
        status: 'unclaimed',
        usage_limits: { message_limit: 100, workflow_run_limit: 100 },
      },
    ],
  }),
)

export type HeadlessAccountStatus = v.InferOutput<typeof HeadlessAccountStatusSchema>

export const WrappedReusableRequestRequestRequestSchema = v.pipe(
  v.object({ reusable_request: ReusableRequestRequestSchema }),
  v.description('Wraps the ReusableRequestRequest request under the reusable_request key.'),
  v.metadata({
    examples: [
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
)

export type WrappedReusableRequestRequestRequest = v.InferOutput<
  typeof WrappedReusableRequestRequestRequestSchema
>

export const RequestTemplateHeadersStringSchema = v.pipe(
  v.string(),
  v.description('A template string that should resolve to a JSON object representing the headers.'),
  v.metadata({ examples: ['{{ data.request_headers }}'] }),
)

export type RequestTemplateHeadersString = v.InferOutput<typeof RequestTemplateHeadersStringSchema>

export const PreviewWorkflowTemplateResponseSchema = v.pipe(
  v.object({
    content_type: v.pipe(
      v.picklist(['email', 'in_app_feed', 'push', 'chat', 'sms', 'http']),
      v.description('The content type of the preview.'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('The result of the preview.')),
    template: v.pipe(
      v.union([
        EmailTemplateSchema,
        InAppFeedTemplateSchema,
        PushTemplateSchema,
        ChatTemplateSchema,
        SmsTemplateSchema,
        RequestTemplateSchema,
      ]),
      v.description('The rendered template, ready to be previewed.'),
    ),
  }),
  v.description('A response to a preview workflow template request.'),
  v.metadata({
    examples: [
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
  }),
)

export type PreviewWorkflowTemplateResponse = v.InferOutput<
  typeof PreviewWorkflowTemplateResponseSchema
>

export const WrappedPreferenceCategoryResponseSchema = v.pipe(
  v.object({ preference_category: PreferenceCategorySchema }),
  v.description('Wraps the PreferenceCategory response under the `preference_category` key.'),
  v.metadata({
    examples: [
      {
        preference_category: {
          created_at: '2021-01-01T00:00:00Z',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
    ],
  }),
)

export type WrappedPreferenceCategoryResponse = v.InferOutput<
  typeof WrappedPreferenceCategoryResponseSchema
>

export const WrappedWarehouseSyncRequestRequestSchema = v.pipe(
  v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
  v.description('Wraps the WarehouseSyncRequest request under the warehouse_sync key.'),
  v.metadata({
    examples: [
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
  }),
)

export type WrappedWarehouseSyncRequestRequest = v.InferOutput<
  typeof WrappedWarehouseSyncRequestRequestSchema
>

export const PaginatedChannelGroupResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ChannelGroupSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of ChannelGroup. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedChannelGroupResponse = v.InferOutput<
  typeof PaginatedChannelGroupResponseSchema
>

export const WhoamiResponseSchema = v.pipe(
  v.object({
    account_features: v.pipe(
      v.partial(
        v.object({
          batch_items_render_limit_allowed: v.pipe(
            v.boolean(),
            v.description('Whether batch rendering limits can be configured.'),
          ),
          custom_branding_allowed: v.pipe(
            v.boolean(),
            v.description('Whether custom branding can be applied to notifications.'),
          ),
          data_retention_days: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of days data is retained, null for unlimited retention.'),
          ),
          data_warehouse_extension_allowed: v.pipe(
            v.boolean(),
            v.description('Whether data warehouse integration extensions are available.'),
          ),
          datadog_extension_allowed: v.pipe(
            v.boolean(),
            v.description('Whether Datadog integration extension is available.'),
          ),
          dsync_allowed: v.pipe(
            v.boolean(),
            v.description('Whether directory sync functionality is available.'),
          ),
          guides_monthly_notified_recipients_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Monthly limit for guide notification recipients, null for unlimited.'),
          ),
          guides_per_tenant_scope_allowed: v.pipe(
            v.boolean(),
            v.description('Whether per-tenant scope for guide messages is allowed.'),
          ),
          heap_extension_allowed: v.pipe(
            v.boolean(),
            v.description('Whether Heap integration extension is available.'),
          ),
          knock_branding_required: v.pipe(
            v.boolean(),
            v.description('Whether Knock branding is required to be displayed.'),
          ),
          litmus_email_preview_allowed: v.pipe(
            v.boolean(),
            v.description('Whether Litmus email preview integration is available.'),
          ),
          message_sent_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Monthly limit for messages sent, null for unlimited.'),
          ),
          new_relic_extension_allowed: v.pipe(
            v.boolean(),
            v.description('Whether New Relic integration extension is available.'),
          ),
          permission_groups_allowed: v.pipe(
            v.boolean(),
            v.description('Whether custom permission groups can be created.'),
          ),
          segment_extension_allowed: v.pipe(
            v.boolean(),
            v.description('Whether Segment integration extension is available.'),
          ),
          self_serve_allowed: v.pipe(
            v.boolean(),
            v.description('Whether self-service account management features are available.'),
          ),
          sso_allowed: v.pipe(
            v.boolean(),
            v.description('Whether single sign-on (SSO) is enabled for the account.'),
          ),
          tenant_preferences_allowed: v.pipe(
            v.boolean(),
            v.description('Whether tenant-level preferences are supported.'),
          ),
          translations_allowed: v.pipe(
            v.boolean(),
            v.description('Whether multi-language translations are supported.'),
          ),
        }),
      ),
      v.description('Account plan features and limits.'),
    ),
    account_name: v.pipe(v.string(), v.description('The display name of the account.')),
    account_slug: v.pipe(v.string(), v.description('The unique slug identifier for the account.')),
    service_token_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the service token if authenticated via service token, null for OAuth contexts.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['service_token', 'oauth_context']),
      v.description(
        'The type of authentication context - either a service token or OAuth user context.',
      ),
    ),
    user_email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email of the authenticated user if in OAuth context, null for service token contexts.',
        ),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the authenticated user if in OAuth context, null for service token contexts.',
        ),
      ),
    ),
    user_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the authenticated user if in OAuth context, null for service token contexts.',
        ),
      ),
    ),
  }),
  v.description('Information about the current calling scope.'),
  v.metadata({
    examples: [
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
  }),
)

export type WhoamiResponse = v.InferOutput<typeof WhoamiResponseSchema>

export const WebhookRequestSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('Whether the webhook should be active.')),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description of the webhook.')),
    ),
    event_types: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of event types that this webhook should be subscribed to, in dotted format (e.g. `message.sent`).',
      ),
    ),
    url: v.pipe(v.string(), v.description('The URL that the webhook will send events to.')),
  }),
  v.description('The request body for creating or updating an outbound webhook.'),
  v.metadata({
    examples: [
      {
        active: true,
        description: 'My webhook endpoint',
        event_types: ['message.sent', 'message.delivered'],
        url: 'https://example.com/webhooks',
      },
    ],
  }),
)

export type WebhookRequest = v.InferOutput<typeof WebhookRequestSchema>

export const WrappedWebhookRequestRequestSchema = v.pipe(
  v.object({ webhook: WebhookRequestSchema }),
  v.description('Wraps the WebhookRequest request under the webhook key.'),
  v.metadata({
    examples: [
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
)

export type WrappedWebhookRequestRequest = v.InferOutput<typeof WrappedWebhookRequestRequestSchema>

export const WrappedMessageTypeResponseSchema = v.pipe(
  v.object({ message_type: MessageTypeSchema }),
  v.description('Wraps the MessageType response under the `message_type` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedMessageTypeResponse = v.InferOutput<typeof WrappedMessageTypeResponseSchema>

export const PreferenceCategoriesResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(PreferenceCategorySchema),
      v.description('Preference categories, ordered by name.'),
    ),
  }),
  v.description("A list of preference categories in the project's catalog."),
  v.metadata({
    examples: [
      {
        entries: [
          {
            created_at: '2021-01-01T00:00:00Z',
            name: 'billing',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
      },
    ],
  }),
)

export type PreferenceCategoriesResponse = v.InferOutput<typeof PreferenceCategoriesResponseSchema>

export const PaginatedItemSchemaResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ItemSchemaSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of ItemSchema. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedItemSchemaResponse = v.InferOutput<typeof PaginatedItemSchemaResponseSchema>

export const WrappedMessageTypeRequestRequestSchema = v.pipe(
  v.object({ message_type: MessageTypeRequestSchema }),
  v.description('Wraps the MessageTypeRequest request under the message_type key.'),
  v.metadata({
    examples: [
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
)

export type WrappedMessageTypeRequestRequest = v.InferOutput<
  typeof WrappedMessageTypeRequestRequestSchema
>

export const GuideSchema = v.pipe(
  v.object({
    activation_url_patterns: v.optional(
      v.pipe(
        v.array(GuideActivationUrlPatternSchema),
        v.description(
          'A list of activation url patterns that describe when the guide should be shown.',
        ),
      ),
    ),
    active: v.pipe(v.optional(v.boolean(), false), v.description('Whether the guide is active.')),
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the guide was archived.'),
      ),
    ),
    channel_key: v.optional(
      v.pipe(v.string(), v.description('The key of the channel in which the guide exists.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the guide was created.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the guide was deleted.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An arbitrary string attached to a guide object. Useful for adding notes about the guide for internal purposes. Maximum of 280 characters allowed.',
        ),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The slug of the environment in which the guide exists.'),
    ),
    guide_audience_conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'Read-only. Workflow-derived audience eligibility as a condition group. Each applicable workflow (recorded plus currently referencing) that references this guide via trigger guide step contributes an audience-membership condition; multiple workflows are combined with OR. Omitted when there are no workflow-derived audience conditions.',
        ),
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'The unique key string for the guide object. Must be at minimum 3 characters and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the guide. Must be at maximum 255 characters in length.'),
    ),
    semver: v.optional(v.pipe(v.string(), v.description('The semver of the guide.'))),
    sha: v.pipe(v.string(), v.description('The SHA hash of the guide.')),
    steps: v.optional(
      v.pipe(v.array(GuideStepSchema), v.description('A list of guide step objects in the guide.')),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use tags to organize resources internally within your account. For example, by team or product area.',
        ),
      ),
    ),
    target_audience_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the target audience for the guide. When not set, will default to targeting all users.',
        ),
      ),
    ),
    target_property_conditions: v.optional(
      v.pipe(
        v.union([ConditionGroupSchema, v.nullable(v.any())]),
        v.description(
          'A conditions object that describes one or more conditions to be met for the guide to be shown to an audience member.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The type of the guide. This is derived from the message type of the guide steps.',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the guide was last updated.'),
    ),
    valid: v.optional(v.pipe(v.boolean(), v.description('Whether the guide is valid.'))),
  }),
  v.description(
    'A guide defines an in-app guide that can be displayed to users based on priority and other conditions.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Guide = v.InferOutput<typeof GuideSchema>

export const PaginatedGuideResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(GuideSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Guide. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
  }),
)

export type PaginatedGuideResponse = v.InferOutput<typeof PaginatedGuideResponseSchema>

export const ArchiveAudienceResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving an audience.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveAudienceResponse = v.InferOutput<typeof ArchiveAudienceResponseSchema>

export const HeadlessAccountClaimSchema = v.pipe(
  v.object({
    claim_url: v.pipe(
      v.string(),
      v.description(
        'The dashboard link the person opens and signs in with the email given when the claim started.',
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the link and code stop working.'),
    ),
    user_code: v.pipe(
      v.string(),
      v.description(
        'A six-digit code to show the person, who types it on the claim page. Show it separately from the link.',
      ),
    ),
  }),
  v.description('A claim an agent started for a person, with the link and code to show them.'),
  v.metadata({
    examples: [
      {
        claim_url: 'https://dashboard.knock.app/claim-account?token=eyJhbGciOi',
        expires_at: '2026-10-28T12:10:00.000Z',
        user_code: '042917',
      },
    ],
  }),
)

export type HeadlessAccountClaim = v.InferOutput<typeof HeadlessAccountClaimSchema>

export const WrappedGuideResponseSchema = v.pipe(
  v.object({ guide: GuideSchema }),
  v.description('Wraps the Guide response under the `guide` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedGuideResponse = v.InferOutput<typeof WrappedGuideResponseSchema>

export const EmailTemplateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      attachment_key: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The object path in the workflow trigger's `data` payload to resolve attachments.Defaults to `attachments`.",
        ),
        v.metadata({ examples: ['attachments'] }),
      ),
      layout_key: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The `key` of the [email layout](https://docs.knock.app/integrations/email/layouts) that wraps the email template. When omitted, the email template will need to define the `<html>` structure.',
        ),
        v.metadata({ examples: ['default'] }),
      ),
      pre_content: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A liquid template that will be injected into the email layout above the message template content. Useful for setting variables that should be available to the email layout.',
        ),
      ),
    }),
  ),
  v.description(
    'The [settings](https://docs.knock.app/integrations/email/settings) for the email template. Must be supplied with at least `layout_key`.',
  ),
  v.metadata({ examples: [{ layout_key: 'default' }] }),
)

export type EmailTemplateSettings = v.InferOutput<typeof EmailTemplateSettingsSchema>

export const EnvironmentSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the environment was created.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of when the environment was deleted.'),
      ),
    ),
    hide_pii_data: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether PII data is hidden from the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      ),
    ),
    label_color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The color of the environment label to display in the dashboard.'),
      ),
    ),
    last_commit_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp of the most-recent commit in the environment.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A human-readable name for the environment. Cannot exceed 255 characters.'),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The order of the environment. The lowest number is the first environment, the highest number is the last environment. The order will not always be sequential.',
      ),
    ),
    owner: v.pipe(
      v.picklist(['system', 'user']),
      v.description(
        "Who created the environment. `system` environments, such as Development and Production, are defined by Knock: they can't be deleted, and only Production can be renamed. `user` environments were created by you and can be renamed or deleted.",
      ),
      v.metadata({ examples: ['user'] }),
    ),
    slug: v.pipe(
      v.string(),
      v.description('A unique slug for the environment. Cannot exceed 255 characters.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the environment was last updated.'),
    ),
    visibility: v.pipe(
      v.picklist(['visible', 'hidden']),
      v.description('Whether the environment is part of the account catalog.'),
      v.metadata({ examples: ['visible'] }),
    ),
  }),
  v.description('An environment object.'),
  v.metadata({
    examples: [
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
  }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const CommitAllResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the commit operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from committing all changes.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type CommitAllResponse = v.InferOutput<typeof CommitAllResponseSchema>

export const WrappedCommitResponseSchema = v.pipe(
  v.object({ commit: CommitSchema, promote_group: PromoteGroupSchema }),
  v.description('Wraps the Commit response under the `commit` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedCommitResponse = v.InferOutput<typeof WrappedCommitResponseSchema>

export const PaginatedReusableRequestResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ReusableRequestSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of ReusableRequest. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedReusableRequestResponse = v.InferOutput<
  typeof PaginatedReusableRequestResponseSchema
>

export const PaginatedCommitResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(CommitSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Commit. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedCommitResponse = v.InferOutput<typeof PaginatedCommitResponseSchema>

export const WrappedTagResponseSchema = v.pipe(
  v.object({ tag: TagSchema }),
  v.description('Wraps the Tag response under the `tag` key.'),
  v.metadata({
    examples: [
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
)

export type WrappedTagResponse = v.InferOutput<typeof WrappedTagResponseSchema>

export const HeadlessAccountCreateRequestSchema = v.pipe(
  v.partial(
    v.object({
      proof_of_work: v.pipe(
        v.object({
          challenge: v.pipe(v.string(), v.description('The challenge, as issued.')),
          nonce: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('The nonce that solves the challenge, at most 64 bytes.'),
          ),
        }),
        v.description('A challenge from the challenge endpoint and the nonce that solves it.'),
      ),
    }),
  ),
  v.description('The solved proof-of-work challenge, when one is required.'),
  v.metadata({
    examples: [
      {
        proof_of_work: {
          challenge: 'eyJhbGciOiJIUzI1NiJ9.eyJkaWZmaWN1bHR5IjoyMH0.c2lnbmF0dXJl',
          nonce: '1048213',
        },
      },
    ],
  }),
)

export type HeadlessAccountCreateRequest = v.InferOutput<typeof HeadlessAccountCreateRequestSchema>

export const PaginatedPartialResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(PartialSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Partial. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedPartialResponse = v.InferOutput<typeof PaginatedPartialResponseSchema>

export const WrappedGoalAttachmentRequestRequestSchema = v.pipe(
  v.object({ attachment: GoalAttachmentRequestSchema }),
  v.description('Wraps the GoalAttachmentRequest request under the attachment key.'),
  v.metadata({ examples: [{ attachment: { attribution_window_days: 7 } }] }),
)

export type WrappedGoalAttachmentRequestRequest = v.InferOutput<
  typeof WrappedGoalAttachmentRequestRequestSchema
>

export const PaginatedChannelResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ChannelSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of Channel. Contains a list of entries and page information.'),
  v.metadata({
    examples: [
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
)

export type PaginatedChannelResponse = v.InferOutput<typeof PaginatedChannelResponseSchema>

export const PaginatedEnvironmentResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(EnvironmentSchema), v.description('A list of entries.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'A paginated list of Environment. Contains a list of entries and page information.',
  ),
  v.metadata({
    examples: [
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
)

export type PaginatedEnvironmentResponse = v.InferOutput<typeof PaginatedEnvironmentResponseSchema>

export const ArchiveBroadcastResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('The result of the archive operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from archiving a broadcast.'),
  v.metadata({ examples: [{ result: 'success' }] }),
)

export type ArchiveBroadcastResponse = v.InferOutput<typeof ArchiveBroadcastResponseSchema>

export const PromoteAllResponseSchema = v.pipe(
  v.object({
    promote_group: v.pipe(
      v.nullable(PromoteGroupSchema),
      v.description('A summary of the promote, or null if there were no changes to promote.'),
    ),
    result: v.pipe(
      v.string(),
      v.description('The result of the promote operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
  v.description('The response from promoting all changes.'),
  v.metadata({
    examples: [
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
)

export type PromoteAllResponse = v.InferOutput<typeof PromoteAllResponseSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1VariablesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: VariableSchema,
})

export const putV1VariablesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: VariableRequestSchema,
  response: VariableSchema,
})

export const deleteV1VariablesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
})

export const getV1GoalsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(GoalSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Goal. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ShowWorkflowResponseSchema,
})

export const putV1WorkflowsWorkflowKeyHandler = defineHandler({
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ workflow: WorkflowRequestSchema }),
    v.description('Wraps the WorkflowRequest request under the workflow key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ workflow: WorkflowSchema }),
    v.description('Wraps the Workflow response under the `workflow` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
      workflow: WorkflowSchema,
    }),
    v.description('The response from archiving a workflow.'),
    v.metadata({
      examples: [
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CommitSchema,
})

export const getV1SourcesKeyStatusHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: SourceStatusResponseSchema,
})

export const putV1PartialsPartialKeyValidateHandler = defineHandler({
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ partial: PartialRequestSchema }),
    v.description('Wraps the PartialRequest request under the partial key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ partial: PartialSchema }),
    v.description('Wraps the Partial response under the `partial` key.'),
    v.metadata({
      examples: [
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
  response: ChannelProvidersResponseSchema,
})

export const getV1WhoamiHandler = defineHandler({ response: WhoamiResponseSchema })

export const getV1SourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('environment_settings')),
      ),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SourcesResponseSchema,
})

export const postV1EmailLayoutsPreviewHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: PreviewEmailLayoutRequestSchema,
  response: PreviewEmailLayoutResponseSchema,
})

export const putV1WorkflowsWorkflowKeyValidateHandler = defineHandler({
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ workflow: WorkflowRequestSchema }),
    v.description('Wraps the WorkflowRequest request under the workflow key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ workflow: WorkflowSchema }),
    v.description('Wraps the Workflow response under the `workflow` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(MessageTypeSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of MessageType. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoalSchema,
})

export const putV1GoalsGoalKeyHandler = defineHandler({
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ goal: GoalRequestSchema }),
    v.description('Wraps the GoalRequest request under the goal key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ goal: GoalSchema }),
    v.description('Wraps the Goal response under the `goal` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a goal.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1EnvironmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(EnvironmentSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of Environment. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  json: CreateEnvironmentRequestSchema,
  response: EnvironmentSchema,
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: v.object({
    asset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving an asset.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1AssetsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(AssetSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Asset. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  json: AssetCreateRequestSchema,
  response: AssetSchema,
})

export const getV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BroadcastSchema,
})

export const putV1BroadcastsBroadcastKeyHandler = defineHandler({
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ broadcast: BroadcastRequestSchema }),
    v.description('Wraps the BroadcastRequest request under the broadcast key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ broadcast: BroadcastSchema }),
    v.description('Wraps the Broadcast response under the `broadcast` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a broadcast.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const postV1FeedbackHandler = defineHandler({
  json: FeedbackRequestSchema,
  response: v.pipe(
    v.object({ feedback: FeedbackSchema }),
    v.description('Wraps the Feedback response under the `feedback` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: PreviewTemplateRequestSchema,
  response: PreviewTemplateResponseSchema,
})

export const putV1GuidesGuideKeyActivateHandler = defineHandler({
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: GuideActivationParamsSchema,
  response: v.pipe(
    v.object({ guide: GuideSchema }),
    v.description('Wraps the Guide response under the `guide` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ audience_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ audience: AudienceSchema }),
    v.description('Wraps the Audience response under the `audience` key.'),
    v.metadata({
      examples: [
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
  query: v.object({
    to_environment: v.string(),
    branch: v.optional(v.string()),
    resource_type: v.optional(
      v.union([
        v.picklist([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ]),
    ),
    resource_id: v.optional(v.string()),
  }),
  response: v.pipe(
    v.object({
      promote_group: v.pipe(
        v.nullable(PromoteGroupSchema),
        v.description('A summary of the promote, or null if there were no changes to promote.'),
      ),
      result: v.pipe(
        v.string(),
        v.description('The result of the promote operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from promoting all changes.'),
    v.metadata({
      examples: [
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
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncSchema }),
    v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(GuideSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Guide. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  json: HeadlessAccountCreateRequestSchema,
  response: HeadlessAccountSchema,
})

export const getV1AudiencesHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(AudienceSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Audience. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  response: HeadlessAccountChallengeSchema,
})

export const putV1ReusableRequestsReusableRequestKeyDiscardHandler = defineHandler({
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ reusable_request: ReusableRequestSchema }),
    v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      locale_code: v.string(),
      namespace: v.string(),
      tenant: v.string(),
      format: v.picklist(['json', 'po']),
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(TranslationSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of Translation. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ locale_code: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      format: v.picklist(['json', 'po']),
      namespace: v.string(),
      tenant: v.string(),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({ translation: TranslationSchema }),
    v.description('Wraps the Translation response under the `translation` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ locale_code: v.string() }),
  query: v.object({
    environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
    branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
    namespace: v.string(),
    tenant: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'po'])),
    annotate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    commit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    commit_message: v.optional(v.string()),
    allow_empty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  json: v.pipe(
    v.object({ translation: TranslationRequestSchema }),
    v.description('Wraps the TranslationRequest request under the translation key.'),
    v.metadata({
      examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
    }),
  ),
  response: v.pipe(
    v.object({ translation: TranslationSchema }),
    v.description('Wraps the Translation response under the `translation` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ broadcast: BroadcastSchema }),
    v.description('Wraps the Broadcast response under the `broadcast` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ goal: GoalRequestSchema }),
    v.description('Wraps the GoalRequest request under the goal key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ goal: GoalSchema }),
    v.description('Wraps the Goal response under the `goal` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ name: v.string() }),
  json: v.pipe(
    v.object({ tag: TagRequestSchema }),
    v.description('Wraps the TagRequest request under the tag key.'),
    v.metadata({
      examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
    }),
  ),
  response: v.pipe(
    v.object({ tag: TagSchema }),
    v.description('Wraps the Tag response under the `tag` key.'),
    v.metadata({
      examples: [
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

export const deleteV1TagsNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const postV1SourcesKeyRehearseHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: SourceRehearseRequestSchema,
  response: SourceRehearseResponseSchema,
})

export const getV1SchemasHandler = defineHandler({
  query: v.partial(
    v.object({
      item_type: v.string(),
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(ItemSchemaSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of ItemSchema. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(ChannelGroupSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PartialSchema,
})

export const putV1PartialsPartialKeyHandler = defineHandler({
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ partial: PartialRequestSchema }),
    v.description('Wraps the PartialRequest request under the partial key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ partial: PartialSchema }),
    v.description('Wraps the Partial response under the `partial` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a partial.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1VariablesHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      type: v.picklist(['public', 'secret']),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(VariableSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Variable. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GuideSchema,
})

export const putV1GuidesGuideKeyHandler = defineHandler({
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ guide: GuideRequestSchema }),
    v.description('Wraps the GuideRequest request under the guide key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ guide: GuideSchema }),
    v.description('Wraps the Guide response under the `guide` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a guide.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1SourcesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SourceSchema,
})

export const putV1SourcesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ source: SourceRequestSchema }),
    v.description('Wraps the SourceRequest request under the source key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ source: SourceSchema }),
    v.description('Wraps the Source response under the `source` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
})

export const putV1ReusableRequestsReusableRequestKeyValidateHandler = defineHandler({
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ reusable_request: ReusableRequestRequestSchema }),
    v.description('Wraps the ReusableRequestRequest request under the reusable_request key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ reusable_request: ReusableRequestSchema }),
    v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.object({ commit: CommitSchema, promote_group: PromoteGroupSchema }),
    v.description('Wraps the Commit response under the `commit` key.'),
    v.metadata({
      examples: [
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
  response: HeadlessAccountStatusSchema,
})

export const putV1MessageTypesMessageTypeKeyValidateHandler = defineHandler({
  param: v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ message_type: MessageTypeRequestSchema }),
    v.description('Wraps the MessageTypeRequest request under the message_type key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ message_type: MessageTypeSchema }),
    v.description('Wraps the MessageType response under the `message_type` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ workflow: WorkflowSchema }),
    v.description('Wraps the Workflow response under the `workflow` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('environment_settings')),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(ChannelSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Channel. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({
    environment_slug: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
  }),
  response: EnvironmentSchema,
})

export const putV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })) }),
  json: UpdateEnvironmentRequestSchema,
  response: EnvironmentSchema,
})

export const deleteV1EnvironmentsEnvironmentSlugHandler = defineHandler({
  param: v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })) }),
})

export const getV1PartialsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(PartialSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Partial. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ provider_id: v.string() }),
  response: ChannelProviderSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeySettingsHandler = defineHandler({
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: WarehouseSyncSettingsRequestSchema,
  response: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncSchema }),
    v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: MessageTypeSchema,
})

export const putV1MessageTypesMessageTypeKeyHandler = defineHandler({
  param: v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ message_type: MessageTypeRequestSchema }),
    v.description('Wraps the MessageTypeRequest request under the message_type key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ message_type: MessageTypeSchema }),
    v.description('Wraps the MessageType response under the `message_type` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MemberSchema,
})

export const deleteV1MembersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1AudiencesAudienceKeyHandler = defineHandler({
  param: v.object({ audience_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AudienceSchema,
})

export const putV1AudiencesAudienceKeyHandler = defineHandler({
  param: v.object({ audience_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ audience: AudienceRequestSchema }),
    v.description('Wraps the AudienceRequest request under the audience key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ audience: AudienceSchema }),
    v.description('Wraps the Audience response under the `audience` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ audience_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving an audience.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      event_type: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(WebhookSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Webhook. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({ webhook: WebhookRequestSchema }),
    v.description('Wraps the WebhookRequest request under the webhook key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ webhook: WebhookSchema }),
    v.description('Wraps the Webhook response under the `webhook` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ partial: PartialSchema }),
    v.description('Wraps the Partial response under the `partial` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          v.object({}),
          v.description('The preference center configuration document.'),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether the preference center is enabled for recipients.'),
        ),
      }),
    ),
    v.description('The preference center configuration for a single environment.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({
      config: v.pipe(v.object({}), v.description('The preference center configuration document.')),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the preference center is enabled for recipients.'),
        ),
      ),
    }),
    v.description('A preference center configuration payload.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          v.object({}),
          v.description('The preference center configuration document.'),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether the preference center is enabled for recipients.'),
        ),
      }),
    ),
    v.description('The preference center configuration for a single environment.'),
    v.metadata({
      examples: [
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ commit: CommitSchema }),
    v.description('The response from reverting a commit, with the new commit under `commit`.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      promoted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resource_type: v.union([
        v.picklist([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ]),
      resource_id: v.string(),
      promote_group_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      promoted_from_environment: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(CommitSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Commit. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resource_type: v.union([
        v.picklist([
          'audience',
          'email_layout',
          'guide',
          'message_type',
          'partial',
          'reusable_request',
          'translation',
          'workflow',
        ]),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ]),
      resource_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the commit operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from committing all changes.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const postV1HeadlessAccountsClaimHandler = defineHandler({
  json: HeadlessAccountClaimRequestSchema,
  response: HeadlessAccountClaimSchema,
})

export const getV1WarehousesWarehouseKeyHandler = defineHandler({
  param: v.object({ warehouse_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: WarehouseSchema,
})

export const getV1BillingSummaryHandler = defineHandler({ response: BillingSummarySchema })

export const getV1WarehouseSyncsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(WarehouseSyncSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ item_type: v.string() }),
  query: v.partial(
    v.object({
      collection: v.string(),
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.object({}),
})

export const putV1SchemasItemTypeHandler = defineHandler({
  param: v.object({ item_type: v.string() }),
  query: v.partial(
    v.object({
      collection: v.string(),
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.object({}),
  response: v.object({}),
})

export const putV1BroadcastsBroadcastKeyCancelHandler = defineHandler({
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ broadcast: BroadcastSchema }),
    v.description('Wraps the Broadcast response under the `broadcast` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(ReusableRequestSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })),
  }),
  response: EnvironmentDefaultsSchema,
})

export const putV1EnvironmentsEnvironmentSlugDefaultsHandler = defineHandler({
  param: v.object({
    environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })),
  }),
  json: UpsertEnvironmentDefaultsRequestSchema,
  response: EnvironmentDefaultsSchema,
})

export const getV1BranchesHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(BranchSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Branch. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ partial_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ partial: PartialSchema }),
    v.description('Wraps the Partial response under the `partial` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ReusableRequestSchema,
})

export const putV1ReusableRequestsReusableRequestKeyHandler = defineHandler({
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ reusable_request: ReusableRequestRequestSchema }),
    v.description('Wraps the ReusableRequestRequest request under the reusable_request key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ reusable_request: ReusableRequestSchema }),
    v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a reusable request.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1PreferenceCategoriesHandler = defineHandler({
  response: PreferenceCategoriesResponseSchema,
})

export const getV1AuditLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      action: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
      actor_id: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ]),
      resource_type: v.union([
        v.picklist([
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
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ]),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(AuditLogSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of AuditLog. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ email_layout_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmailLayoutSchema,
})

export const putV1EmailLayoutsEmailLayoutKeyHandler = defineHandler({
  param: v.object({ email_layout_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
      allow_empty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.object({ email_layout: EmailLayoutRequestSchema }),
    v.description('Wraps the EmailLayoutRequest request under the email_layout key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ email_layout: EmailLayoutSchema }),
    v.description('Wraps the EmailLayout response under the `email_layout` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    goal_key: v.string(),
    resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
    resource_key: v.string(),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({ attachment: GoalAttachmentRequestSchema }),
    v.description('Wraps the GoalAttachmentRequest request under the attachment key.'),
    v.metadata({ examples: [{ attachment: { attribution_window_days: 7 } }] }),
  ),
  response: v.pipe(
    v.object({ attachment: GoalResourceAttachmentSchema }),
    v.description('Wraps the GoalResourceAttachment response under the `attachment` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    goal_key: v.string(),
    resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
    resource_key: v.string(),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the detach operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from detaching a goal.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const putV1BroadcastsBroadcastKeyRunHandler = defineHandler({
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: BroadcastRunRequestSchema,
  response: BroadcastRunResponseSchema,
})

export const postV1PartialsPreviewHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: PreviewPartialRequestSchema,
  response: PreviewPartialResponseSchema,
})

export const postV1AssetsUploadsHandler = defineHandler({
  json: AssetUploadRequestSchema,
  response: AssetUploadSchema,
})

export const getV1WarehousesHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(WarehouseSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of Warehouse. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ email_layout_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ email_layout: EmailLayoutRequestSchema }),
    v.description('Wraps the EmailLayoutRequest request under the email_layout key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ email_layout: EmailLayoutSchema }),
    v.description('Wraps the EmailLayout response under the `email_layout` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ reusable_request: ReusableRequestSchema }),
    v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      role: v.string(),
      email: v.string(),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(MemberSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Member. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string(), step_ref: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: PreviewWorkflowTemplateRequestSchema,
  response: PreviewWorkflowTemplateResponseSchema,
})

export const putV1TranslationsLocaleCodeValidateHandler = defineHandler({
  param: v.object({ locale_code: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ translation: TranslationRequestSchema }),
    v.description('Wraps the TranslationRequest request under the translation key.'),
    v.metadata({
      examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
    }),
  ),
  response: v.pipe(
    v.object({ translation: TranslationSchema }),
    v.description('Wraps the Translation response under the `translation` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(WarehouseSyncRunSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ name: v.string() }),
  response: v.pipe(
    v.object({ preference_category: PreferenceCategorySchema }),
    v.description('Wraps the PreferenceCategory response under the `preference_category` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ name: v.string() }),
})

export const putV1BranchesBranchSlugRebaseHandler = defineHandler({
  param: v.object({
    branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: BranchSchema,
})

export const getV1BroadcastsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(BroadcastSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of Broadcast. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(WorkflowSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description('A paginated list of Workflow. Contains a list of entries and page information.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ workflow: WorkflowSchema }),
    v.description('Wraps the Workflow response under the `workflow` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ guide: GuideRequestSchema }),
    v.description('Wraps the GuideRequest request under the guide key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ guide: GuideSchema }),
    v.description('Wraps the Guide response under the `guide` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: RunWorkflowRequestSchema,
  response: RunWorkflowResponseSchema,
})

export const putV1BroadcastsBroadcastKeySendHandler = defineHandler({
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: BroadcastSendRequestSchema,
  response: v.pipe(
    v.object({ broadcast: BroadcastSchema }),
    v.description('Wraps the Broadcast response under the `broadcast` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  response: v.pipe(
    v.object({ guide: GuideSchema }),
    v.description('Wraps the Guide response under the `guide` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ broadcast_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ broadcast: BroadcastRequestSchema }),
    v.description('Wraps the BroadcastRequest request under the broadcast key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ broadcast: BroadcastSchema }),
    v.description('Wraps the Broadcast response under the `broadcast` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ guide_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({ guide: GuideSchema }),
    v.description('Wraps the Guide response under the `guide` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ item_type: v.string() }),
  query: v.partial(
    v.object({
      collection: v.string(),
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.object({}),
  response: v.object({}),
})

export const getV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: v.object({ channel_group_key: v.string() }),
  response: ChannelGroupSchema,
})

export const putV1ChannelGroupsChannelGroupKeyHandler = defineHandler({
  param: v.object({ channel_group_key: v.string() }),
  json: v.pipe(
    v.object({ channel_group: ChannelGroupRequestSchema }),
    v.description('Wraps the ChannelGroupRequest request under the channel_group key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ channel_group: ChannelGroupSchema }),
    v.description('Wraps the ChannelGroup response under the `channel_group` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ channel_group_key: v.string() }),
})

export const getV1SourcesKeyEventsHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: SourceEventsResponseSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeyValidateHandler = defineHandler({
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
    v.description('Wraps the WarehouseSyncRequest request under the warehouse_sync key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
    v.description('Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.'),
    v.metadata({
      examples: [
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
  response: SourceProvidersResponseSchema,
})

export const putV1AudiencesAudienceKeyValidateHandler = defineHandler({
  param: v.object({ audience_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({ audience: AudienceRequestSchema }),
    v.description('Wraps the AudienceRequest request under the audience key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ audience: AudienceSchema }),
    v.description('Wraps the Audience response under the `audience` key.'),
    v.metadata({
      examples: [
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

export const getV1TagsHandler = defineHandler({ response: TagsResponseSchema })

export const putV1PreferenceCenterResetHandler = defineHandler({
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          v.object({}),
          v.description('The preference center configuration document.'),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether the preference center is enabled for recipients.'),
        ),
      }),
    ),
    v.description('The preference center configuration for a single environment.'),
    v.metadata({
      examples: [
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
  query: v.object({
    environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
    type: v.optional(v.picklist(['secret', 'public']), 'secret'),
  }),
  response: v.pipe(
    v.object({
      api_key: v.pipe(
        v.string(),
        v.description('The API key exchanged from the service token, of the requested `type`.'),
      ),
    }),
    v.description('Returns an API key that can be used to make requests to the public API.'),
    v.metadata({ examples: [{ api_key: 'sk_1234567890' }] }),
  ),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: WebhookSchema,
})

export const putV1WebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({ webhook: WebhookRequestSchema }),
    v.description('Wraps the WebhookRequest request under the webhook key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ webhook: WebhookSchema }),
    v.description('Wraps the Webhook response under the `webhook` key.'),
    v.metadata({
      examples: [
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      result: v.pipe(
        v.string(),
        v.description('The result of the archive operation.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
    v.description('The response from archiving a webhook.'),
    v.metadata({ examples: [{ result: 'success' }] }),
  ),
})

export const getV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: WarehouseSyncSchema,
})

export const putV1WarehouseSyncsWarehouseSyncKeyHandler = defineHandler({
  param: v.object({ warehouse_sync_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      commit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_message: v.string(),
    }),
  ),
  json: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
    v.description('Wraps the WarehouseSyncRequest request under the warehouse_sync key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ warehouse_sync: WarehouseSyncSchema }),
    v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  json: v.pipe(
    v.object({ clone: CloneGoalRequestSchema }),
    v.description('Wraps the CloneGoalRequest request under the clone key.'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.object({ goal: GoalSchema }),
    v.description('Wraps the Goal response under the `goal` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ workflow_key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
    }),
  ),
  json: v.pipe(
    v.object({
      status: v.pipe(
        v.boolean(),
        v.description(
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.metadata({ examples: [{ status: true }] }),
  ),
  response: v.pipe(
    v.object({ workflow: WorkflowSchema }),
    v.description('Wraps the Workflow response under the `workflow` key.'),
    v.metadata({
      examples: [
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
  param: v.object({ channel_key: v.string() }),
  response: ChannelSchema,
})

export const getV1EmailLayoutsHandler = defineHandler({
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
      annotate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hide_uncommitted_changes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      entries: v.pipe(v.array(EmailLayoutSchema), v.description('A list of entries.')),
      page_info: PageInfoSchema,
    }),
    v.description(
      'A paginated list of EmailLayout. Contains a list of entries and page information.',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'branding',
            'default_action_mappings',
            'example_payloads',
            'preprocessing_script',
            'static_fields',
          ]),
        ),
      ),
    }),
  ),
  response: SourceProviderResponseSchema,
})

export const getV1BranchesBranchSlugHandler = defineHandler({
  param: v.object({
    branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: BranchSchema,
})

export const postV1BranchesBranchSlugHandler = defineHandler({
  param: v.object({
    branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: BranchSchema,
})

export const deleteV1BranchesBranchSlugHandler = defineHandler({
  param: v.object({
    branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
  }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
})

export const getV1SourcesKeyLogsHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
      date: v.string(),
      starting_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ending_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      event: v.string(),
      id: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('actions')),
      ),
      after: v.string(),
      before: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SourceLogsResponseSchema,
})

export const getV1GoalsGoalKeyAttachmentsHandler = defineHandler({
  param: v.object({ goal_key: v.string() }),
  query: v.partial(
    v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
  ),
  response: v.pipe(
    v.object({
      attachments: v.pipe(
        v.array(GoalResourceAttachmentSchema),
        v.description("The goal's attachments in the environment."),
      ),
    }),
    v.description("The goal's attachments in the environment."),
    v.metadata({
      examples: [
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
