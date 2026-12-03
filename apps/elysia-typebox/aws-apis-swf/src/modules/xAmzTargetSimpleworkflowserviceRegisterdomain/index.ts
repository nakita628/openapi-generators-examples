import { Elysia, t } from 'elysia'
import {
  DescriptionSchema,
  DomainAlreadyExistsFaultSchema,
  DomainNameSchema,
  DurationInDaysSchema,
  LimitExceededFaultSchema,
  OperationNotPermittedFaultSchema,
  RegisterDomainInputSchema,
  ResourceTagSchema,
  ResourceTagKeySchema,
  ResourceTagListSchema,
  ResourceTagValueSchema,
  TooManyTagsFaultSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceRegisterdomainModel } from './model'

export const xAmzTargetSimpleworkflowserviceRegisterdomain = new Elysia()
  .model({
    Description: DescriptionSchema,
    DomainAlreadyExistsFault: DomainAlreadyExistsFaultSchema,
    DomainName: DomainNameSchema,
    DurationInDays: DurationInDaysSchema,
    LimitExceededFault: LimitExceededFaultSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    RegisterDomainInput: RegisterDomainInputSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTagValue: ResourceTagValueSchema,
    TooManyTagsFault: TooManyTagsFaultSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.RegisterDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceRegisterdomainModel.RegisterDomainHeaders,
    body: 'RegisterDomainInput',
    response: {
      200: t.Void(),
      480: 'DomainAlreadyExistsFault',
      481: 'LimitExceededFault',
      482: 'OperationNotPermittedFault',
      483: 'TooManyTagsFault',
    },
    detail: {
      tags: [],
      description:
        "<p>Registers a new domain.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>You cannot use an IAM policy to control domain access for this action. The name of the domain being registered is available as the resource of this action.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'RegisterDomain',
    },
  })
