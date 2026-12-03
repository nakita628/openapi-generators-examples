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
import { RootModel } from './model'

export const root = new Elysia()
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
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: RootModel.getEndpointsResponse200, default: 'Error' },
    detail: {
      tags: ['Static'],
      summary: 'Available endpoints',
      description:
        'The root endpoint will provide you with an OpenAPI definition of MotaWord API.\n',
      operationId: 'getEndpoints',
    },
  })
  .get('/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.getUserParams,
    response: { 200: 'User', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Get user information, including client or vendor specific info.',
      operationId: 'getUser',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
  .post('/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateUserParams,
    body: 'UserUpdateContent',
    response: { 200: 'User', 404: 'Error' },
    detail: { tags: ['User'], operationId: 'updateUser' },
  })
