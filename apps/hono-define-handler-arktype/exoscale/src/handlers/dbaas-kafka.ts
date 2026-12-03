import { Hono } from 'hono'
import {
  getDbaasKafkaNameHandler,
  putDbaasKafkaNameHandler,
  postDbaasKafkaNameHandler,
  deleteDbaasKafkaNameHandler,
  postDbaasKafkaNameSchemaRegistryAclConfigHandler,
  getDbaasKafkaServiceNameConnectPasswordRevealHandler,
  postDbaasKafkaServiceNameUserHandler,
  postDbaasKafkaNameTopicAclConfigHandler,
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler,
  deleteDbaasKafkaServiceNameUserUsernameHandler,
  getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler,
  putDbaasKafkaNameMaintenanceStartHandler,
  getDbaasKafkaNameAclConfigHandler,
  putDbaasKafkaServiceNameUserUsernamePasswordResetHandler,
  deleteDbaasKafkaNameTopicAclConfigAclIdHandler,
} from '../routes'

export const dbaasKafkaHandler = new Hono()
  .get(
    '/dbaas-kafka/:name',
    getDbaasKafkaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-kafka/:name',
    putDbaasKafkaNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-kafka/:name',
    postDbaasKafkaNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-kafka/:name',
    deleteDbaasKafkaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    postDbaasKafkaNameSchemaRegistryAclConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    getDbaasKafkaServiceNameConnectPasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    postDbaasKafkaServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    postDbaasKafkaNameTopicAclConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    deleteDbaasKafkaServiceNameUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    putDbaasKafkaNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    getDbaasKafkaNameAclConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    putDbaasKafkaServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    deleteDbaasKafkaNameTopicAclConfigAclIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
