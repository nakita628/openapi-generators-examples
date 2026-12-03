import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const etcRouter = t.router({
  getEtcPackagesGroupNameVersionZip: t.procedure
    .input(type({ group: 'string', name: 'string', version: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: t.procedure
    .input(type({ group: 'string', name: 'string', version: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmode1Json: t.procedure.input(type({ runmode: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEtcReplicationAgentsRunmodeName: t.procedure
    .input(type({ runmode: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      type({
        runmode: 'string',
        name: 'string',
        'jcr:content/cq:distribute?': 'boolean',
        'jcr:content/cq:distribute@TypeHint?': 'string',
        'jcr:content/cq:name?': 'string',
        'jcr:content/cq:template?': 'string',
        'jcr:content/enabled?': 'boolean',
        'jcr:content/jcr:description?': 'string',
        'jcr:content/jcr:lastModified?': 'string',
        'jcr:content/jcr:lastModifiedBy?': 'string',
        'jcr:content/jcr:mixinTypes?': 'string',
        'jcr:content/jcr:title?': 'string',
        'jcr:content/logLevel?': 'string',
        'jcr:content/noStatusUpdate?': 'boolean',
        'jcr:content/noVersioning?': 'boolean',
        'jcr:content/protocolConnectTimeout?': 'number',
        'jcr:content/protocolHTTPConnectionClosed?': 'boolean',
        'jcr:content/protocolHTTPExpired?': 'string',
        'jcr:content/protocolHTTPHeaders?': 'string[]',
        'jcr:content/protocolHTTPHeaders@TypeHint?': 'string',
        'jcr:content/protocolHTTPMethod?': 'string',
        'jcr:content/protocolHTTPSRelaxed?': 'boolean',
        'jcr:content/protocolInterface?': 'string',
        'jcr:content/protocolSocketTimeout?': 'number',
        'jcr:content/protocolVersion?': 'string',
        'jcr:content/proxyNTLMDomain?': 'string',
        'jcr:content/proxyNTLMHost?': 'string',
        'jcr:content/proxyHost?': 'string',
        'jcr:content/proxyPassword?': 'string',
        'jcr:content/proxyPort?': 'number',
        'jcr:content/proxyUser?': 'string',
        'jcr:content/queueBatchMaxSize?': 'number',
        'jcr:content/queueBatchMode?': 'string',
        'jcr:content/queueBatchWaitTime?': 'number',
        'jcr:content/retryDelay?': 'string',
        'jcr:content/reverseReplication?': 'boolean',
        'jcr:content/serializationType?': 'string',
        'jcr:content/sling:resourceType?': 'string',
        'jcr:content/ssl?': 'string',
        'jcr:content/transportNTLMDomain?': 'string',
        'jcr:content/transportNTLMHost?': 'string',
        'jcr:content/transportPassword?': 'string',
        'jcr:content/transportUri?': 'string',
        'jcr:content/transportUser?': 'string',
        'jcr:content/triggerDistribute?': 'boolean',
        'jcr:content/triggerModified?': 'boolean',
        'jcr:content/triggerOnOffTime?': 'boolean',
        'jcr:content/triggerReceive?': 'boolean',
        'jcr:content/triggerSpecific?': 'boolean',
        'jcr:content/userId?': 'string',
        'jcr:primaryType?': 'string',
        ':operation?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEtcReplicationAgentsRunmodeName: t.procedure
    .input(type({ runmode: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcTruststore: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEtcTruststoreTruststoreP12: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
