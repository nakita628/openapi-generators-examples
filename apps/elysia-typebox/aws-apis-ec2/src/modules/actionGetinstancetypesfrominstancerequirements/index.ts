import { Elysia, t } from 'elysia'
import {
  AcceleratorCountRequestSchema,
  AcceleratorManufacturerSchema,
  AcceleratorManufacturerSetSchema,
  AcceleratorNameSchema,
  AcceleratorNameSetSchema,
  AcceleratorTotalMemoryMiBRequestSchema,
  AcceleratorTypeSchema,
  AcceleratorTypeSetSchema,
  AllowedInstanceTypeSchema,
  AllowedInstanceTypeSetSchema,
  BareMetalSchema,
  BaselineEbsBandwidthMbpsRequestSchema,
  BooleanSchema,
  BurstablePerformanceSchema,
  CpuManufacturerSchema,
  CpuManufacturerSetSchema,
  DoubleSchema,
  ExcludedInstanceTypeSchema,
  ExcludedInstanceTypeSetSchema,
  InstanceGenerationSchema,
  InstanceGenerationSetSchema,
  IntegerSchema,
  LocalStorageSchema,
  LocalStorageTypeSchema,
  LocalStorageTypeSetSchema,
  MemoryGiBPerVCpuRequestSchema,
  MemoryMiBRequestSchema,
  NetworkBandwidthGbpsRequestSchema,
  NetworkInterfaceCountRequestSchema,
  TotalLocalStorageGBRequestSchema,
  VCpuCountRangeRequestSchema,
} from '../../components/schemas'
import { ActionGetinstancetypesfrominstancerequirementsModel } from './model'

export const actionGetinstancetypesfrominstancerequirements = new Elysia()
  .model({
    AcceleratorCountRequest: AcceleratorCountRequestSchema,
    AcceleratorManufacturer: AcceleratorManufacturerSchema,
    AcceleratorManufacturerSet: AcceleratorManufacturerSetSchema,
    AcceleratorName: AcceleratorNameSchema,
    AcceleratorNameSet: AcceleratorNameSetSchema,
    AcceleratorTotalMemoryMiBRequest: AcceleratorTotalMemoryMiBRequestSchema,
    AcceleratorType: AcceleratorTypeSchema,
    AcceleratorTypeSet: AcceleratorTypeSetSchema,
    AllowedInstanceType: AllowedInstanceTypeSchema,
    AllowedInstanceTypeSet: AllowedInstanceTypeSetSchema,
    BareMetal: BareMetalSchema,
    BaselineEbsBandwidthMbpsRequest: BaselineEbsBandwidthMbpsRequestSchema,
    Boolean: BooleanSchema,
    BurstablePerformance: BurstablePerformanceSchema,
    CpuManufacturer: CpuManufacturerSchema,
    CpuManufacturerSet: CpuManufacturerSetSchema,
    Double: DoubleSchema,
    ExcludedInstanceType: ExcludedInstanceTypeSchema,
    ExcludedInstanceTypeSet: ExcludedInstanceTypeSetSchema,
    InstanceGeneration: InstanceGenerationSchema,
    InstanceGenerationSet: InstanceGenerationSetSchema,
    Integer: IntegerSchema,
    LocalStorage: LocalStorageSchema,
    LocalStorageType: LocalStorageTypeSchema,
    LocalStorageTypeSet: LocalStorageTypeSetSchema,
    MemoryGiBPerVCpuRequest: MemoryGiBPerVCpuRequestSchema,
    MemoryMiBRequest: MemoryMiBRequestSchema,
    NetworkBandwidthGbpsRequest: NetworkBandwidthGbpsRequestSchema,
    NetworkInterfaceCountRequest: NetworkInterfaceCountRequestSchema,
    TotalLocalStorageGBRequest: TotalLocalStorageGBRequestSchema,
    VCpuCountRangeRequest: VCpuCountRangeRequestSchema,
  })
  .get('/#Action=GetInstanceTypesFromInstanceRequirements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetinstancetypesfrominstancerequirementsModel.GET_GetInstanceTypesFromInstanceRequirementsQuery,
    headers:
      ActionGetinstancetypesfrominstancerequirementsModel.GET_GetInstanceTypesFromInstanceRequirementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of instance types with the specified instance attributes. You can use the response to preview the instance types without launching instances. Note that the response does not consider capacity.</p> <p>When you specify multiple parameters, you get instance types that satisfy all of the specified parameters. If you specify multiple values for a parameter, you get instance types that satisfy any of the specified values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html#spotfleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>, and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_GetInstanceTypesFromInstanceRequirements',
    },
  })
  .post('/#Action=GetInstanceTypesFromInstanceRequirements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetinstancetypesfrominstancerequirementsModel.POST_GetInstanceTypesFromInstanceRequirementsQuery,
    headers:
      ActionGetinstancetypesfrominstancerequirementsModel.POST_GetInstanceTypesFromInstanceRequirementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of instance types with the specified instance attributes. You can use the response to preview the instance types without launching instances. Note that the response does not consider capacity.</p> <p>When you specify multiple parameters, you get instance types that satisfy all of the specified parameters. If you specify multiple values for a parameter, you get instance types that satisfy any of the specified values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html#spotfleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>, and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_GetInstanceTypesFromInstanceRequirements',
    },
  })
