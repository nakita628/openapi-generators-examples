import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountRefSchema,
  AccountSummariesSchema,
  AccountsSchema,
  AdWordsAccountSchema,
  CustomDataSourcesSchema,
  CustomDimensionSchema,
  CustomDimensionsSchema,
  CustomMetricSchema,
  CustomMetricsSchema,
  EntityAdWordsLinkSchema,
  EntityAdWordsLinksSchema,
  EntityUserLinkSchema,
  EntityUserLinksSchema,
  ExperimentSchema,
  ExperimentsSchema,
  FilterExpressionSchema,
  FilterRefSchema,
  FilterSchema,
  FiltersSchema,
  GoalSchema,
  GoalsSchema,
  HashClientIdResponseSchema,
  IncludeConditionsSchema,
  LinkedForeignAccountSchema,
  ProfileFilterLinkSchema,
  ProfileFilterLinksSchema,
  ProfileRefSchema,
  ProfileSchema,
  ProfilesSchema,
  RemarketingAudienceSchema,
  RemarketingAudiencesSchema,
  SegmentsSchema,
  UnsampledReportSchema,
  UnsampledReportsSchema,
  UploadSchema,
  UploadsSchema,
  UserRefSchema,
  WebPropertyRefSchema,
  WebpropertiesSchema,
  WebpropertySchema,
} from '../components'

const t = initTRPC.create()

export const managementRouter = t.router({
  getManagementAccountSummaries: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(AccountSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccounts: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(EntityUserLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema.describe('User reference.'),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        linkId: 'string',
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema.describe('User reference.'),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        linkId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFilters: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdFilters: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type EXCLUDE.',
        ),
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type INCLUDE.',
        ),
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        filterId: 'string',
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        filterId: 'string',
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type EXCLUDE.',
        ),
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type INCLUDE.',
        ),
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        filterId: 'string',
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        filterId: 'string',
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type EXCLUDE.',
        ),
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema.describe(
          'Details for the filter of the type INCLUDE.',
        ),
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(WebpropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
      }),
    )
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
      }),
    )
    .output(WebpropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
      }),
    )
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
      }),
    )
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer >= 1',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(CustomDataSourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDataSourceId: 'string',
          'customDataImportUids?': type('string[]').describe('A list of upload UIDs.'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDataSourceId: 'string',
          'max-results?': 'number.integer >= 1',
          'start-index?': 'number.integer >= 1',
        }),
      )
      .output(UploadsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDataSourceId: 'string',
        }),
      )
      .output(UploadSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDataSourceId: 'string',
          uploadId: 'string',
        }),
      )
      .output(UploadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(CustomDimensionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom dimension is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was created.'),
        'id?': type('string').describe('Custom dimension ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom dimension.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        ),
        'name?': type('string').describe('Name of the custom dimension.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom dimension belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        ),
        'scope?': type('string').describe(
          'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
        ),
        'selfLink?': type('string').describe('Link for the custom dimension'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was last modified.'),
      }),
    )
    .output(CustomDimensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDimensionId: 'string',
        }),
      )
      .output(CustomDimensionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDimensionId: 'string',
          'ignoreCustomDataSourceLinks?': 'boolean',
          'active?': type('boolean').describe(
            'Boolean indicating whether the custom dimension is active.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the custom dimension was created.'),
          'id?': type('string').describe('Custom dimension ID.'),
          'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Index of the custom dimension.',
          ),
          'kind?': type('string').describe(
            'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
          ),
          'name?': type('string').describe('Name of the custom dimension.'),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the property to which the custom dimension belongs.',
            ),
            'type?': type('string').describe(
              'Type of the parent link. Set to "analytics#webproperty".',
            ),
          }).describe(
            'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          ),
          'scope?': type('string').describe(
            'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
          ),
          'selfLink?': type('string').describe('Link for the custom dimension'),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the custom dimension was last modified.'),
        }),
      )
      .output(CustomDimensionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          customDimensionId: 'string',
          'ignoreCustomDataSourceLinks?': 'boolean',
          'active?': type('boolean').describe(
            'Boolean indicating whether the custom dimension is active.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the custom dimension was created.'),
          'id?': type('string').describe('Custom dimension ID.'),
          'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Index of the custom dimension.',
          ),
          'kind?': type('string').describe(
            'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
          ),
          'name?': type('string').describe('Name of the custom dimension.'),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the property to which the custom dimension belongs.',
            ),
            'type?': type('string').describe(
              'Type of the parent link. Set to "analytics#webproperty".',
            ),
          }).describe(
            'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          ),
          'scope?': type('string').describe(
            'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
          ),
          'selfLink?': type('string').describe('Link for the custom dimension'),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the custom dimension was last modified.'),
        }),
      )
      .output(CustomDimensionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(CustomMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
      }),
    )
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        customMetricId: 'string',
      }),
    )
    .output(CustomMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        customMetricId: 'string',
        'ignoreCustomDataSourceLinks?': 'boolean',
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
      }),
    )
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        customMetricId: 'string',
        'ignoreCustomDataSourceLinks?': 'boolean',
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
      }),
    )
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(EntityAdWordsLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'adWordsAccounts?': type(AdWordsAccountSchema)
          .array()
          .describe(
            'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
          ),
        'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
          'Web property being linked.',
        ),
        'id?': type('string').describe('Entity Google Ads link ID'),
        'kind?': type('string').describe('Resource type for entity Google Ads link.'),
        'name?': type('string').describe(
          'Name of the link. This field is required when creating a Google Ads link.',
        ),
        'profileIds?': type('string[]').describe(
          'IDs of linked Views (Profiles) represented as strings.',
        ),
        'selfLink?': type('string').describe(
          'URL link for this Google Analytics - Google Ads link.',
        ),
      }),
    )
    .output(EntityAdWordsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          webPropertyAdWordsLinkId: 'string',
        }),
      )
      .output(EntityAdWordsLinkSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          webPropertyAdWordsLinkId: 'string',
          'adWordsAccounts?': type(AdWordsAccountSchema)
            .array()
            .describe(
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            ),
          'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
            'Web property being linked.',
          ),
          'id?': type('string').describe('Entity Google Ads link ID'),
          'kind?': type('string').describe('Resource type for entity Google Ads link.'),
          'name?': type('string').describe(
            'Name of the link. This field is required when creating a Google Ads link.',
          ),
          'profileIds?': type('string[]').describe(
            'IDs of linked Views (Profiles) represented as strings.',
          ),
          'selfLink?': type('string').describe(
            'URL link for this Google Analytics - Google Ads link.',
          ),
        }),
      )
      .output(EntityAdWordsLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          webPropertyAdWordsLinkId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          webPropertyAdWordsLinkId: 'string',
          'adWordsAccounts?': type(AdWordsAccountSchema)
            .array()
            .describe(
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            ),
          'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
            'Web property being linked.',
          ),
          'id?': type('string').describe('Entity Google Ads link ID'),
          'kind?': type('string').describe('Resource type for entity Google Ads link.'),
          'name?': type('string').describe(
            'Name of the link. This field is required when creating a Google Ads link.',
          ),
          'profileIds?': type('string[]').describe(
            'IDs of linked Views (Profiles) represented as strings.',
          ),
          'selfLink?': type('string').describe(
            'URL link for this Google Analytics - Google Ads link.',
          ),
        }),
      )
      .output(EntityAdWordsLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(EntityUserLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema.describe('User reference.'),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        linkId: 'string',
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema.describe('User reference.'),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        linkId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(ProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
      }),
    )
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'max-results?': 'number.integer',
          'start-index?': 'number.integer >= 1',
        }),
      )
      .output(EntityUserLinksSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'entity?': type({
            'accountRef?': AccountRefSchema.describe('Account for this link.'),
            'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
            'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
          }).describe(
            'Entity for this link. It can be an account, a web property, or a view (profile).',
          ),
          'id?': type('string').describe('Entity user link ID'),
          'kind?': type('string').describe('Resource type for entity user link.'),
          'permissions?': type({
            'effective?': type('string[]').describe(
              'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
            ),
            'local?': type('string[]').describe(
              'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
            ),
          }).describe('Permissions the user has for this entity.'),
          'selfLink?': type('string').describe('Self link for this resource.'),
          'userRef?': UserRefSchema.describe('User reference.'),
        }),
      )
      .output(EntityUserLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
          'entity?': type({
            'accountRef?': AccountRefSchema.describe('Account for this link.'),
            'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
            'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
          }).describe(
            'Entity for this link. It can be an account, a web property, or a view (profile).',
          ),
          'id?': type('string').describe('Entity user link ID'),
          'kind?': type('string').describe('Resource type for entity user link.'),
          'permissions?': type({
            'effective?': type('string[]').describe(
              'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
            ),
            'local?': type('string[]').describe(
              'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
            ),
          }).describe('Permissions the user has for this entity.'),
          'selfLink?': type('string').describe('Self link for this resource.'),
          'userRef?': UserRefSchema.describe('User reference.'),
        }),
      )
      .output(EntityUserLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(ExperimentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the experiment was created. This field is read-only.'),
        'description?': type('string').describe('Notes about this experiment.'),
        'editableInGaUi?': type('boolean').describe(
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
        ),
        'equalWeighting?': type('boolean').describe(
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
        ),
        'id?': type('string').describe(
          'Experiment ID. Required for patch and update. Disallowed for create.',
        ),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
        ),
        'kind?': type('string').describe(
          'Resource type for an Analytics experiment. This field is read-only.',
        ),
        'minimumExperimentLengthInDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'name?': type('string').describe(
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
        ),
        'objectiveMetric?': type('string').describe(
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
        ),
        'optimizationType?': type('string').describe(
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
        ),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this experiment belongs. This field is read-only.',
          ),
          'type?': type('string').describe(
            'Value is "analytics#profile". This field is read-only.',
          ),
        }).describe(
          'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
        ),
        'reasonExperimentEnded?': type('string').describe(
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
        ),
        'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'selfLink?': type('string').describe('Link for this experiment. This field is read-only.'),
        'servingFramework?': type('string').describe(
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
        ),
        'snippet?': type('string').describe(
          'The snippet of code to include on the control page(s). This field is read-only.',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
        ),
        'status?': type('string').describe(
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
        ),
        'trafficCoverage?': type('number').describe(
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the experiment was last modified. This field is read-only.'),
        'variations?': type(
          type({
            'name?': type('string').describe(
              'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
            ),
            'status?': type('string').describe(
              'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
            ),
            'url?': type('string').describe(
              'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
            ),
            'weight?': type('number').describe(
              'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
            ),
            'won?': type('boolean').describe(
              'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
            ),
          }),
        )
          .array()
          .describe(
            'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
          ),
        'winnerConfidenceLevel?': type('number').describe(
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'winnerFound?': type('boolean').describe(
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
        ),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          experimentId: 'string',
        }),
      )
      .output(ExperimentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          experimentId: 'string',
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was created. This field is read-only.'),
          'description?': type('string').describe('Notes about this experiment.'),
          'editableInGaUi?': type('boolean').describe(
            'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
          ),
          'endTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
          ),
          'equalWeighting?': type('boolean').describe(
            'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
          ),
          'id?': type('string').describe(
            'Experiment ID. Required for patch and update. Disallowed for create.',
          ),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this experiment belongs. This field is read-only.',
          ),
          'kind?': type('string').describe(
            'Resource type for an Analytics experiment. This field is read-only.',
          ),
          'minimumExperimentLengthInDays?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'name?': type('string').describe(
            'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
          ),
          'objectiveMetric?': type('string').describe(
            'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
          ),
          'optimizationType?': type('string').describe(
            'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
          ),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            ),
            'type?': type('string').describe(
              'Value is "analytics#profile". This field is read-only.',
            ),
          }).describe(
            'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          ),
          'reasonExperimentEnded?': type('string').describe(
            'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
          ),
          'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
            'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'selfLink?': type('string').describe(
            'Link for this experiment. This field is read-only.',
          ),
          'servingFramework?': type('string').describe(
            'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
          ),
          'snippet?': type('string').describe(
            'The snippet of code to include on the control page(s). This field is read-only.',
          ),
          'startTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
          ),
          'status?': type('string').describe(
            'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
          ),
          'trafficCoverage?': type('number').describe(
            'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was last modified. This field is read-only.'),
          'variations?': type(
            type({
              'name?': type('string').describe(
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'status?': type('string').describe(
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'url?': type('string').describe(
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
              ),
              'weight?': type('number').describe(
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
              ),
              'won?': type('boolean').describe(
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
              ),
            }),
          )
            .array()
            .describe(
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            ),
          'winnerConfidenceLevel?': type('number').describe(
            'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'winnerFound?': type('boolean').describe(
            'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
          ),
        }),
      )
      .output(ExperimentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          experimentId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          experimentId: 'string',
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was created. This field is read-only.'),
          'description?': type('string').describe('Notes about this experiment.'),
          'editableInGaUi?': type('boolean').describe(
            'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
          ),
          'endTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
          ),
          'equalWeighting?': type('boolean').describe(
            'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
          ),
          'id?': type('string').describe(
            'Experiment ID. Required for patch and update. Disallowed for create.',
          ),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this experiment belongs. This field is read-only.',
          ),
          'kind?': type('string').describe(
            'Resource type for an Analytics experiment. This field is read-only.',
          ),
          'minimumExperimentLengthInDays?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'name?': type('string').describe(
            'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
          ),
          'objectiveMetric?': type('string').describe(
            'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
          ),
          'optimizationType?': type('string').describe(
            'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
          ),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            ),
            'type?': type('string').describe(
              'Value is "analytics#profile". This field is read-only.',
            ),
          }).describe(
            'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          ),
          'reasonExperimentEnded?': type('string').describe(
            'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
          ),
          'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
            'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'selfLink?': type('string').describe(
            'Link for this experiment. This field is read-only.',
          ),
          'servingFramework?': type('string').describe(
            'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
          ),
          'snippet?': type('string').describe(
            'The snippet of code to include on the control page(s). This field is read-only.',
          ),
          'startTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
          ),
          'status?': type('string').describe(
            'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
          ),
          'trafficCoverage?': type('number').describe(
            'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was last modified. This field is read-only.'),
          'variations?': type(
            type({
              'name?': type('string').describe(
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'status?': type('string').describe(
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'url?': type('string').describe(
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
              ),
              'weight?': type('number').describe(
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
              ),
              'won?': type('boolean').describe(
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
              ),
            }),
          )
            .array()
            .describe(
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            ),
          'winnerConfidenceLevel?': type('number').describe(
            'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'winnerFound?': type('boolean').describe(
            'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
          ),
        }),
      )
      .output(ExperimentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(GoalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        'active?': type('boolean').describe('Determines whether this goal is active.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was created.'),
        'eventDetails?': type({
          'eventConditions?': type(
            type({
              'comparisonType?': type('string').describe(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              ),
              'comparisonValue?': type('string').describe('Value used for this comparison.'),
              'expression?': type('string').describe('Expression used for this match.'),
              'matchType?': type('string').describe(
                'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              ),
              'type?': type('string').describe(
                'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              ),
            }),
          )
            .array()
            .describe('List of event conditions.'),
          'useEventValue?': type('boolean').describe(
            'Determines if the event value should be used as the value for this goal.',
          ),
        }).describe('Details for the goal of the type EVENT.'),
        'id?': type('string').describe('Goal ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this goal belongs.',
        ),
        'kind?': type('string').describe('Resource type for an Analytics goal.'),
        'name?': type('string').describe('Goal name.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this goal belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#profile".'),
        }).describe(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
        'selfLink?': type('string').describe('Link for this goal.'),
        'type?': type('string').describe(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was last modified.'),
        'urlDestinationDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          ),
          'firstStepRequired?': type('boolean').describe(
            'Determines if the first step in this goal is required.',
          ),
          'matchType?': type('string').describe(
            'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          ),
          'steps?': type(
            type({
              'name?': type('string').describe('Step name.'),
              'number?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Step number.'),
              'url?': type('string').describe('URL for this step.'),
            }),
          )
            .array()
            .describe('List of steps configured for this goal funnel.'),
          'url?': type('string').describe('URL for this goal.'),
        }).describe('Details for the goal of the type URL_DESTINATION.'),
        'value?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Goal value.'),
        'visitNumPagesDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
        'visitTimeOnSiteDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
      }),
    )
    .output(GoalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        goalId: 'string',
      }),
    )
    .output(GoalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        goalId: 'string',
        'active?': type('boolean').describe('Determines whether this goal is active.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was created.'),
        'eventDetails?': type({
          'eventConditions?': type(
            type({
              'comparisonType?': type('string').describe(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              ),
              'comparisonValue?': type('string').describe('Value used for this comparison.'),
              'expression?': type('string').describe('Expression used for this match.'),
              'matchType?': type('string').describe(
                'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              ),
              'type?': type('string').describe(
                'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              ),
            }),
          )
            .array()
            .describe('List of event conditions.'),
          'useEventValue?': type('boolean').describe(
            'Determines if the event value should be used as the value for this goal.',
          ),
        }).describe('Details for the goal of the type EVENT.'),
        'id?': type('string').describe('Goal ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this goal belongs.',
        ),
        'kind?': type('string').describe('Resource type for an Analytics goal.'),
        'name?': type('string').describe('Goal name.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this goal belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#profile".'),
        }).describe(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
        'selfLink?': type('string').describe('Link for this goal.'),
        'type?': type('string').describe(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was last modified.'),
        'urlDestinationDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          ),
          'firstStepRequired?': type('boolean').describe(
            'Determines if the first step in this goal is required.',
          ),
          'matchType?': type('string').describe(
            'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          ),
          'steps?': type(
            type({
              'name?': type('string').describe('Step name.'),
              'number?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Step number.'),
              'url?': type('string').describe('URL for this step.'),
            }),
          )
            .array()
            .describe('List of steps configured for this goal funnel.'),
          'url?': type('string').describe('URL for this goal.'),
        }).describe('Details for the goal of the type URL_DESTINATION.'),
        'value?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Goal value.'),
        'visitNumPagesDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
        'visitTimeOnSiteDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
      }),
    )
    .output(GoalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          goalId: 'string',
          'active?': type('boolean').describe('Determines whether this goal is active.'),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this goal was created.'),
          'eventDetails?': type({
            'eventConditions?': type(
              type({
                'comparisonType?': type('string').describe(
                  'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                ),
                'comparisonValue?': type('string').describe('Value used for this comparison.'),
                'expression?': type('string').describe('Expression used for this match.'),
                'matchType?': type('string').describe(
                  'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                ),
                'type?': type('string').describe(
                  'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                ),
              }),
            )
              .array()
              .describe('List of event conditions.'),
            'useEventValue?': type('boolean').describe(
              'Determines if the event value should be used as the value for this goal.',
            ),
          }).describe('Details for the goal of the type EVENT.'),
          'id?': type('string').describe('Goal ID.'),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this goal belongs.',
          ),
          'kind?': type('string').describe('Resource type for an Analytics goal.'),
          'name?': type('string').describe('Goal name.'),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the view (profile) to which this goal belongs.',
            ),
            'type?': type('string').describe('Value is "analytics#profile".'),
          }).describe(
            'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          ),
          'selfLink?': type('string').describe('Link for this goal.'),
          'type?': type('string').describe(
            'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this goal was last modified.'),
          'urlDestinationDetails?': type({
            'caseSensitive?': type('boolean').describe(
              'Determines if the goal URL must exactly match the capitalization of visited URLs.',
            ),
            'firstStepRequired?': type('boolean').describe(
              'Determines if the first step in this goal is required.',
            ),
            'matchType?': type('string').describe(
              'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
            ),
            'steps?': type(
              type({
                'name?': type('string').describe('Step name.'),
                'number?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Step number.'),
                'url?': type('string').describe('URL for this step.'),
              }),
            )
              .array()
              .describe('List of steps configured for this goal funnel.'),
            'url?': type('string').describe('URL for this goal.'),
          }).describe('Details for the goal of the type URL_DESTINATION.'),
          'value?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Goal value.'),
          'visitNumPagesDetails?': type({
            'comparisonType?': type('string').describe(
              'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
            ),
            'comparisonValue?': type('string').describe('Value used for this comparison.'),
          }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
          'visitTimeOnSiteDetails?': type({
            'comparisonType?': type('string').describe(
              'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
            ),
            'comparisonValue?': type('string').describe('Value used for this comparison.'),
          }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
        }),
      )
      .output(GoalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'max-results?': 'number.integer',
          'start-index?': 'number.integer >= 1',
        }),
      )
      .output(ProfileFilterLinksSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'filterRef?': FilterRefSchema.describe('Filter for this link.'),
          'id?': type('string').describe('Profile filter link ID.'),
          'kind?': type('string').describe('Resource type for Analytics filter.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          ),
          'selfLink?': type('string').describe('Link for this profile filter link.'),
        }),
      )
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
        }),
      )
      .output(ProfileFilterLinkSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
          'filterRef?': FilterRefSchema.describe('Filter for this link.'),
          'id?': type('string').describe('Profile filter link ID.'),
          'kind?': type('string').describe('Resource type for Analytics filter.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          ),
          'selfLink?': type('string').describe('Link for this profile filter link.'),
        }),
      )
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          linkId: 'string',
          'filterRef?': FilterRefSchema.describe('Filter for this link.'),
          'id?': type('string').describe('Profile filter link ID.'),
          'kind?': type('string').describe('Resource type for Analytics filter.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          ),
          'selfLink?': type('string').describe('Link for this profile filter link.'),
        }),
      )
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'max-results?': 'number.integer',
          'start-index?': 'number.integer >= 1',
        }),
      )
      .output(UnsampledReportsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          'cloudStorageDownloadDetails?': type({
            'bucketId?': type('string').describe('Id of the bucket the file object is stored in.'),
            'objectId?': type('string').describe(
              'Id of the file object containing the report data.',
            ),
          }).describe('Download details for a file stored in Google Cloud Storage.'),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this unsampled report was created.'),
          'dimensions?': type('string').describe('The dimensions for the unsampled report.'),
          'downloadType?': type('string').describe(
            'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
          ),
          'driveDownloadDetails?': type({
            'documentId?': type('string').describe(
              'Id of the document/file containing the report data.',
            ),
          }).describe('Download details for a file stored in Google Drive.'),
          'end-date?': type('string').describe('The end date for the unsampled report.'),
          'filters?': type('string').describe('The filters for the unsampled report.'),
          'id?': type('string').describe('Unsampled report ID.'),
          'kind?': type('string').describe('Resource type for an Analytics unsampled report.'),
          'metrics?': type('string').describe('The metrics for the unsampled report.'),
          'segment?': type('string').describe('The segment for the unsampled report.'),
          'selfLink?': type('string').describe('Link for this unsampled report.'),
          'start-date?': type('string').describe('The start date for the unsampled report.'),
          'status?': type('string').describe(
            'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
          ),
          'title?': type('string').describe('Title of the unsampled report.'),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this unsampled report was last modified.'),
        }),
      )
      .output(UnsampledReportSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          unsampledReportId: 'string',
        }),
      )
      .output(UnsampledReportSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          profileId: 'string',
          unsampledReportId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
        'type?': 'string',
      }),
    )
    .output(RemarketingAudiencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        webPropertyId: 'string',
        'audienceDefinition?': type({
          'includeConditions?': IncludeConditionsSchema.describe(
            'Defines the conditions to include users to the audience.',
          ),
        }).describe(
          'The simple audience definition that will cause a user to be added to an audience.',
        ),
        'audienceType?': type('string').describe(
          'The type of audience, either SIMPLE or STATE_BASED.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this remarketing audience was created.'),
        'description?': type('string').describe('The description of this remarketing audience.'),
        'id?': type('string').describe('Remarketing Audience ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this remarketing audience belongs.',
        ),
        'kind?': type('string').describe('Collection type.'),
        'linkedAdAccounts?': type(LinkedForeignAccountSchema)
          .array()
          .describe(
            'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
          ),
        'linkedViews?': type('string[]').describe(
          'The views (profiles) that this remarketing audience is linked to.',
        ),
        'name?': type('string').describe('The name of this remarketing audience.'),
        'stateBasedAudienceDefinition?': type({
          'excludeConditions?': type({
            'exclusionDuration?': type('string').describe(
              'Whether to make the exclusion TEMPORARY or PERMANENT.',
            ),
            'segment?': type('string').describe(
              'The segment condition that will cause a user to be removed from an audience.',
            ),
          }).describe('Defines the conditions to exclude users from the audience.'),
          'includeConditions?': IncludeConditionsSchema.describe(
            'Defines the conditions to include users to the audience.',
          ),
        }).describe(
          'A state based audience definition that will cause a user to be added or removed from an audience.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this remarketing audience was last modified.'),
      }),
    )
    .output(RemarketingAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          remarketingAudienceId: 'string',
        }),
      )
      .output(RemarketingAudienceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          remarketingAudienceId: 'string',
          'audienceDefinition?': type({
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'The simple audience definition that will cause a user to be added to an audience.',
          ),
          'audienceType?': type('string').describe(
            'The type of audience, either SIMPLE or STATE_BASED.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was created.'),
          'description?': type('string').describe('The description of this remarketing audience.'),
          'id?': type('string').describe('Remarketing Audience ID.'),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this remarketing audience belongs.',
          ),
          'kind?': type('string').describe('Collection type.'),
          'linkedAdAccounts?': type(LinkedForeignAccountSchema)
            .array()
            .describe(
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            ),
          'linkedViews?': type('string[]').describe(
            'The views (profiles) that this remarketing audience is linked to.',
          ),
          'name?': type('string').describe('The name of this remarketing audience.'),
          'stateBasedAudienceDefinition?': type({
            'excludeConditions?': type({
              'exclusionDuration?': type('string').describe(
                'Whether to make the exclusion TEMPORARY or PERMANENT.',
              ),
              'segment?': type('string').describe(
                'The segment condition that will cause a user to be removed from an audience.',
              ),
            }).describe('Defines the conditions to exclude users from the audience.'),
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'A state based audience definition that will cause a user to be added or removed from an audience.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was last modified.'),
        }),
      )
      .output(RemarketingAudienceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          remarketingAudienceId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        type({
          'alt?': "'json'",
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'userIp?': 'string',
          accountId: 'string',
          webPropertyId: 'string',
          remarketingAudienceId: 'string',
          'audienceDefinition?': type({
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'The simple audience definition that will cause a user to be added to an audience.',
          ),
          'audienceType?': type('string').describe(
            'The type of audience, either SIMPLE or STATE_BASED.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was created.'),
          'description?': type('string').describe('The description of this remarketing audience.'),
          'id?': type('string').describe('Remarketing Audience ID.'),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this remarketing audience belongs.',
          ),
          'kind?': type('string').describe('Collection type.'),
          'linkedAdAccounts?': type(LinkedForeignAccountSchema)
            .array()
            .describe(
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            ),
          'linkedViews?': type('string[]').describe(
            'The views (profiles) that this remarketing audience is linked to.',
          ),
          'name?': type('string').describe('The name of this remarketing audience.'),
          'stateBasedAudienceDefinition?': type({
            'excludeConditions?': type({
              'exclusionDuration?': type('string').describe(
                'Whether to make the exclusion TEMPORARY or PERMANENT.',
              ),
              'segment?': type('string').describe(
                'The segment condition that will cause a user to be removed from an audience.',
              ),
            }).describe('Defines the conditions to exclude users from the audience.'),
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'A state based audience definition that will cause a user to be added or removed from an audience.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was last modified.'),
        }),
      )
      .output(RemarketingAudienceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementClientIdHashClientId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'clientId?': 'string',
        'kind?': 'string',
        'webPropertyId?': 'string',
      }),
    )
    .output(HashClientIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementSegments: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': 'number.integer',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(SegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
