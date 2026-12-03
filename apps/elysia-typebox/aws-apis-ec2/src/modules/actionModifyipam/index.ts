import { Elysia, t } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyipamModel } from './model'

export const actionModifyipam = new Elysia()
  .model({
    AddIpamOperatingRegion: AddIpamOperatingRegionSchema,
    RemoveIpamOperatingRegion: RemoveIpamOperatingRegionSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamModel.GET_ModifyIpamQuery,
    headers: ActionModifyipamModel.GET_ModifyIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modify the configurations of an IPAM. ',
      operationId: 'GET_ModifyIpam',
    },
  })
  .post('/#Action=ModifyIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamModel.POST_ModifyIpamQuery,
    headers: ActionModifyipamModel.POST_ModifyIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modify the configurations of an IPAM. ',
      operationId: 'POST_ModifyIpam',
    },
  })
