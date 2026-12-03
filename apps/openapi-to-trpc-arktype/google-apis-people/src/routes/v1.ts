import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AgeRangeTypeSchema,
  BatchCreateContactsResponseSchema,
  BatchGetContactGroupsResponseSchema,
  BatchUpdateContactsResponseSchema,
  BiographySchema,
  BirthdaySchema,
  BraggingRightsSchema,
  CalendarUrlSchema,
  ClientDataSchema,
  ContactGroupSchema,
  ContactToCreateSchema,
  CoverPhotoSchema,
  DeleteContactPhotoResponseSchema,
  EmailAddressSchema,
  EmptySchema,
  EventSchema,
  ExternalIdSchema,
  FileAsSchema,
  GenderSchema,
  GetPeopleResponseSchema,
  ImClientSchema,
  InterestSchema,
  ListConnectionsResponseSchema,
  ListContactGroupsResponseSchema,
  ListDirectoryPeopleResponseSchema,
  ListOtherContactsResponseSchema,
  LocaleSchema,
  LocationSchema,
  MembershipSchema,
  MiscKeywordSchema,
  ModifyContactGroupMembersResponseSchema,
  NameSchema,
  NicknameSchema,
  OccupationSchema,
  OrganizationSchema,
  PersonMetadataSchema,
  PersonSchema,
  PhoneNumberSchema,
  PhotoSchema,
  RelationSchema,
  RelationshipInterestSchema,
  RelationshipStatusSchema,
  ResidenceSchema,
  SearchDirectoryPeopleResponseSchema,
  SearchResponseSchema,
  SipAddressSchema,
  SkillSchema,
  TaglineSchema,
  UpdateContactPhotoResponseSchema,
  UrlSchema,
  UserDefinedSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ContactGroups: t.procedure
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
        'groupFields?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'syncToken?': 'string',
      }),
    )
    .output(ListContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContactGroups: t.procedure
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
        'contactGroup?': ContactGroupSchema.describe('Required. The contact group to create.'),
        'readGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
        ),
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContactGroupsBatchGet: t.procedure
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
        'groupFields?': 'string',
        'maxMembers?': 'number.integer',
        'resourceNames?': 'string[]',
      }),
    )
    .output(BatchGetContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContacts: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
        'requestSyncToken?': 'boolean',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
        'syncToken?': 'string',
      }),
    )
    .output(ListOtherContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContactsSearch: t.procedure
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
        'pageSize?': 'number.integer',
        'query?': 'string',
        'readMask?': 'string',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchCreateContacts: t.procedure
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
        'contacts?': type(ContactToCreateSchema)
          .array()
          .describe(
            'Required. The contact to create. Allows up to 200 contacts in a single request.',
          ),
        'readMask?': type('string').describe(
          'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(BatchCreateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchDeleteContacts: t.procedure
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
        'resourceNames?': type('string[]').describe(
          "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleBatchGet: t.procedure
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
        'personFields?': 'string',
        'requestMask.includeField?': 'string',
        'resourceNames?': 'string[]',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
      }),
    )
    .output(GetPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchUpdateContacts: t.procedure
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
        'contacts?': type({ '[string]': PersonSchema }).describe(
          'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
        ),
        'readMask?': type('string').describe(
          'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
        'updateMask?': type('string').describe(
          'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
        ),
      }),
    )
    .output(BatchUpdateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleCreateContact: t.procedure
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
        'personFields?': 'string',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
        'addresses?': type(AddressSchema).array().describe("The person's street addresses."),
        'ageRange?': type(
          "'AGE_RANGE_UNSPECIFIED' | 'LESS_THAN_EIGHTEEN' | 'EIGHTEEN_TO_TWENTY' | 'TWENTY_ONE_OR_OLDER'",
        ).describe(
          "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
        ),
        'ageRanges?': type(AgeRangeTypeSchema)
          .array()
          .describe("Output only. The person's age ranges."),
        'biographies?': type(BiographySchema)
          .array()
          .describe("The person's biographies. This field is a singleton for contact sources."),
        'birthdays?': type(BirthdaySchema)
          .array()
          .describe("The person's birthdays. This field is a singleton for contact sources."),
        'braggingRights?': type(BraggingRightsSchema)
          .array()
          .describe("**DEPRECATED**: No data will be returned The person's bragging rights."),
        'calendarUrls?': type(CalendarUrlSchema).array().describe("The person's calendar URLs."),
        'clientData?': type(ClientDataSchema).array().describe("The person's client data."),
        'coverPhotos?': type(CoverPhotoSchema)
          .array()
          .describe("Output only. The person's cover photos."),
        'emailAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          ),
        'etag?': type('string').describe(
          'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
        ),
        'events?': type(EventSchema).array().describe("The person's events."),
        'externalIds?': type(ExternalIdSchema).array().describe("The person's external IDs."),
        'fileAses?': type(FileAsSchema).array().describe("The person's file-ases."),
        'genders?': type(GenderSchema)
          .array()
          .describe("The person's genders. This field is a singleton for contact sources."),
        'imClients?': type(ImClientSchema)
          .array()
          .describe("The person's instant messaging clients."),
        'interests?': type(InterestSchema).array().describe("The person's interests."),
        'locales?': type(LocaleSchema).array().describe("The person's locale preferences."),
        'locations?': type(LocationSchema).array().describe("The person's locations."),
        'memberships?': type(MembershipSchema).array().describe("The person's group memberships."),
        'metadata?': PersonMetadataSchema.describe('Output only. Metadata about the person.'),
        'miscKeywords?': type(MiscKeywordSchema)
          .array()
          .describe("The person's miscellaneous keywords."),
        'names?': type(NameSchema)
          .array()
          .describe("The person's names. This field is a singleton for contact sources."),
        'nicknames?': type(NicknameSchema).array().describe("The person's nicknames."),
        'occupations?': type(OccupationSchema).array().describe("The person's occupations."),
        'organizations?': type(OrganizationSchema)
          .array()
          .describe("The person's past or current organizations."),
        'phoneNumbers?': type(PhoneNumberSchema)
          .array()
          .describe(
            "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          ),
        'photos?': type(PhotoSchema).array().describe("Output only. The person's photos."),
        'relations?': type(RelationSchema).array().describe("The person's relations."),
        'relationshipInterests?': type(RelationshipInterestSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
          ),
        'relationshipStatuses?': type(RelationshipStatusSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
          ),
        'residences?': type(ResidenceSchema)
          .array()
          .describe(
            "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
          ),
        'resourceName?': type('string').describe(
          'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
        ),
        'sipAddresses?': type(SipAddressSchema).array().describe("The person's SIP addresses."),
        'skills?': type(SkillSchema).array().describe("The person's skills."),
        'taglines?': type(TaglineSchema)
          .array()
          .describe("Output only. **DEPRECATED**: No data will be returned The person's taglines."),
        'urls?': type(UrlSchema).array().describe("The person's associated URLs."),
        'userDefined?': type(UserDefinedSchema).array().describe("The person's user defined data."),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleListDirectoryPeople: t.procedure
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
        'mergeSources?': type(
          "'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT'",
        ).array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'readMask?': 'string',
        'requestSyncToken?': 'boolean',
        'sources?': type(
          "'DIRECTORY_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE'",
        ).array(),
        'syncToken?': 'string',
      }),
    )
    .output(ListDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchContacts: t.procedure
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
        'pageSize?': 'number.integer',
        'query?': 'string',
        'readMask?': 'string',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchDirectoryPeople: t.procedure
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
        'mergeSources?': type(
          "'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT'",
        ).array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
        'readMask?': 'string',
        'sources?': type(
          "'DIRECTORY_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE'",
        ).array(),
      }),
    )
    .output(SearchDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceName: t.procedure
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
        resourceName: 'string',
        'personFields?': 'string',
        'requestMask.includeField?': 'string',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ResourceName: t.procedure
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
        resourceName: 'string',
        'contactGroup?': ContactGroupSchema.describe('Required. The contact group to update.'),
        'readGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
        ),
        'updateGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
        ),
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceName: t.procedure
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
        resourceName: 'string',
        'deleteContacts?': 'boolean',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceNameConnections: t.procedure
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
        resourceName: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'personFields?': 'string',
        'requestMask.includeField?': 'string',
        'requestSyncToken?': 'boolean',
        'sortOrder?':
          "'LAST_MODIFIED_ASCENDING' | 'LAST_MODIFIED_DESCENDING' | 'FIRST_NAME_ASCENDING' | 'LAST_NAME_ASCENDING'",
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
        'syncToken?': 'string',
      }),
    )
    .output(ListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameMembersModify: t.procedure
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
        resourceName: 'string',
        'resourceNamesToAdd?': type('string[]').describe(
          'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
        ),
        'resourceNamesToRemove?': type('string[]').describe(
          'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
        ),
      }),
    )
    .output(ModifyContactGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameCopyOtherContactToMyContactsGroup: t.procedure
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
        resourceName: 'string',
        'copyMask?': type('string').describe(
          'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
        ),
        'readMask?': type('string').describe(
          'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContact: t.procedure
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
        resourceName: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContactPhoto: t.procedure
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
        resourceName: 'string',
        'personFields?': 'string',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
      }),
    )
    .output(DeleteContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContact: t.procedure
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
        resourceName: 'string',
        'personFields?': 'string',
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        ).array(),
        'updatePersonFields?': 'string',
        'addresses?': type(AddressSchema).array().describe("The person's street addresses."),
        'ageRange?': type(
          "'AGE_RANGE_UNSPECIFIED' | 'LESS_THAN_EIGHTEEN' | 'EIGHTEEN_TO_TWENTY' | 'TWENTY_ONE_OR_OLDER'",
        ).describe(
          "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
        ),
        'ageRanges?': type(AgeRangeTypeSchema)
          .array()
          .describe("Output only. The person's age ranges."),
        'biographies?': type(BiographySchema)
          .array()
          .describe("The person's biographies. This field is a singleton for contact sources."),
        'birthdays?': type(BirthdaySchema)
          .array()
          .describe("The person's birthdays. This field is a singleton for contact sources."),
        'braggingRights?': type(BraggingRightsSchema)
          .array()
          .describe("**DEPRECATED**: No data will be returned The person's bragging rights."),
        'calendarUrls?': type(CalendarUrlSchema).array().describe("The person's calendar URLs."),
        'clientData?': type(ClientDataSchema).array().describe("The person's client data."),
        'coverPhotos?': type(CoverPhotoSchema)
          .array()
          .describe("Output only. The person's cover photos."),
        'emailAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          ),
        'etag?': type('string').describe(
          'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
        ),
        'events?': type(EventSchema).array().describe("The person's events."),
        'externalIds?': type(ExternalIdSchema).array().describe("The person's external IDs."),
        'fileAses?': type(FileAsSchema).array().describe("The person's file-ases."),
        'genders?': type(GenderSchema)
          .array()
          .describe("The person's genders. This field is a singleton for contact sources."),
        'imClients?': type(ImClientSchema)
          .array()
          .describe("The person's instant messaging clients."),
        'interests?': type(InterestSchema).array().describe("The person's interests."),
        'locales?': type(LocaleSchema).array().describe("The person's locale preferences."),
        'locations?': type(LocationSchema).array().describe("The person's locations."),
        'memberships?': type(MembershipSchema).array().describe("The person's group memberships."),
        'metadata?': PersonMetadataSchema.describe('Output only. Metadata about the person.'),
        'miscKeywords?': type(MiscKeywordSchema)
          .array()
          .describe("The person's miscellaneous keywords."),
        'names?': type(NameSchema)
          .array()
          .describe("The person's names. This field is a singleton for contact sources."),
        'nicknames?': type(NicknameSchema).array().describe("The person's nicknames."),
        'occupations?': type(OccupationSchema).array().describe("The person's occupations."),
        'organizations?': type(OrganizationSchema)
          .array()
          .describe("The person's past or current organizations."),
        'phoneNumbers?': type(PhoneNumberSchema)
          .array()
          .describe(
            "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          ),
        'photos?': type(PhotoSchema).array().describe("Output only. The person's photos."),
        'relations?': type(RelationSchema).array().describe("The person's relations."),
        'relationshipInterests?': type(RelationshipInterestSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
          ),
        'relationshipStatuses?': type(RelationshipStatusSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
          ),
        'residences?': type(ResidenceSchema)
          .array()
          .describe(
            "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
          ),
        'sipAddresses?': type(SipAddressSchema).array().describe("The person's SIP addresses."),
        'skills?': type(SkillSchema).array().describe("The person's skills."),
        'taglines?': type(TaglineSchema)
          .array()
          .describe("Output only. **DEPRECATED**: No data will be returned The person's taglines."),
        'urls?': type(UrlSchema).array().describe("The person's associated URLs."),
        'userDefined?': type(UserDefinedSchema).array().describe("The person's user defined data."),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContactPhoto: t.procedure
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
        resourceName: 'string',
        'personFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'photoBytes?': type('string').describe('Required. Raw photo bytes'),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(UpdateContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
