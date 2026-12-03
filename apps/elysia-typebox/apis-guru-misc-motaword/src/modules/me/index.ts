import { Elysia } from 'elysia'
import {
  AddressSchema,
  BillingAddressSchema,
  ErrorSchema,
  HrefSchema,
  LanguagePairSchema,
  LinksMetaSchema,
  ProfileSurveySchema,
  SocialMediaSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserUpdateContentSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    Address: AddressSchema,
    BillingAddress: BillingAddressSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    LanguagePair: LanguagePairSchema,
    LinksMeta: LinksMetaSchema,
    ProfileSurvey: ProfileSurveySchema,
    SocialMedia: SocialMediaSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserLinks: UserLinksSchema,
    UserUpdateContent: UserUpdateContentSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'View your account info',
      description:
        'Get your user information, including client, corporate account and vendor account information.',
      operationId: 'getMe',
    },
  })
  .post('/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserUpdateContent',
    response: { 200: 'User', 400: 'Error', 404: 'Error' },
    detail: { tags: ['User'], summary: 'Update your account info', operationId: 'updateMe' },
  })
