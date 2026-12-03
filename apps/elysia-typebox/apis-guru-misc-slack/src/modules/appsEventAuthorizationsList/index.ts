import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsEventAuthorizationsListModel } from './model'

export const appsEventAuthorizationsList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.event.authorizations.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppsEventAuthorizationsListModel.apps_event_authorizations_listQuery,
    headers: AppsEventAuthorizationsListModel.apps_event_authorizations_listHeaders,
    response: {
      200: AppsEventAuthorizationsListModel.apps_event_authorizations_listResponse200,
      default: AppsEventAuthorizationsListModel.apps_event_authorizations_listResponsedefault,
    },
    detail: {
      tags: ['apps.event.authorizations', 'apps'],
      description:
        'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
      operationId: 'apps_event_authorizations_list',
      security: [{ slackAuth: ['authorizations:read'] }],
    },
  })
