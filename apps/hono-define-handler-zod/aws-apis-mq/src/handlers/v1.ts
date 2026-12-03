import { Hono } from 'hono'
import {
  getV1BrokersHandler,
  postV1BrokersHandler,
  getV1ConfigurationsHandler,
  postV1ConfigurationsHandler,
  getV1TagsResourceArnHandler,
  postV1TagsResourceArnHandler,
  getV1BrokersBrokerIdUsersUsernameHandler,
  putV1BrokersBrokerIdUsersUsernameHandler,
  postV1BrokersBrokerIdUsersUsernameHandler,
  deleteV1BrokersBrokerIdUsersUsernameHandler,
  getV1BrokersBrokerIdHandler,
  putV1BrokersBrokerIdHandler,
  deleteV1BrokersBrokerIdHandler,
  deleteV1TagsResourceArnTagKeysHandler,
  getV1BrokerEngineTypesHandler,
  getV1BrokerInstanceOptionsHandler,
  getV1ConfigurationsConfigurationIdHandler,
  putV1ConfigurationsConfigurationIdHandler,
  getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionHandler,
  getV1ConfigurationsConfigurationIdRevisionsHandler,
  getV1BrokersBrokerIdUsersHandler,
  postV1BrokersBrokerIdPromoteHandler,
  postV1BrokersBrokerIdRebootHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/brokers',
    getV1BrokersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/brokers',
    postV1BrokersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations',
    getV1ConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configurations',
    postV1ConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:resource-arn',
    getV1TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:resource-arn',
    postV1TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brokers/:broker-id/users/:username',
    getV1BrokersBrokerIdUsersUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/brokers/:broker-id/users/:username',
    putV1BrokersBrokerIdUsersUsernameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/brokers/:broker-id/users/:username',
    postV1BrokersBrokerIdUsersUsernameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/brokers/:broker-id/users/:username',
    deleteV1BrokersBrokerIdUsersUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brokers/:broker-id',
    getV1BrokersBrokerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/brokers/:broker-id',
    putV1BrokersBrokerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/brokers/:broker-id',
    deleteV1BrokersBrokerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    deleteV1TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/broker-engine-types',
    getV1BrokerEngineTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/broker-instance-options',
    getV1BrokerInstanceOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:configuration-id',
    getV1ConfigurationsConfigurationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configurations/:configuration-id',
    putV1ConfigurationsConfigurationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:configuration-id/revisions/:configuration-revision',
    getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/configurations/:configuration-id/revisions',
    getV1ConfigurationsConfigurationIdRevisionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brokers/:broker-id/users',
    getV1BrokersBrokerIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/brokers/:broker-id/promote',
    postV1BrokersBrokerIdPromoteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/brokers/:broker-id/reboot',
    postV1BrokersBrokerIdRebootHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
