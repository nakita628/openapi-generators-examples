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
} from '../../components/schemas'
import { CorporatesModel } from './model'

export const corporates = new Elysia()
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
  })
  .get('/corporates/all', () => { throw new Error('Not implemented') }, {
    response: { 200: CorporatesModel.getCorporatesListResponse200 },
    detail: {
      tags: ['Corporate'],
      summary: 'Get a list of corporate accounts',
      description: 'Get a list of corporate accounts',
      operationId: 'getCorporatesList',
    },
  })
  .get('/corporates/:corporateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporatesModel.getCorporateByIdParams,
    response: { 200: 'CorporateAccount' },
    detail: {
      tags: ['Corporate'],
      summary: 'Get details of this corporate account',
      description: 'Get details of this corporate account',
      operationId: 'getCorporateById',
    },
  })
  .get('/corporates/:corporateId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporatesModel.getAvailableCorporatePermissionsByIdParams,
    response: { 200: 'PermissionList' },
    detail: {
      tags: ['Corporate'],
      summary:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      description:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      operationId: 'getAvailableCorporatePermissionsById',
    },
  })
  .get('/corporates/:corporateId/user-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporatesModel.getCorporateUserGroupsByIdParams,
    response: { 200: 'UserGroupList' },
    detail: {
      tags: ['Corporate'],
      summary: 'Get a list of user groups for this corporate account',
      description: 'Get a list of user groups for this corporate account',
      operationId: 'getCorporateUserGroupsById',
    },
  })
  .post('/corporates/:corporateId/user-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporatesModel.saveCorporateUserGroupByIdParams,
    body: 'UserGroup',
    response: { 200: 'UserGroup' },
    detail: {
      tags: ['Corporate'],
      summary: 'Create or update a corporate user group for this corporate account',
      description: 'Create or update a corporate user group for this corporate account',
      operationId: 'saveCorporateUserGroupById',
    },
  })
  .get('/corporates/:corporateId/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporatesModel.getCorporateUsersByIdParams,
    response: { 200: 'UserList' },
    detail: {
      tags: ['Corporate'],
      summary: 'Get a list of users for this corporate account',
      description: 'Get a list of users for this corporate account',
      operationId: 'getCorporateUsersById',
    },
  })
