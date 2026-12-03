import { Elysia, t } from 'elysia'
import {
  LoadPermissionListRequestSchema,
  LoadPermissionRequestSchema,
  PermissionGroupSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyfpgaimageattributeModel } from './model'

export const actionModifyfpgaimageattribute = new Elysia()
  .model({
    LoadPermissionListRequest: LoadPermissionListRequestSchema,
    LoadPermissionRequest: LoadPermissionRequestSchema,
    PermissionGroup: PermissionGroupSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyfpgaimageattributeModel.GET_ModifyFpgaImageAttributeQuery,
    headers: ActionModifyfpgaimageattributeModel.GET_ModifyFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
      operationId: 'GET_ModifyFpgaImageAttribute',
    },
  })
  .post('/#Action=ModifyFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyfpgaimageattributeModel.POST_ModifyFpgaImageAttributeQuery,
    headers: ActionModifyfpgaimageattributeModel.POST_ModifyFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
      operationId: 'POST_ModifyFpgaImageAttribute',
    },
  })
