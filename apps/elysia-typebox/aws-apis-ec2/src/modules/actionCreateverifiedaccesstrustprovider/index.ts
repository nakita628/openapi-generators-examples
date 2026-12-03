import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateverifiedaccesstrustproviderModel } from './model'

export const actionCreateverifiedaccesstrustprovider = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccesstrustproviderModel.GET_CreateVerifiedAccessTrustProviderQuery,
    headers:
      ActionCreateverifiedaccesstrustproviderModel.GET_CreateVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      operationId: 'GET_CreateVerifiedAccessTrustProvider',
    },
  })
  .post('/#Action=CreateVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccesstrustproviderModel.POST_CreateVerifiedAccessTrustProviderQuery,
    headers:
      ActionCreateverifiedaccesstrustproviderModel.POST_CreateVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      operationId: 'POST_CreateVerifiedAccessTrustProvider',
    },
  })
