import { Elysia, t } from 'elysia'
import {
  BlobSchema,
  BooleanSchema,
  EbsInstanceBlockDeviceSpecificationSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  StringSchema,
  VolumeIdSchema,
} from '../../components/schemas'
import { ActionModifyinstanceattributeModel } from './model'

export const actionModifyinstanceattribute = new Elysia()
  .model({
    Blob: BlobSchema,
    Boolean: BooleanSchema,
    EbsInstanceBlockDeviceSpecification: EbsInstanceBlockDeviceSpecificationSchema,
    InstanceBlockDeviceMappingSpecification: InstanceBlockDeviceMappingSpecificationSchema,
    String: StringSchema,
    VolumeId: VolumeIdSchema,
  })
  .get('/#Action=ModifyInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceattributeModel.GET_ModifyInstanceAttributeQuery,
    headers: ActionModifyinstanceattributeModel.GET_ModifyInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_ModifyInstanceAttribute',
    },
  })
  .post('/#Action=ModifyInstanceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceattributeModel.POST_ModifyInstanceAttributeQuery,
    headers: ActionModifyinstanceattributeModel.POST_ModifyInstanceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_ModifyInstanceAttribute',
    },
  })
