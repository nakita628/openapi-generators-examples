import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  BooleanSchema,
  ComplianceViolatorSchema,
  ComplianceViolatorMetadataSchema,
  ComplianceViolatorsSchema,
  DetailedInfoSchema,
  GetComplianceDetailRequestSchema,
  GetComplianceDetailResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  IssueInfoMapSchema,
  LengthBoundedStringSchema,
  PolicyComplianceDetailSchema,
  PolicyIdSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  TimeStampSchema,
  ViolationReasonSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetcompliancedetailModel } from './model'

export const xAmzTargetAwsfms20180101Getcompliancedetail = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    Boolean: BooleanSchema,
    ComplianceViolator: ComplianceViolatorSchema,
    ComplianceViolatorMetadata: ComplianceViolatorMetadataSchema,
    ComplianceViolators: ComplianceViolatorsSchema,
    DetailedInfo: DetailedInfoSchema,
    GetComplianceDetailRequest: GetComplianceDetailRequestSchema,
    GetComplianceDetailResponse: GetComplianceDetailResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    IssueInfoMap: IssueInfoMapSchema,
    LengthBoundedString: LengthBoundedStringSchema,
    PolicyComplianceDetail: PolicyComplianceDetailSchema,
    PolicyId: PolicyIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    TimeStamp: TimeStampSchema,
    ViolationReason: ViolationReasonSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetcompliancedetailModel.GetComplianceDetailHeaders,
    body: 'GetComplianceDetailRequest',
    response: {
      200: 'GetComplianceDetailResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalErrorException',
      482: 'InvalidInputException',
      483: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. </p> <ul> <li> <p>Resources are considered noncompliant for WAF and Shield Advanced policies if the specified policy has not been applied to them.</p> </li> <li> <p>Resources are considered noncompliant for security group policies if they are in scope of the policy, they violate one or more of the policy rules, and remediation is disabled or not possible.</p> </li> <li> <p>Resources are considered noncompliant for Network Firewall policies if a firewall is missing in the VPC, if the firewall endpoint isn't set up in an expected Availability Zone and subnet, if a subnet created by the Firewall Manager doesn't have the expected route table, and for modifications to a firewall policy that violate the Firewall Manager policy's rules.</p> </li> <li> <p>Resources are considered noncompliant for DNS Firewall policies if a DNS Firewall rule group is missing from the rule group associations for the VPC. </p> </li> </ul>",
      operationId: 'GetComplianceDetail',
    },
  })
