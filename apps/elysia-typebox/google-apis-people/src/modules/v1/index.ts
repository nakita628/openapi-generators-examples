import { Elysia } from 'elysia'
import {
  AddressSchema,
  AgeRangeTypeSchema,
  BatchCreateContactsRequestSchema,
  BatchCreateContactsResponseSchema,
  BatchDeleteContactsRequestSchema,
  BatchGetContactGroupsResponseSchema,
  BatchUpdateContactsRequestSchema,
  BatchUpdateContactsResponseSchema,
  BiographySchema,
  BirthdaySchema,
  BraggingRightsSchema,
  CalendarUrlSchema,
  ClientDataSchema,
  ContactGroupSchema,
  ContactGroupMembershipSchema,
  ContactGroupMetadataSchema,
  ContactGroupResponseSchema,
  ContactToCreateSchema,
  CoverPhotoSchema,
  CreateContactGroupRequestSchema,
  DateSchema,
  DomainMembershipSchema,
  EmailAddressSchema,
  EmptySchema,
  EventSchema,
  ExternalIdSchema,
  FieldMetadataSchema,
  FileAsSchema,
  GenderSchema,
  GetPeopleResponseSchema,
  GroupClientDataSchema,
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
  ModifyContactGroupMembersRequestSchema,
  ModifyContactGroupMembersResponseSchema,
  NameSchema,
  NicknameSchema,
  OccupationSchema,
  OrganizationSchema,
  PersonSchema,
  PersonMetadataSchema,
  PersonResponseSchema,
  PhoneNumberSchema,
  PhotoSchema,
  ProfileMetadataSchema,
  RelationSchema,
  RelationshipInterestSchema,
  RelationshipStatusSchema,
  ResidenceSchema,
  SearchDirectoryPeopleResponseSchema,
  SearchResponseSchema,
  SearchResultSchema,
  SipAddressSchema,
  SkillSchema,
  SourceSchema,
  StatusSchema,
  TaglineSchema,
  UpdateContactGroupRequestSchema,
  UrlSchema,
  UserDefinedSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Address: AddressSchema,
    AgeRangeType: AgeRangeTypeSchema,
    BatchCreateContactsRequest: BatchCreateContactsRequestSchema,
    BatchCreateContactsResponse: BatchCreateContactsResponseSchema,
    BatchDeleteContactsRequest: BatchDeleteContactsRequestSchema,
    BatchGetContactGroupsResponse: BatchGetContactGroupsResponseSchema,
    BatchUpdateContactsRequest: BatchUpdateContactsRequestSchema,
    BatchUpdateContactsResponse: BatchUpdateContactsResponseSchema,
    Biography: BiographySchema,
    Birthday: BirthdaySchema,
    BraggingRights: BraggingRightsSchema,
    CalendarUrl: CalendarUrlSchema,
    ClientData: ClientDataSchema,
    ContactGroup: ContactGroupSchema,
    ContactGroupMembership: ContactGroupMembershipSchema,
    ContactGroupMetadata: ContactGroupMetadataSchema,
    ContactGroupResponse: ContactGroupResponseSchema,
    ContactToCreate: ContactToCreateSchema,
    CoverPhoto: CoverPhotoSchema,
    CreateContactGroupRequest: CreateContactGroupRequestSchema,
    Date: DateSchema,
    DomainMembership: DomainMembershipSchema,
    EmailAddress: EmailAddressSchema,
    Empty: EmptySchema,
    Event: EventSchema,
    ExternalId: ExternalIdSchema,
    FieldMetadata: FieldMetadataSchema,
    FileAs: FileAsSchema,
    Gender: GenderSchema,
    GetPeopleResponse: GetPeopleResponseSchema,
    GroupClientData: GroupClientDataSchema,
    ImClient: ImClientSchema,
    Interest: InterestSchema,
    ListConnectionsResponse: ListConnectionsResponseSchema,
    ListContactGroupsResponse: ListContactGroupsResponseSchema,
    ListDirectoryPeopleResponse: ListDirectoryPeopleResponseSchema,
    ListOtherContactsResponse: ListOtherContactsResponseSchema,
    Locale: LocaleSchema,
    Location: LocationSchema,
    Membership: MembershipSchema,
    MiscKeyword: MiscKeywordSchema,
    ModifyContactGroupMembersRequest: ModifyContactGroupMembersRequestSchema,
    ModifyContactGroupMembersResponse: ModifyContactGroupMembersResponseSchema,
    Name: NameSchema,
    Nickname: NicknameSchema,
    Occupation: OccupationSchema,
    Organization: OrganizationSchema,
    Person: PersonSchema,
    PersonMetadata: PersonMetadataSchema,
    PersonResponse: PersonResponseSchema,
    PhoneNumber: PhoneNumberSchema,
    Photo: PhotoSchema,
    ProfileMetadata: ProfileMetadataSchema,
    Relation: RelationSchema,
    RelationshipInterest: RelationshipInterestSchema,
    RelationshipStatus: RelationshipStatusSchema,
    Residence: ResidenceSchema,
    SearchDirectoryPeopleResponse: SearchDirectoryPeopleResponseSchema,
    SearchResponse: SearchResponseSchema,
    SearchResult: SearchResultSchema,
    SipAddress: SipAddressSchema,
    Skill: SkillSchema,
    Source: SourceSchema,
    Status: StatusSchema,
    Tagline: TaglineSchema,
    UpdateContactGroupRequest: UpdateContactGroupRequestSchema,
    Url: UrlSchema,
    UserDefined: UserDefinedSchema,
  })
  .get('/v1/contactGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peopleContactGroupsListQuery,
    response: { 200: 'ListContactGroupsResponse' },
    detail: {
      tags: ['contactGroups'],
      description:
        'List all contact groups owned by the authenticated user. Members of the contact groups are not populated.',
      operationId: 'people.contactGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
      ],
    },
  })
  .post('/v1/contactGroups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.peopleContactGroupsCreateQuery,
    body: 'CreateContactGroupRequest',
    response: { 200: 'ContactGroup' },
    detail: {
      tags: ['contactGroups'],
      description:
        'Create a new contact group owned by the authenticated user. Created contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .get('/v1/contactGroups:batchGet', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peopleContactGroupsBatchGetQuery,
    response: { 200: 'BatchGetContactGroupsResponse' },
    detail: {
      tags: ['contactGroups'],
      description:
        'Get a list of contact groups owned by the authenticated user by specifying a list of contact group resource names.',
      operationId: 'people.contactGroups.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
      ],
    },
  })
  .get('/v1/otherContacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peopleOtherContactsListQuery,
    response: { 200: 'ListOtherContactsResponse' },
    detail: {
      tags: ['otherContacts'],
      description:
        'List all "Other contacts", that is contacts that are not in a contact group. "Other contacts" are typically auto created contacts from interactions. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s other contacts that have changed](/people/v1/other-contacts#list_the_users_other_contacts_that_have_changed).',
      operationId: 'people.otherContacts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.other.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.other.readonly'],
        },
      ],
    },
  })
  .get('/v1/otherContacts:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peopleOtherContactsSearchQuery,
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['otherContacts'],
      description:
        "Provides a list of contacts in the authenticated user's other contacts that matches the search query. The query matches on a contact's `names`, `emailAddresses`, and `phoneNumbers` fields that are from the OTHER_CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/other-contacts#search_the_users_other_contacts",
      operationId: 'people.otherContacts.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.other.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.other.readonly'],
        },
      ],
    },
  })
  .post('/v1/people:batchCreateContacts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleBatchCreateContactsQuery,
    body: 'BatchCreateContactsRequest',
    response: { 200: 'BatchCreateContactsResponse' },
    detail: {
      tags: ['people'],
      description:
        'Create a batch of new contacts and return the PersonResponses for the newly Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchCreateContacts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .post('/v1/people:batchDeleteContacts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleBatchDeleteContactsQuery,
    body: 'BatchDeleteContactsRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['people'],
      description:
        'Delete a batch of contacts. Any non-contact data will not be deleted. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchDeleteContacts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .get('/v1/people:batchGet', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleGetBatchGetQuery,
    response: { 200: 'GetPeopleResponse' },
    detail: {
      tags: ['people'],
      description:
        "Provides information about a list of specific people by specifying a list of requested resource names. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      operationId: 'people.people.getBatchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.addresses.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.addresses.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.birthday.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.birthday.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.emails.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.emails.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.gender.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.gender.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.organization.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.organization.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.phonenumbers.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.phonenumbers.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.profile'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.profile'],
        },
      ],
    },
  })
  .post('/v1/people:batchUpdateContacts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleBatchUpdateContactsQuery,
    body: 'BatchUpdateContactsRequest',
    response: { 200: 'BatchUpdateContactsResponse' },
    detail: {
      tags: ['people'],
      description:
        'Update a batch of contacts and return a map of resource names to PersonResponses for the updated contacts. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchUpdateContacts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .post('/v1/people:createContact', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleCreateContactQuery,
    body: 'Person',
    response: { 200: 'Person' },
    detail: {
      tags: ['people'],
      description:
        'Create a new contact and return the person resource for that contact. The request returns a 400 error if more than one field is specified on a field that is a singleton for contact sources: * biographies * birthdays * genders * names Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.createContact',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .get('/v1/people:listDirectoryPeople', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleListDirectoryPeopleQuery,
    response: { 200: 'ListDirectoryPeopleResponse' },
    detail: {
      tags: ['people'],
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the directory people that have changed](/people/v1/directory#list_the_directory_people_that_have_changed).",
      operationId: 'people.people.listDirectoryPeople',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
      ],
    },
  })
  .get('/v1/people:searchContacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleSearchContactsQuery,
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['people'],
      description:
        "Provides a list of contacts in the authenticated user's grouped contacts that matches the search query. The query matches on a contact's `names`, `nickNames`, `emailAddresses`, `phoneNumbers`, and `organizations` fields that are from the CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/contacts#search_the_users_contacts",
      operationId: 'people.people.searchContacts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
      ],
    },
  })
  .get('/v1/people:searchDirectoryPeople', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.peoplePeopleSearchDirectoryPeopleQuery,
    response: { 200: 'SearchDirectoryPeopleResponse' },
    detail: {
      tags: ['people'],
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory that match the search query.",
      operationId: 'people.people.searchDirectoryPeople',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
      ],
    },
  })
  .get('/v1/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.peoplePeopleGetParams,
    query: V1Model.peoplePeopleGetQuery,
    response: { 200: 'Person' },
    detail: {
      tags: ['people'],
      description:
        "Provides information about a person by specifying a resource name. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      operationId: 'people.people.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.addresses.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.addresses.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.birthday.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.birthday.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.emails.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.emails.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.gender.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.gender.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.organization.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.organization.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/user.phonenumbers.read'],
          Oauth2c: ['https://www.googleapis.com/auth/user.phonenumbers.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.profile'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.profile'],
        },
      ],
    },
  })
  .put('/v1/:resourceName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.peopleContactGroupsUpdateParams,
    query: V1Model.peopleContactGroupsUpdateQuery,
    body: 'UpdateContactGroupRequest',
    response: { 200: 'ContactGroup' },
    detail: {
      tags: ['contactGroups'],
      description:
        'Update the name of an existing contact group owned by the authenticated user. Updated contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .delete('/v1/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.peopleContactGroupsDeleteParams,
    query: V1Model.peopleContactGroupsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['contactGroups'],
      description:
        'Delete an existing contact group owned by the authenticated user by specifying a contact group resource name. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
  .get('/v1/:resourceName/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.peoplePeopleConnectionsListParams,
    query: V1Model.peoplePeopleConnectionsListQuery,
    response: { 200: 'ListConnectionsResponse' },
    detail: {
      tags: ['people'],
      description:
        'Provides a list of the authenticated user\'s contacts. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s contacts that have changed](/people/v1/contacts#list_the_users_contacts_that_have_changed).',
      operationId: 'people.people.connections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.readonly'],
        },
      ],
    },
  })
  .post('/v1/:resourceName/members:modify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.peopleContactGroupsMembersModifyParams,
    query: V1Model.peopleContactGroupsMembersModifyQuery,
    body: 'ModifyContactGroupMembersRequest',
    response: { 200: 'ModifyContactGroupMembersResponse' },
    detail: {
      tags: ['contactGroups'],
      description:
        'Modify the members of a contact group owned by the authenticated user. The only system contact groups that can have members added are `contactGroups/myContacts` and `contactGroups/starred`. Other system contact groups are deprecated and can only have contacts removed.',
      operationId: 'people.contactGroups.members.modify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
    },
  })
