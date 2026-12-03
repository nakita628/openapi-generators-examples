import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateverifiedaccessinstanceModel } from './model'

export const actionCreateverifiedaccessinstance = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessinstanceModel.GET_CreateVerifiedAccessInstanceQuery,
    headers: ActionCreateverifiedaccessinstanceModel.GET_CreateVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
      operationId: 'GET_CreateVerifiedAccessInstance',
    },
  })
  .post('/#Action=CreateVerifiedAccessInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessinstanceModel.POST_CreateVerifiedAccessInstanceQuery,
    headers: ActionCreateverifiedaccessinstanceModel.POST_CreateVerifiedAccessInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
      operationId: 'POST_CreateVerifiedAccessInstance',
    },
  })
