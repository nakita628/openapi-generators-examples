import { Elysia } from 'elysia'
import {
  ArnSchema,
  DescriptionSchema,
  DomainInfoSchema,
  DomainInfoListSchema,
  DomainInfosSchema,
  DomainNameSchema,
  ListDomainsInputSchema,
  OperationNotPermittedFaultSchema,
  PageSizeSchema,
  PageTokenSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceListdomainsModel } from './model'

export const xAmzTargetSimpleworkflowserviceListdomains = new Elysia()
  .model({
    Arn: ArnSchema,
    Description: DescriptionSchema,
    DomainInfo: DomainInfoSchema,
    DomainInfoList: DomainInfoListSchema,
    DomainInfos: DomainInfosSchema,
    DomainName: DomainNameSchema,
    ListDomainsInput: ListDomainsInputSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    RegistrationStatus: RegistrationStatusSchema,
    ReverseOrder: ReverseOrderSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.ListDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSimpleworkflowserviceListdomainsModel.ListDomainsQuery,
    headers: XAmzTargetSimpleworkflowserviceListdomainsModel.ListDomainsHeaders,
    body: 'ListDomainsInput',
    response: { 200: 'DomainInfos', 480: 'OperationNotPermittedFault' },
    detail: {
      tags: [],
      description:
        "<p>Returns the list of domains registered in the account. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not exactly reflect recent updates and changes.</p> </note> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains. The element must be set to <code>arn:aws:swf::AccountID:domain/*</code>, where <i>AccountID</i> is the account ID, with no dashes.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'ListDomains',
    },
  })
