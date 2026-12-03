import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  CreateRuleGroupRequestSchema,
  CreateRuleGroupResponseSchema,
  MetricNameSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RuleGroupSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WAFBadRequestExceptionSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreaterulegroupModel } from './model'

export const xAmzTargetAwswafRegional20161128Createrulegroup = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    CreateRuleGroupRequest: CreateRuleGroupRequestSchema,
    CreateRuleGroupResponse: CreateRuleGroupResponseSchema,
    MetricName: MetricNameSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    RuleGroup: RuleGroupSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WAFBadRequestException: WAFBadRequestExceptionSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128CreaterulegroupModel.CreateRuleGroupHeaders,
    body: 'CreateRuleGroupRequest',
    response: {
      200: 'CreateRuleGroupResponse',
      480: 'WAFStaleDataException',
      481: 'WAFInternalErrorException',
      482: 'WAFDisallowedNameException',
      483: 'WAFLimitsExceededException',
      484: 'WAFTagOperationException',
      485: 'WAFTagOperationInternalErrorException',
      486: 'WAFBadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates a <code>RuleGroup</code>. A rule group is a collection of predefined rules that you add to a web ACL. You use <a>UpdateRuleGroup</a> to add rules to the rule group.</p> <p>Rule groups are subject to the following limits:</p> <ul> <li> <p>Three rule groups per account. You can request an increase to this limit by contacting customer support.</p> </li> <li> <p>One rule group per web ACL.</p> </li> <li> <p>Ten rules per rule group.</p> </li> </ul> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
      operationId: 'CreateRuleGroup',
    },
  })
