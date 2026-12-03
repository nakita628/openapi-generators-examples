import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BatchCreateContactsRequestSchema,
  BatchCreateContactsResponseSchema,
  BatchDeleteContactsRequestSchema,
  BatchGetContactGroupsResponseSchema,
  BatchUpdateContactsRequestSchema,
  BatchUpdateContactsResponseSchema,
  ContactGroupSchema,
  CopyOtherContactToMyContactsGroupRequestSchema,
  CreateContactGroupRequestSchema,
  DeleteContactPhotoResponseSchema,
  EmptySchema,
  GetPeopleResponseSchema,
  ListConnectionsResponseSchema,
  ListContactGroupsResponseSchema,
  ListDirectoryPeopleResponseSchema,
  ListOtherContactsResponseSchema,
  ModifyContactGroupMembersRequestSchema,
  ModifyContactGroupMembersResponseSchema,
  PersonSchema,
  SearchDirectoryPeopleResponseSchema,
  SearchResponseSchema,
  UpdateContactGroupRequestSchema,
  UpdateContactPhotoRequestSchema,
  UpdateContactPhotoResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/contactGroups',
    describeRoute({
      description:
        'List all contact groups owned by the authenticated user. Members of the contact groups are not populated.',
      operationId: 'people.contactGroups.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListContactGroupsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['contactGroups'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupFields: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/contactGroups',
    describeRoute({
      description:
        'Create a new contact group owned by the authenticated user. Created contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['contactGroups'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreateContactGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/contactGroups:batchGet',
    describeRoute({
      description:
        'Get a list of contact groups owned by the authenticated user by specifying a list of contact group resource names.',
      operationId: 'people.contactGroups.batchGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BatchGetContactGroupsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['contactGroups'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupFields: z.string().exactOptional(),
        maxMembers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/otherContacts',
    describeRoute({
      description:
        'List all "Other contacts", that is contacts that are not in a contact group. "Other contacts" are typically auto created contacts from interactions. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s other contacts that have changed](/people/v1/other-contacts#list_the_users_other_contacts_that_have_changed).',
      operationId: 'people.otherContacts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOtherContactsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.other.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.other.readonly'],
        },
      ],
      tags: ['otherContacts'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        requestSyncToken: z.stringbool().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/otherContacts:search',
    describeRoute({
      description:
        "Provides a list of contacts in the authenticated user's other contacts that matches the search query. The query matches on a contact's `names`, `emailAddresses`, and `phoneNumbers` fields that are from the OTHER_CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/other-contacts#search_the_users_other_contacts",
      operationId: 'people.otherContacts.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.other.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.other.readonly'],
        },
      ],
      tags: ['otherContacts'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/people:batchCreateContacts',
    describeRoute({
      description:
        'Create a batch of new contacts and return the PersonResponses for the newly Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchCreateContacts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchCreateContactsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchCreateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/people:batchDeleteContacts',
    describeRoute({
      description:
        'Delete a batch of contacts. Any non-contact data will not be deleted. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchDeleteContacts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchDeleteContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/people:batchGet',
    describeRoute({
      description:
        "Provides information about a list of specific people by specifying a list of requested resource names. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      operationId: 'people.people.getBatchGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetPeopleResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        resourceNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/people:batchUpdateContacts',
    describeRoute({
      description:
        'Update a batch of contacts and return a map of resource names to PersonResponses for the updated contacts. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.batchUpdateContacts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchUpdateContactsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchUpdateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/people:createContact',
    describeRoute({
      description:
        'Create a new contact and return the person resource for that contact. The request returns a 400 error if more than one field is specified on a field that is a singleton for contact sources: * biographies * birthdays * genders * names Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.createContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', PersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/people:listDirectoryPeople',
    describeRoute({
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the directory people that have changed](/people/v1/directory#list_the_directory_people_that_have_changed).",
      operationId: 'people.people.listDirectoryPeople',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDirectoryPeopleResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mergeSources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        requestSyncToken: z.stringbool().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/people:searchContacts',
    describeRoute({
      description:
        "Provides a list of contacts in the authenticated user's grouped contacts that matches the search query. The query matches on a contact's `names`, `nickNames`, `emailAddresses`, `phoneNumbers`, and `organizations` fields that are from the CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/contacts#search_the_users_contacts",
      operationId: 'people.people.searchContacts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/people:searchDirectoryPeople',
    describeRoute({
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory that match the search query.",
      operationId: 'people.people.searchDirectoryPeople',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SearchDirectoryPeopleResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/directory.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/directory.readonly'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mergeSources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:resourceName',
    describeRoute({
      description:
        "Provides information about a person by specifying a resource name. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      operationId: 'people.people.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:resourceName',
    describeRoute({
      description:
        'Update the name of an existing contact group owned by the authenticated user. Updated contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['contactGroups'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UpdateContactGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:resourceName',
    describeRoute({
      description:
        'Delete an existing contact group owned by the authenticated user by specifying a contact group resource name. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.contactGroups.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['contactGroups'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        deleteContacts: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:resourceName/connections',
    describeRoute({
      description:
        'Provides a list of the authenticated user\'s contacts. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s contacts that have changed](/people/v1/contacts#list_the_users_contacts_that_have_changed).',
      operationId: 'people.people.connections.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListConnectionsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        requestSyncToken: z.stringbool().exactOptional(),
        sortOrder: z
          .enum([
            'LAST_MODIFIED_ASCENDING',
            'LAST_MODIFIED_DESCENDING',
            'FIRST_NAME_ASCENDING',
            'LAST_NAME_ASCENDING',
          ])
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:resourceName/members:modify',
    describeRoute({
      description:
        'Modify the members of a contact group owned by the authenticated user. The only system contact groups that can have members added are `contactGroups/myContacts` and `contactGroups/starred`. Other system contact groups are deprecated and can only have contacts removed.',
      operationId: 'people.contactGroups.members.modify',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ModifyContactGroupMembersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['contactGroups'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ModifyContactGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:resourceName:copyOtherContactToMyContactsGroup',
    describeRoute({
      description:
        'Copies an "Other contact" to a new contact in the user\'s "myContacts" group Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.otherContacts.copyOtherContactToMyContactsGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts.other.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts.other.readonly'],
        },
      ],
      tags: ['otherContacts'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CopyOtherContactToMyContactsGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:resourceName:deleteContact',
    describeRoute({
      description:
        'Delete a contact person. Any non-contact data will not be deleted. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.deleteContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:resourceName:deleteContactPhoto',
    describeRoute({
      description:
        "Delete a contact's photo. Mutate requests for the same user should be done sequentially to avoid // lock contention.",
      operationId: 'people.people.deleteContactPhoto',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteContactPhotoResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:resourceName:updateContact',
    describeRoute({
      description:
        'Update contact data for an existing contact person. Any non-contact data will not be modified. Any non-contact data in the person to update will be ignored. All fields specified in the `update_mask` will be replaced. The server returns a 400 error if `person.metadata.sources` is not specified for the contact to be updated or if there is no contact source. The server returns a 400 error with reason `"failedPrecondition"` if `person.metadata.sources.etag` is different than the contact\'s etag, which indicates the contact has changed since its data was read. Clients should get the latest person and merge their updates into the latest person. The server returns a 400 error if `memberships` are being updated and there are no contact group memberships specified on the person. The server returns a 400 error if more than one field is specified on a field that is a singleton for contact sources: * biographies * birthdays * genders * names Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      operationId: 'people.people.updateContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          )
          .exactOptional(),
        updatePersonFields: z.string().exactOptional(),
      }),
    ),
    validator('json', PersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:resourceName:updateContactPhoto',
    describeRoute({
      description:
        "Update a contact's photo. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.",
      operationId: 'people.people.updateContactPhoto',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UpdateContactPhotoResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/contacts'],
          Oauth2c: ['https://www.googleapis.com/auth/contacts'],
        },
      ],
      tags: ['people'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UpdateContactPhotoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
