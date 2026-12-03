import { Elysia, t } from 'elysia'
import {
  LaunchPermissionSchema,
  LaunchPermissionListSchema,
  PermissionGroupSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyimageattributeModel } from './model'

export const actionModifyimageattribute = new Elysia()
  .model({
    LaunchPermission: LaunchPermissionSchema,
    LaunchPermissionList: LaunchPermissionListSchema,
    PermissionGroup: PermissionGroupSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyimageattributeModel.GET_ModifyImageAttributeQuery,
    headers: ActionModifyimageattributeModel.GET_ModifyImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      operationId: 'GET_ModifyImageAttribute',
    },
  })
  .post('/#Action=ModifyImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyimageattributeModel.POST_ModifyImageAttributeQuery,
    headers: ActionModifyimageattributeModel.POST_ModifyImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      operationId: 'POST_ModifyImageAttribute',
    },
  })
