import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    describeRoute({
      operationId: 'getPackage',
      responses: {
        default: {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ group: v.string(), name: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/packages/:group/:name-:version.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    describeRoute({
      operationId: 'getPackageFilter',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ group: v.string(), name: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode.-1.json',
    describeRoute({
      operationId: 'getAgents',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ runmode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode/:name',
    describeRoute({
      operationId: 'getAgent',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ runmode: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/replication/agents.:runmode/:name',
    describeRoute({
      operationId: 'postAgent',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ runmode: v.string(), name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'jcr:content/cq:distribute': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/cq:distribute@TypeHint': v.string(),
          'jcr:content/cq:name': v.string(),
          'jcr:content/cq:template': v.string(),
          'jcr:content/enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/jcr:description': v.string(),
          'jcr:content/jcr:lastModified': v.string(),
          'jcr:content/jcr:lastModifiedBy': v.string(),
          'jcr:content/jcr:mixinTypes': v.string(),
          'jcr:content/jcr:title': v.string(),
          'jcr:content/logLevel': v.string(),
          'jcr:content/noStatusUpdate': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/noVersioning': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/protocolConnectTimeout': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'jcr:content/protocolHTTPConnectionClosed': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/protocolHTTPExpired': v.string(),
          'jcr:content/protocolHTTPHeaders': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'jcr:content/protocolHTTPHeaders@TypeHint': v.string(),
          'jcr:content/protocolHTTPMethod': v.string(),
          'jcr:content/protocolHTTPSRelaxed': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/protocolInterface': v.string(),
          'jcr:content/protocolSocketTimeout': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'jcr:content/protocolVersion': v.string(),
          'jcr:content/proxyNTLMDomain': v.string(),
          'jcr:content/proxyNTLMHost': v.string(),
          'jcr:content/proxyHost': v.string(),
          'jcr:content/proxyPassword': v.string(),
          'jcr:content/proxyPort': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'jcr:content/proxyUser': v.string(),
          'jcr:content/queueBatchMaxSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'jcr:content/queueBatchMode': v.string(),
          'jcr:content/queueBatchWaitTime': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'jcr:content/retryDelay': v.string(),
          'jcr:content/reverseReplication': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/serializationType': v.string(),
          'jcr:content/sling:resourceType': v.string(),
          'jcr:content/ssl': v.string(),
          'jcr:content/transportNTLMDomain': v.string(),
          'jcr:content/transportNTLMHost': v.string(),
          'jcr:content/transportPassword': v.string(),
          'jcr:content/transportUri': v.string(),
          'jcr:content/transportUser': v.string(),
          'jcr:content/triggerDistribute': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/triggerModified': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/triggerOnOffTime': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/triggerReceive': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/triggerSpecific': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'jcr:content/userId': v.string(),
          'jcr:primaryType': v.string(),
          ':operation': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/etc/replication/agents.:runmode/:name',
    describeRoute({
      operationId: 'deleteAgent',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ runmode: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/truststore',
    describeRoute({
      operationId: 'postTruststorePKCS12',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('form', v.partial(v.object({ 'truststore.p12': v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/truststore/truststore.p12',
    describeRoute({
      operationId: 'getTruststore',
      responses: {
        default: {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
