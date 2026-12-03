import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ImageIdSchema,
  IntegerSchema,
  Ipv6AddressSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  NetworkInterfaceIdSchema,
  PlacementGroupNameSchema,
  PrivateIpAddressConfigSetSchema,
  RamdiskIdSchema,
  ScheduledInstancesBlockDeviceMappingSchema,
  ScheduledInstancesBlockDeviceMappingSetSchema,
  ScheduledInstancesEbsSchema,
  ScheduledInstancesIamInstanceProfileSchema,
  ScheduledInstancesIpv6AddressSchema,
  ScheduledInstancesIpv6AddressListSchema,
  ScheduledInstancesMonitoringSchema,
  ScheduledInstancesNetworkInterfaceSchema,
  ScheduledInstancesNetworkInterfaceSetSchema,
  ScheduledInstancesPlacementSchema,
  ScheduledInstancesPrivateIpAddressConfigSchema,
  ScheduledInstancesSecurityGroupIdSetSchema,
  SecurityGroupIdSchema,
  SnapshotIdSchema,
  StringSchema,
  SubnetIdSchema,
} from '../../components/schemas'
import { ActionRunscheduledinstancesModel } from './model'

export const actionRunscheduledinstances = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ImageId: ImageIdSchema,
    Integer: IntegerSchema,
    Ipv6Address: Ipv6AddressSchema,
    KernelId: KernelIdSchema,
    KeyPairName: KeyPairNameSchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    PlacementGroupName: PlacementGroupNameSchema,
    PrivateIpAddressConfigSet: PrivateIpAddressConfigSetSchema,
    RamdiskId: RamdiskIdSchema,
    ScheduledInstancesBlockDeviceMapping: ScheduledInstancesBlockDeviceMappingSchema,
    ScheduledInstancesBlockDeviceMappingSet: ScheduledInstancesBlockDeviceMappingSetSchema,
    ScheduledInstancesEbs: ScheduledInstancesEbsSchema,
    ScheduledInstancesIamInstanceProfile: ScheduledInstancesIamInstanceProfileSchema,
    ScheduledInstancesIpv6Address: ScheduledInstancesIpv6AddressSchema,
    ScheduledInstancesIpv6AddressList: ScheduledInstancesIpv6AddressListSchema,
    ScheduledInstancesMonitoring: ScheduledInstancesMonitoringSchema,
    ScheduledInstancesNetworkInterface: ScheduledInstancesNetworkInterfaceSchema,
    ScheduledInstancesNetworkInterfaceSet: ScheduledInstancesNetworkInterfaceSetSchema,
    ScheduledInstancesPlacement: ScheduledInstancesPlacementSchema,
    ScheduledInstancesPrivateIpAddressConfig: ScheduledInstancesPrivateIpAddressConfigSchema,
    ScheduledInstancesSecurityGroupIdSet: ScheduledInstancesSecurityGroupIdSetSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SnapshotId: SnapshotIdSchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
  })
  .get('/#Action=RunScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRunscheduledinstancesModel.GET_RunScheduledInstancesQuery,
    headers: ActionRunscheduledinstancesModel.GET_RunScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_RunScheduledInstances',
    },
  })
  .post('/#Action=RunScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRunscheduledinstancesModel.POST_RunScheduledInstancesQuery,
    headers: ActionRunscheduledinstancesModel.POST_RunScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_RunScheduledInstances',
    },
  })
