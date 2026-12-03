import { Elysia, t } from 'elysia'
import { ActionDetectstackresourcedriftModel } from './model'

export const actionDetectstackresourcedrift = new Elysia()
  .get('/#Action=DetectStackResourceDrift', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetectstackresourcedriftModel.GET_DetectStackResourceDriftQuery,
    headers: ActionDetectstackresourcedriftModel.GET_DetectStackResourceDriftHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about whether a resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p>',
      operationId: 'GET_DetectStackResourceDrift',
    },
  })
  .post('/#Action=DetectStackResourceDrift', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetectstackresourcedriftModel.POST_DetectStackResourceDriftQuery,
    headers: ActionDetectstackresourcedriftModel.POST_DetectStackResourceDriftHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about whether a resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p>',
      operationId: 'POST_DetectStackResourceDrift',
    },
  })
