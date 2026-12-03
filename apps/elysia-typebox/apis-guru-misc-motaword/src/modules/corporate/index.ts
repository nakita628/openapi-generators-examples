import { Elysia } from 'elysia'
import {
  AddressSchema,
  BillingAddressSchema,
  CorporateAccountSchema,
  HrefSchema,
  LanguagePairSchema,
  LinksMetaSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  PermissionSchema,
  PermissionListSchema,
  ProfileSurveySchema,
  SocialMediaSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserLinksSchema,
  UserListSchema,
  UserUpdateContentSchema,
} from '../../components/schemas'
import { CorporateModel } from './model'

export const corporate = new Elysia()
  .model({
    Address: AddressSchema,
    BillingAddress: BillingAddressSchema,
    CorporateAccount: CorporateAccountSchema,
    Href: HrefSchema,
    LanguagePair: LanguagePairSchema,
    LinksMeta: LinksMetaSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    Permission: PermissionSchema,
    PermissionList: PermissionListSchema,
    ProfileSurvey: ProfileSurveySchema,
    SocialMedia: SocialMediaSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserGroupList: UserGroupListSchema,
    UserLinks: UserLinksSchema,
    UserList: UserListSchema,
    UserUpdateContent: UserUpdateContentSchema,
  })
  .get('/corporate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CorporateAccount' },
    detail: {
      tags: ['Corporate'],
      summary: 'View your corporate account',
      description: 'View the details of the corporate account that your user account belongs to.',
      operationId: 'getCorporate',
    },
  })
  .get('/corporate/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PermissionList' },
    detail: {
      tags: ['Corporate'],
      summary: 'View available permissions',
      description:
        'View a list of available permissions for your corporate account. They are used when assigning permissions to your corporate users.',
      operationId: 'getAvailableCorporatePermissions',
    },
  })
  .get('/corporate/user-groups', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserGroupList' },
    detail: {
      tags: ['Corporate'],
      summary: 'View user groups',
      description:
        'View a list of user groups under my corporate account. User groups are a part of our RBAC implementation and can be used to configure complex permission scenarios.',
      operationId: 'getCorporateUserGroups',
    },
  })
  .post('/corporate/user-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserGroup',
    response: { 200: 'UserGroup' },
    detail: {
      tags: ['Corporate'],
      summary: 'Create or update a corporate user group',
      description: 'Create or update a corporate user group',
      operationId: 'saveCorporateUserGroup',
    },
  })
  .get('/corporate/users', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserList' },
    detail: {
      tags: ['Corporate'],
      summary: 'View users',
      description:
        'View a list of users under your corporate account. This endpoint will only return information if your user account is permitted to view corporate account users, configured by your administrator.',
      operationId: 'getCorporateUsers',
    },
  })
  .post('/corporate/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserUpdateContent',
    response: { 200: 'User' },
    detail: {
      tags: ['Corporate'],
      summary: 'Create or update a user',
      description:
        'Create or update a user under your corporate account. This endpoint requires permissions for corporate user management, configured by your administrator.',
      operationId: 'saveCorporateUser',
    },
  })
