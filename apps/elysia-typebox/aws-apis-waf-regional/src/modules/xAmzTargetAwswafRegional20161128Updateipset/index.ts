import { Elysia } from 'elysia'
import {
  ChangeActionSchema,
  ChangeTokenSchema,
  IPSetDescriptorSchema,
  IPSetDescriptorTypeSchema,
  IPSetDescriptorValueSchema,
  IPSetUpdateSchema,
  IPSetUpdatesSchema,
  ResourceIdSchema,
  UpdateIPSetRequestSchema,
  UpdateIPSetResponseSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFNonexistentContainerExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128UpdateipsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Updateipset = new Elysia()
  .model({
    ChangeAction: ChangeActionSchema,
    ChangeToken: ChangeTokenSchema,
    IPSetDescriptor: IPSetDescriptorSchema,
    IPSetDescriptorType: IPSetDescriptorTypeSchema,
    IPSetDescriptorValue: IPSetDescriptorValueSchema,
    IPSetUpdate: IPSetUpdateSchema,
    IPSetUpdates: IPSetUpdatesSchema,
    ResourceId: ResourceIdSchema,
    UpdateIPSetRequest: UpdateIPSetRequestSchema,
    UpdateIPSetResponse: UpdateIPSetResponseSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFNonexistentContainerException: WAFNonexistentContainerExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateIPSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128UpdateipsetModel.UpdateIPSetHeaders,
    body: 'UpdateIPSetRequest',
    response: {
      200: 'UpdateIPSetResponse',
      480: 'WAFStaleDataException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidAccountException',
      483: 'WAFInvalidOperationException',
      484: 'WAFInvalidParameterException',
      485: 'WAFNonexistentContainerException',
      486: 'WAFNonexistentItemException',
      487: 'WAFReferencedItemException',
      488: 'WAFLimitsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Inserts or deletes <a>IPSetDescriptor</a> objects in an <code>IPSet</code>. For each <code>IPSetDescriptor</code> object, you specify the following values: </p> <ul> <li> <p>Whether to insert or delete the object from the array. If you want to change an <code>IPSetDescriptor</code> object, you delete the existing object and add a new one.</p> </li> <li> <p>The IP address version, <code>IPv4</code> or <code>IPv6</code>. </p> </li> <li> <p>The IP address in CIDR notation, for example, <code>192.0.2.0/24</code> (for the range of IP addresses from <code>192.0.2.0</code> to <code>192.0.2.255</code>) or <code>192.0.2.44/32</code> (for the individual IP address <code>192.0.2.44</code>). </p> </li> </ul> <p>AWS WAF supports IPv4 address ranges: /8 and any range between /16 through /32. AWS WAF supports IPv6 address ranges: /24, /32, /48, /56, /64, and /128. For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>IPv6 addresses can be represented using any of the following formats:</p> <ul> <li> <p>1111:0000:0000:0000:0000:0000:0000:0111/128</p> </li> <li> <p>1111:0:0:0:0:0:0:0111/128</p> </li> <li> <p>1111::0111/128</p> </li> <li> <p>1111::111/128</p> </li> </ul> <p>You use an <code>IPSet</code> to specify which web requests you want to allow or block based on the IP addresses that the requests originated from. For example, if you\'re receiving a lot of requests from one or a small number of IP addresses and you want to block the requests, you can create an <code>IPSet</code> that specifies those IP addresses, and then configure AWS WAF to block the requests. </p> <p>To create and configure an <code>IPSet</code>, perform the following steps:</p> <ol> <li> <p>Submit a <a>CreateIPSet</a> request.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <a>UpdateIPSet</a> request.</p> </li> <li> <p>Submit an <code>UpdateIPSet</code> request to specify the IP addresses that you want AWS WAF to watch for.</p> </li> </ol> <p>When you update an <code>IPSet</code>, you specify the IP addresses that you want to add and/or the IP addresses that you want to delete. If you want to change an IP address, you delete the existing IP address and add the new one.</p> <p>You can insert a maximum of 1000 addresses in a single request.</p> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
      operationId: 'UpdateIPSet',
    },
  })
