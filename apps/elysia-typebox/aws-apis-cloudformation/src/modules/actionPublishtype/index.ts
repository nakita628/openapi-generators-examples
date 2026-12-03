import { Elysia, t } from 'elysia'
import { ActionPublishtypeModel } from './model'

export const actionPublishtype = new Elysia()
  .get('/#Action=PublishType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPublishtypeModel.GET_PublishTypeQuery,
    headers: ActionPublishtypeModel.GET_PublishTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
      operationId: 'GET_PublishType',
    },
  })
  .post('/#Action=PublishType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPublishtypeModel.POST_PublishTypeQuery,
    headers: ActionPublishtypeModel.POST_PublishTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
      operationId: 'POST_PublishType',
    },
  })
