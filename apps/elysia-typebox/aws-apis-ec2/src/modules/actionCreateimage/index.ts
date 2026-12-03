import { Elysia, t } from 'elysia'
import {
  BlockDeviceMappingSchema,
  BooleanSchema,
  EbsBlockDeviceSchema,
  IntegerSchema,
  ResourceTypeSchema,
  SnapshotIdSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  VolumeTypeSchema,
} from '../../components/schemas'
import { ActionCreateimageModel } from './model'

export const actionCreateimage = new Elysia()
  .model({
    BlockDeviceMapping: BlockDeviceMappingSchema,
    Boolean: BooleanSchema,
    EbsBlockDevice: EbsBlockDeviceSchema,
    Integer: IntegerSchema,
    ResourceType: ResourceTypeSchema,
    SnapshotId: SnapshotIdSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    VolumeType: VolumeTypeSchema,
  })
  .get('/#Action=CreateImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateimageModel.GET_CreateImageQuery,
    headers: ActionCreateimageModel.GET_CreateImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or stopped.</p> <p>By default, when Amazon EC2 creates the new AMI, it reboots the instance so that it can take snapshots of the attached volumes while data is at rest, in order to ensure a consistent state. You can set the <code>NoReboot</code> parameter to <code>true</code> in the API request, or use the <code>--no-reboot</code> option in the CLI to prevent Amazon EC2 from shutting down and rebooting the instance.</p> <important> <p>If you choose to bypass the shutdown and reboot process by setting the <code>NoReboot</code> parameter to <code>true</code> in the API request, or by using the <code>--no-reboot</code> option in the CLI, we can\'t guarantee the file system integrity of the created image.</p> </important> <p>If you customized your instance with instance store volumes or Amazon EBS volumes in addition to the root device volume, the new AMI contains block device mapping information for those volumes. When you launch an instance from this new AMI, the instance automatically launches with those additional volumes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Create an Amazon EBS-backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateImage',
    },
  })
  .post('/#Action=CreateImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateimageModel.POST_CreateImageQuery,
    headers: ActionCreateimageModel.POST_CreateImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or stopped.</p> <p>By default, when Amazon EC2 creates the new AMI, it reboots the instance so that it can take snapshots of the attached volumes while data is at rest, in order to ensure a consistent state. You can set the <code>NoReboot</code> parameter to <code>true</code> in the API request, or use the <code>--no-reboot</code> option in the CLI to prevent Amazon EC2 from shutting down and rebooting the instance.</p> <important> <p>If you choose to bypass the shutdown and reboot process by setting the <code>NoReboot</code> parameter to <code>true</code> in the API request, or by using the <code>--no-reboot</code> option in the CLI, we can\'t guarantee the file system integrity of the created image.</p> </important> <p>If you customized your instance with instance store volumes or Amazon EBS volumes in addition to the root device volume, the new AMI contains block device mapping information for those volumes. When you launch an instance from this new AMI, the instance automatically launches with those additional volumes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Create an Amazon EBS-backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateImage',
    },
  })
