import { Elysia, t } from 'elysia'
import { ActionDescribepublisherModel } from './model'

export const actionDescribepublisher = new Elysia()
  .get('/#Action=DescribePublisher', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepublisherModel.GET_DescribePublisherQuery,
    headers: ActionDescribepublisherModel.GET_DescribePublisherHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
      operationId: 'GET_DescribePublisher',
    },
  })
  .post('/#Action=DescribePublisher', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepublisherModel.POST_DescribePublisherQuery,
    headers: ActionDescribepublisherModel.POST_DescribePublisherHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
      operationId: 'POST_DescribePublisher',
    },
  })
