import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    sValidator('param', z.object({ group: z.string(), name: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/packages/:group/:name-:version.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    sValidator('param', z.object({ group: z.string(), name: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode.-1.json',
    sValidator('param', z.object({ runmode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', z.object({ runmode: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', z.object({ runmode: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        'jcr:content/cq:distribute': z.stringbool().exactOptional(),
        'jcr:content/cq:distribute@TypeHint': z.string().exactOptional(),
        'jcr:content/cq:name': z.string().exactOptional(),
        'jcr:content/cq:template': z.string().exactOptional(),
        'jcr:content/enabled': z.stringbool().exactOptional(),
        'jcr:content/jcr:description': z.string().exactOptional(),
        'jcr:content/jcr:lastModified': z.string().exactOptional(),
        'jcr:content/jcr:lastModifiedBy': z.string().exactOptional(),
        'jcr:content/jcr:mixinTypes': z.string().exactOptional(),
        'jcr:content/jcr:title': z.string().exactOptional(),
        'jcr:content/logLevel': z.string().exactOptional(),
        'jcr:content/noStatusUpdate': z.stringbool().exactOptional(),
        'jcr:content/noVersioning': z.stringbool().exactOptional(),
        'jcr:content/protocolConnectTimeout': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/protocolHTTPConnectionClosed': z.stringbool().exactOptional(),
        'jcr:content/protocolHTTPExpired': z.string().exactOptional(),
        'jcr:content/protocolHTTPHeaders': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'jcr:content/protocolHTTPHeaders@TypeHint': z.string().exactOptional(),
        'jcr:content/protocolHTTPMethod': z.string().exactOptional(),
        'jcr:content/protocolHTTPSRelaxed': z.stringbool().exactOptional(),
        'jcr:content/protocolInterface': z.string().exactOptional(),
        'jcr:content/protocolSocketTimeout': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/protocolVersion': z.string().exactOptional(),
        'jcr:content/proxyNTLMDomain': z.string().exactOptional(),
        'jcr:content/proxyNTLMHost': z.string().exactOptional(),
        'jcr:content/proxyHost': z.string().exactOptional(),
        'jcr:content/proxyPassword': z.string().exactOptional(),
        'jcr:content/proxyPort': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/proxyUser': z.string().exactOptional(),
        'jcr:content/queueBatchMaxSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/queueBatchMode': z.string().exactOptional(),
        'jcr:content/queueBatchWaitTime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/retryDelay': z.string().exactOptional(),
        'jcr:content/reverseReplication': z.stringbool().exactOptional(),
        'jcr:content/serializationType': z.string().exactOptional(),
        'jcr:content/sling:resourceType': z.string().exactOptional(),
        'jcr:content/ssl': z.string().exactOptional(),
        'jcr:content/transportNTLMDomain': z.string().exactOptional(),
        'jcr:content/transportNTLMHost': z.string().exactOptional(),
        'jcr:content/transportPassword': z.string().exactOptional(),
        'jcr:content/transportUri': z.string().exactOptional(),
        'jcr:content/transportUser': z.string().exactOptional(),
        'jcr:content/triggerDistribute': z.stringbool().exactOptional(),
        'jcr:content/triggerModified': z.stringbool().exactOptional(),
        'jcr:content/triggerOnOffTime': z.stringbool().exactOptional(),
        'jcr:content/triggerReceive': z.stringbool().exactOptional(),
        'jcr:content/triggerSpecific': z.stringbool().exactOptional(),
        'jcr:content/userId': z.string().exactOptional(),
        'jcr:primaryType': z.string().exactOptional(),
        ':operation': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', z.object({ runmode: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/truststore',
    sValidator('form', z.object({ 'truststore.p12': z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/etc/truststore/truststore.p12', (c) => { throw new Error('Not implemented') })
