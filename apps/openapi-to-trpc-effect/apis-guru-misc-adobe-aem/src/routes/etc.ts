import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const etcRouter = t.router({
  getEtcPackagesGroupNameVersionZip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmode1Json: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runmode: Schema.String,
          name: Schema.String,
          'jcr:content/cq:distribute': Schema.optionalKey(Schema.Boolean),
          'jcr:content/cq:distribute@TypeHint': Schema.optionalKey(Schema.String),
          'jcr:content/cq:name': Schema.optionalKey(Schema.String),
          'jcr:content/cq:template': Schema.optionalKey(Schema.String),
          'jcr:content/enabled': Schema.optionalKey(Schema.Boolean),
          'jcr:content/jcr:description': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:lastModified': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:lastModifiedBy': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:mixinTypes': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:title': Schema.optionalKey(Schema.String),
          'jcr:content/logLevel': Schema.optionalKey(Schema.String),
          'jcr:content/noStatusUpdate': Schema.optionalKey(Schema.Boolean),
          'jcr:content/noVersioning': Schema.optionalKey(Schema.Boolean),
          'jcr:content/protocolConnectTimeout': Schema.optionalKey(Schema.Number),
          'jcr:content/protocolHTTPConnectionClosed': Schema.optionalKey(Schema.Boolean),
          'jcr:content/protocolHTTPExpired': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPHeaders': Schema.optionalKey(Schema.Array(Schema.String)),
          'jcr:content/protocolHTTPHeaders@TypeHint': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPMethod': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPSRelaxed': Schema.optionalKey(Schema.Boolean),
          'jcr:content/protocolInterface': Schema.optionalKey(Schema.String),
          'jcr:content/protocolSocketTimeout': Schema.optionalKey(Schema.Number),
          'jcr:content/protocolVersion': Schema.optionalKey(Schema.String),
          'jcr:content/proxyNTLMDomain': Schema.optionalKey(Schema.String),
          'jcr:content/proxyNTLMHost': Schema.optionalKey(Schema.String),
          'jcr:content/proxyHost': Schema.optionalKey(Schema.String),
          'jcr:content/proxyPassword': Schema.optionalKey(Schema.String),
          'jcr:content/proxyPort': Schema.optionalKey(Schema.Number),
          'jcr:content/proxyUser': Schema.optionalKey(Schema.String),
          'jcr:content/queueBatchMaxSize': Schema.optionalKey(Schema.Number),
          'jcr:content/queueBatchMode': Schema.optionalKey(Schema.String),
          'jcr:content/queueBatchWaitTime': Schema.optionalKey(Schema.Number),
          'jcr:content/retryDelay': Schema.optionalKey(Schema.String),
          'jcr:content/reverseReplication': Schema.optionalKey(Schema.Boolean),
          'jcr:content/serializationType': Schema.optionalKey(Schema.String),
          'jcr:content/sling:resourceType': Schema.optionalKey(Schema.String),
          'jcr:content/ssl': Schema.optionalKey(Schema.String),
          'jcr:content/transportNTLMDomain': Schema.optionalKey(Schema.String),
          'jcr:content/transportNTLMHost': Schema.optionalKey(Schema.String),
          'jcr:content/transportPassword': Schema.optionalKey(Schema.String),
          'jcr:content/transportUri': Schema.optionalKey(Schema.String),
          'jcr:content/transportUser': Schema.optionalKey(Schema.String),
          'jcr:content/triggerDistribute': Schema.optionalKey(Schema.Boolean),
          'jcr:content/triggerModified': Schema.optionalKey(Schema.Boolean),
          'jcr:content/triggerOnOffTime': Schema.optionalKey(Schema.Boolean),
          'jcr:content/triggerReceive': Schema.optionalKey(Schema.Boolean),
          'jcr:content/triggerSpecific': Schema.optionalKey(Schema.Boolean),
          'jcr:content/userId': Schema.optionalKey(Schema.String),
          'jcr:primaryType': Schema.optionalKey(Schema.String),
          ':operation': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
    )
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
