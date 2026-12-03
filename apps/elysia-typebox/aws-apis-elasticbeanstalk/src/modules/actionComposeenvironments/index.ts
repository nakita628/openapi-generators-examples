import { Elysia, t } from 'elysia'
import { ActionComposeenvironmentsModel } from './model'

export const actionComposeenvironments = new Elysia()
  .get('/#Action=ComposeEnvironments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionComposeenvironmentsModel.GET_ComposeEnvironmentsQuery,
    headers: ActionComposeenvironmentsModel.GET_ComposeEnvironmentsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      operationId: 'GET_ComposeEnvironments',
    },
  })
  .post('/#Action=ComposeEnvironments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionComposeenvironmentsModel.POST_ComposeEnvironmentsQuery,
    headers: ActionComposeenvironmentsModel.POST_ComposeEnvironmentsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      operationId: 'POST_ComposeEnvironments',
    },
  })
