import { Elysia, t } from 'elysia'
import { ActionRegisterpublisherModel } from './model'

export const actionRegisterpublisher = new Elysia()
  .get('/#Action=RegisterPublisher', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRegisterpublisherModel.GET_RegisterPublisherQuery,
    headers: ActionRegisterpublisherModel.GET_RegisterPublisherHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
      operationId: 'GET_RegisterPublisher',
    },
  })
  .post('/#Action=RegisterPublisher', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRegisterpublisherModel.POST_RegisterPublisherQuery,
    headers: ActionRegisterpublisherModel.POST_RegisterPublisherHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
      operationId: 'POST_RegisterPublisher',
    },
  })
