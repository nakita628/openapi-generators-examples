import { Elysia } from 'elysia'
import {
  AddressSchema,
  AvailableVendorsFilterSchema,
  BillingAddressSchema,
  EmailSchema,
  ErrorSchema,
  FilterVendorRequestSchema,
  HrefSchema,
  LanguagePairSchema,
  LinksMetaSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  ProfileSurveySchema,
  SocialMediaSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserListSchema,
  VendorTagSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Address: AddressSchema,
    AvailableVendorsFilter: AvailableVendorsFilterSchema,
    BillingAddress: BillingAddressSchema,
    Email: EmailSchema,
    Error: ErrorSchema,
    FilterVendorRequest: FilterVendorRequestSchema,
    Href: HrefSchema,
    LanguagePair: LanguagePairSchema,
    LinksMeta: LinksMetaSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    ProfileSurvey: ProfileSurveySchema,
    SocialMedia: SocialMediaSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserLinks: UserLinksSchema,
    UserList: UserListSchema,
    VendorTag: VendorTagSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: 'UserList' },
    detail: {
      tags: ['User'],
      summary: 'Get a list of platform users',
      description: 'Get a list of platform users',
      operationId: 'getUsers',
    },
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.createUserQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['User'],
      summary: 'Create a new user',
      description: 'Create a new platform user',
      operationId: 'createUser',
    },
  })
  .post('/users/available-vendors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getAvailableVendorsQuery,
    body: 'AvailableVendorsFilter',
    response: { 200: 'UserList' },
    detail: {
      tags: ['Vendor'],
      summary: 'Get a list of vendors available for the criteria given',
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getAvailableVendors',
    },
  })
  .post('/users/filter', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getFilteredVendorsQuery,
    body: 'FilterVendorRequest',
    response: { 200: 'UserList' },
    detail: {
      tags: ['User'],
      summary: 'Filter vendors based on provided parameters',
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getFilteredVendors',
    },
  })
  .post('/users/send-password-reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Email',
    response: { 200: 'OperationStatus', 400: 'Error' },
    detail: {
      tags: ['User'],
      summary: "Sends password reset email to the user's registered email address",
      operationId: 'sendPasswordReminder',
    },
  })
  .get('/users/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getAllVendorTagsResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Returns all vendor tags for vendors filter',
      description: 'Returns all vendor tags for vendors filter',
      operationId: 'getAllVendorTags',
    },
  })
