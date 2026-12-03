import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BigQueryDatasetSourceSchema,
  DataExchangeSchema,
  DataProviderSchema,
  DestinationDatasetSchema,
  EmptySchema,
  GetPolicyOptionsSchema,
  ListDataExchangesResponseSchema,
  ListListingsResponseSchema,
  ListOrgDataExchangesResponseSchema,
  ListingSchema,
  PolicySchema,
  PublisherSchema,
  SubscribeListingResponseSchema,
  TestIamPermissionsResponseSchema,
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
    .output(ListingSchema)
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
    .output(EmptySchema)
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
        'bigqueryDataset?': BigQueryDatasetSourceSchema.describe(
          'Required. Shared dataset i.e. BigQuery dataset source.',
        ),
        'categories?': type(
          type.enumerated(
            'CATEGORY_UNSPECIFIED',
            'CATEGORY_OTHERS',
            'CATEGORY_ADVERTISING_AND_MARKETING',
            'CATEGORY_COMMERCE',
            'CATEGORY_CLIMATE_AND_ENVIRONMENT',
            'CATEGORY_DEMOGRAPHICS',
            'CATEGORY_ECONOMICS',
            'CATEGORY_EDUCATION',
            'CATEGORY_ENERGY',
            'CATEGORY_FINANCIAL',
            'CATEGORY_GAMING',
            'CATEGORY_GEOSPATIAL',
            'CATEGORY_HEALTHCARE_AND_LIFE_SCIENCE',
            'CATEGORY_MEDIA',
            'CATEGORY_PUBLIC_SECTOR',
            'CATEGORY_RETAIL',
            'CATEGORY_SPORTS',
            'CATEGORY_SCIENCE_AND_RESEARCH',
            'CATEGORY_TRANSPORTATION_AND_LOGISTICS',
            'CATEGORY_TRAVEL_AND_TOURISM',
          ),
        )
          .array()
          .describe('Optional. Categories of the listing. Up to two categories are allowed.'),
        'dataProvider?': DataProviderSchema.describe(
          'Optional. Details of the data provider who owns the source data.',
        ),
        'description?': type('string').describe(
          'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
        ),
        'displayName?': type('string').describe(
          "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
        ),
        'documentation?': type('string').describe(
          'Optional. Documentation describing the listing.',
        ),
        'icon?': type('string').describe(
          'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
        ),
        'primaryContact?': type('string').describe(
          'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
        ),
        'publisher?': PublisherSchema.describe(
          'Optional. Details of the publisher who owns the listing and who can share the source data.',
        ),
        'requestAccess?': type('string').describe(
          'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE'").describe(
          'Output only. Current state of the listing.',
        ),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSubscribe: t.procedure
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
        'destinationDataset?': DestinationDatasetSchema.describe(
          'BigQuery destination dataset to create for the subscriber.',
        ),
      }),
    )
    .output(SubscribeListingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationDataExchanges: t.procedure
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
        organization: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOrgDataExchangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataExchanges: t.procedure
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
    .output(ListDataExchangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataExchanges: t.procedure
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
        'dataExchangeId?': 'string',
        'description?': type('string').describe(
          'Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
        ),
        'displayName?': type('string').describe(
          'Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.',
        ),
        'documentation?': type('string').describe(
          'Optional. Documentation describing the data exchange.',
        ),
        'icon?': type('string').describe(
          'Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
        ),
        'listingCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. Number of listings contained in the data exchange.'),
        'name?': type('string').describe(
          'Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/US/dataExchanges/123`.',
        ),
        'primaryContact?': type('string').describe(
          'Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.',
        ),
      }),
    )
    .output(DataExchangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentListings: t.procedure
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
    .output(ListListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentListings: t.procedure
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
        'listingId?': 'string',
        'bigqueryDataset?': BigQueryDatasetSourceSchema.describe(
          'Required. Shared dataset i.e. BigQuery dataset source.',
        ),
        'categories?': type(
          type.enumerated(
            'CATEGORY_UNSPECIFIED',
            'CATEGORY_OTHERS',
            'CATEGORY_ADVERTISING_AND_MARKETING',
            'CATEGORY_COMMERCE',
            'CATEGORY_CLIMATE_AND_ENVIRONMENT',
            'CATEGORY_DEMOGRAPHICS',
            'CATEGORY_ECONOMICS',
            'CATEGORY_EDUCATION',
            'CATEGORY_ENERGY',
            'CATEGORY_FINANCIAL',
            'CATEGORY_GAMING',
            'CATEGORY_GEOSPATIAL',
            'CATEGORY_HEALTHCARE_AND_LIFE_SCIENCE',
            'CATEGORY_MEDIA',
            'CATEGORY_PUBLIC_SECTOR',
            'CATEGORY_RETAIL',
            'CATEGORY_SPORTS',
            'CATEGORY_SCIENCE_AND_RESEARCH',
            'CATEGORY_TRANSPORTATION_AND_LOGISTICS',
            'CATEGORY_TRAVEL_AND_TOURISM',
          ),
        )
          .array()
          .describe('Optional. Categories of the listing. Up to two categories are allowed.'),
        'dataProvider?': DataProviderSchema.describe(
          'Optional. Details of the data provider who owns the source data.',
        ),
        'description?': type('string').describe(
          'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
        ),
        'displayName?': type('string').describe(
          "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
        ),
        'documentation?': type('string').describe(
          'Optional. Documentation describing the listing.',
        ),
        'icon?': type('string').describe(
          'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the listing. e.g. `projects/myproject/locations/US/dataExchanges/123/listings/456`',
        ),
        'primaryContact?': type('string').describe(
          'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
        ),
        'publisher?': PublisherSchema.describe(
          'Optional. Details of the publisher who owns the listing and who can share the source data.',
        ),
        'requestAccess?': type('string').describe(
          'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE'").describe(
          'Output only. Current state of the listing.',
        ),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceGetIamPolicy: t.procedure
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
        'options?': GetPolicyOptionsSchema.describe(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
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
        'policy?': PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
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
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
