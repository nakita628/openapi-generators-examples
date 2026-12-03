import { Elysia, t } from 'elysia'
import {
  ArchitectureValuesSchema,
  BooleanSchema,
  DiskImageSchema,
  DiskImageDetailSchema,
  DiskImageFormatSchema,
  ImportManifestUrlSchema,
  InstanceTypeSchema,
  IntegerSchema,
  LongSchema,
  PlacementSchema,
  PlacementGroupIdSchema,
  PlacementGroupNameSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupNameSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  SubnetIdSchema,
  TenancySchema,
  UserDataSchema,
  VolumeDetailSchema,
} from '../../components/schemas'
import { ActionImportinstanceModel } from './model'

export const actionImportinstance = new Elysia()
  .model({
    ArchitectureValues: ArchitectureValuesSchema,
    Boolean: BooleanSchema,
    DiskImage: DiskImageSchema,
    DiskImageDetail: DiskImageDetailSchema,
    DiskImageFormat: DiskImageFormatSchema,
    ImportManifestUrl: ImportManifestUrlSchema,
    InstanceType: InstanceTypeSchema,
    Integer: IntegerSchema,
    Long: LongSchema,
    Placement: PlacementSchema,
    PlacementGroupId: PlacementGroupIdSchema,
    PlacementGroupName: PlacementGroupNameSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SecurityGroupIdStringList: SecurityGroupIdStringListSchema,
    SecurityGroupName: SecurityGroupNameSchema,
    SecurityGroupStringList: SecurityGroupStringListSchema,
    ShutdownBehavior: ShutdownBehaviorSchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
    Tenancy: TenancySchema,
    UserData: UserDataSchema,
    VolumeDetail: VolumeDetailSchema,
  })
  .get('/#Action=ImportInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportinstanceModel.GET_ImportInstanceQuery,
    headers: ActionImportinstanceModel.GET_ImportInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'GET_ImportInstance',
    },
  })
  .post('/#Action=ImportInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportinstanceModel.POST_ImportInstanceQuery,
    headers: ActionImportinstanceModel.POST_ImportInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'POST_ImportInstance',
    },
  })
