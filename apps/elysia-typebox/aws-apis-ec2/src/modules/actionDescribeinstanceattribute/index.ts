import { Elysia, t } from 'elysia'
import { ActionDescribeinstanceattributeModel } from './model'

export const actionDescribeinstanceattribute = new Elysia()
  .get('/#Action=DescribeInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceattributeModel.GET_DescribeInstanceAttributeQuery,
    headers: ActionDescribeinstanceattributeModel.GET_DescribeInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Valid attribute values are: <code>instanceType</code> | <code>kernel</code> | <code>ramdisk</code> | <code>userData</code> | <code>disableApiTermination</code> | <code>instanceInitiatedShutdownBehavior</code> | <code>rootDeviceName</code> | <code>blockDeviceMapping</code> | <code>productCodes</code> | <code>sourceDestCheck</code> | <code>groupSet</code> | <code>ebsOptimized</code> | <code>sriovNetSupport</code> ',
      operationId: 'GET_DescribeInstanceAttribute',
    },
  })
  .post('/#Action=DescribeInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceattributeModel.POST_DescribeInstanceAttributeQuery,
    headers: ActionDescribeinstanceattributeModel.POST_DescribeInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Valid attribute values are: <code>instanceType</code> | <code>kernel</code> | <code>ramdisk</code> | <code>userData</code> | <code>disableApiTermination</code> | <code>instanceInitiatedShutdownBehavior</code> | <code>rootDeviceName</code> | <code>blockDeviceMapping</code> | <code>productCodes</code> | <code>sourceDestCheck</code> | <code>groupSet</code> | <code>ebsOptimized</code> | <code>sriovNetSupport</code> ',
      operationId: 'POST_DescribeInstanceAttribute',
    },
  })
