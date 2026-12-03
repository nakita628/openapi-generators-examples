import { Elysia, t } from 'elysia'
import {
  BlockDeviceEbsDeleteOnTerminationSchema,
  BlockDeviceEbsEncryptedSchema,
  BlockDeviceEbsIopsSchema,
  BlockDeviceEbsThroughputSchema,
  BlockDeviceEbsVolumeSizeSchema,
  BlockDeviceEbsVolumeTypeSchema,
  BlockDeviceMappingSchema,
  EbsSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataHttpPutResponseHopLimitSchema,
  InstanceMetadataHttpTokensStateSchema,
  MonitoringEnabledSchema,
  NoDeviceSchema,
  XmlStringMaxLen255Schema,
} from '../../components/schemas'
import { ActionCreatelaunchconfigurationModel } from './model'

export const actionCreatelaunchconfiguration = new Elysia()
  .model({
    BlockDeviceEbsDeleteOnTermination: BlockDeviceEbsDeleteOnTerminationSchema,
    BlockDeviceEbsEncrypted: BlockDeviceEbsEncryptedSchema,
    BlockDeviceEbsIops: BlockDeviceEbsIopsSchema,
    BlockDeviceEbsThroughput: BlockDeviceEbsThroughputSchema,
    BlockDeviceEbsVolumeSize: BlockDeviceEbsVolumeSizeSchema,
    BlockDeviceEbsVolumeType: BlockDeviceEbsVolumeTypeSchema,
    BlockDeviceMapping: BlockDeviceMappingSchema,
    Ebs: EbsSchema,
    InstanceMetadataEndpointState: InstanceMetadataEndpointStateSchema,
    InstanceMetadataHttpPutResponseHopLimit: InstanceMetadataHttpPutResponseHopLimitSchema,
    InstanceMetadataHttpTokensState: InstanceMetadataHttpTokensStateSchema,
    MonitoringEnabled: MonitoringEnabledSchema,
    NoDevice: NoDeviceSchema,
    XmlStringMaxLen255: XmlStringMaxLen255Schema,
  })
  .get('/#Action=CreateLaunchConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelaunchconfigurationModel.GET_CreateLaunchConfigurationQuery,
    headers: ActionCreatelaunchconfigurationModel.GET_CreateLaunchConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a launch configuration.</p> <p>If you exceed your maximum limit of launch configurations, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchConfiguration.html">Launch configurations</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group using either a launch template or a launch configuration. We strongly recommend that you do not use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling or Amazon EC2. For information about using launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
      operationId: 'GET_CreateLaunchConfiguration',
    },
  })
  .post('/#Action=CreateLaunchConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelaunchconfigurationModel.POST_CreateLaunchConfigurationQuery,
    headers: ActionCreatelaunchconfigurationModel.POST_CreateLaunchConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a launch configuration.</p> <p>If you exceed your maximum limit of launch configurations, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchConfiguration.html">Launch configurations</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group using either a launch template or a launch configuration. We strongly recommend that you do not use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling or Amazon EC2. For information about using launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
      operationId: 'POST_CreateLaunchConfiguration',
    },
  })
