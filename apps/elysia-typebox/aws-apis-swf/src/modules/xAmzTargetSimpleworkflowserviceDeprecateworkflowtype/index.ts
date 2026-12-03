import { Elysia, t } from 'elysia'
import {
  DeprecateWorkflowTypeInputSchema,
  DomainNameSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  TypeDeprecatedFaultSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  WorkflowTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceDeprecateworkflowtypeModel } from './model'

export const xAmzTargetSimpleworkflowserviceDeprecateworkflowtype = new Elysia()
  .model({
    DeprecateWorkflowTypeInput: DeprecateWorkflowTypeInputSchema,
    DomainName: DomainNameSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    TypeDeprecatedFault: TypeDeprecatedFaultSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    WorkflowType: WorkflowTypeSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceDeprecateworkflowtypeModel.DeprecateWorkflowTypeHeaders,
    body: 'DeprecateWorkflowTypeInput',
    response: {
      200: t.Void(),
      480: 'UnknownResourceFault',
      481: 'TypeDeprecatedFault',
      482: 'OperationNotPermittedFault',
    },
    detail: {
      tags: [],
      description:
        "<p>Deprecates the specified <i>workflow type</i>. After a workflow type has been deprecated, you cannot create new executions of that type. Executions that were started before the type was deprecated continues to run. A deprecated workflow type may still be used when calling visibility actions.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not exactly reflect recent updates and changes.</p> </note> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>workflowType.name</code>: String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code>: String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'DeprecateWorkflowType',
    },
  })
