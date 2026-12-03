import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetrafficmirrorfilterModel } from './model'

export const actionCreatetrafficmirrorfilter = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTrafficMirrorFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorfilterModel.GET_CreateTrafficMirrorFilterQuery,
    headers: ActionCreatetrafficmirrorfilterModel.GET_CreateTrafficMirrorFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror filter.</p> <p>A Traffic Mirror filter is a set of rules that defines the traffic to mirror.</p> <p>By default, no traffic is mirrored. To mirror traffic, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorFilterRule.htm">CreateTrafficMirrorFilterRule</a> to add Traffic Mirror rules to the filter. The rules you add define what traffic gets mirrored. You can also use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyTrafficMirrorFilterNetworkServices.html">ModifyTrafficMirrorFilterNetworkServices</a> to mirror supported network services.</p>',
      operationId: 'GET_CreateTrafficMirrorFilter',
    },
  })
  .post('/#Action=CreateTrafficMirrorFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorfilterModel.POST_CreateTrafficMirrorFilterQuery,
    headers: ActionCreatetrafficmirrorfilterModel.POST_CreateTrafficMirrorFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror filter.</p> <p>A Traffic Mirror filter is a set of rules that defines the traffic to mirror.</p> <p>By default, no traffic is mirrored. To mirror traffic, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorFilterRule.htm">CreateTrafficMirrorFilterRule</a> to add Traffic Mirror rules to the filter. The rules you add define what traffic gets mirrored. You can also use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyTrafficMirrorFilterNetworkServices.html">ModifyTrafficMirrorFilterNetworkServices</a> to mirror supported network services.</p>',
      operationId: 'POST_CreateTrafficMirrorFilter',
    },
  })
