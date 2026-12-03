import { Hono } from 'hono'
import {
  getEtcPackagesGroupNameVersionZipHandler,
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler,
  getEtcReplicationAgentsRunmode1JsonHandler,
  getEtcReplicationAgentsRunmodeNameHandler,
  postEtcReplicationAgentsRunmodeNameHandler,
  deleteEtcReplicationAgentsRunmodeNameHandler,
  postEtcTruststoreHandler,
  getEtcTruststoreTruststoreP12Handler,
} from '../routes'

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    getEtcPackagesGroupNameVersionZipHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etc/packages/:group/:name-:version.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/etc/replication/agents.:runmode.-1.json',
    getEtcReplicationAgentsRunmode1JsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etc/replication/agents.:runmode/:name',
    getEtcReplicationAgentsRunmodeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/etc/replication/agents.:runmode/:name',
    postEtcReplicationAgentsRunmodeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/etc/replication/agents.:runmode/:name',
    deleteEtcReplicationAgentsRunmodeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/etc/truststore',
    postEtcTruststoreHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etc/truststore/truststore.p12',
    getEtcTruststoreTruststoreP12Handler(async (c) => { throw new Error('Not implemented') }),
  )
