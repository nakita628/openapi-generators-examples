import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateverifiedaccessgroupModel } from './model'

export const actionCreateverifiedaccessgroup = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessgroupModel.GET_CreateVerifiedAccessGroupQuery,
    headers: ActionCreateverifiedaccessgroupModel.GET_CreateVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "An Amazon Web Services Verified Access group is a collection of Amazon Web Services Verified Access endpoints who's associated applications have similar security requirements. Each instance within an Amazon Web Services Verified Access group shares an Amazon Web Services Verified Access policy. For example, you can group all Amazon Web Services Verified Access instances associated with “sales” applications together and use one common Amazon Web Services Verified Access policy.",
      operationId: 'GET_CreateVerifiedAccessGroup',
    },
  })
  .post('/#Action=CreateVerifiedAccessGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessgroupModel.POST_CreateVerifiedAccessGroupQuery,
    headers: ActionCreateverifiedaccessgroupModel.POST_CreateVerifiedAccessGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "An Amazon Web Services Verified Access group is a collection of Amazon Web Services Verified Access endpoints who's associated applications have similar security requirements. Each instance within an Amazon Web Services Verified Access group shares an Amazon Web Services Verified Access policy. For example, you can group all Amazon Web Services Verified Access instances associated with “sales” applications together and use one common Amazon Web Services Verified Access policy.",
      operationId: 'POST_CreateVerifiedAccessGroup',
    },
  })
