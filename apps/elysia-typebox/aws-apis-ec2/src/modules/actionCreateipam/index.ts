import { Elysia, t } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateipamModel } from './model'

export const actionCreateipam = new Elysia()
  .model({
    AddIpamOperatingRegion: AddIpamOperatingRegionSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamModel.GET_CreateIpamQuery,
    headers: ActionCreateipamModel.GET_CreateIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IPAM. Amazon VPC IP Address Manager (IPAM) is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_CreateIpam',
    },
  })
  .post('/#Action=CreateIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamModel.POST_CreateIpamQuery,
    headers: ActionCreateipamModel.POST_CreateIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IPAM. Amazon VPC IP Address Manager (IPAM) is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html">Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_CreateIpam',
    },
  })
