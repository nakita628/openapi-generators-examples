import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    sValidator('param', type({ group: 'string', name: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/packages/:group/:name-:version.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    sValidator('param', type({ group: 'string', name: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode.-1.json',
    sValidator('param', type({ runmode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', type({ runmode: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', type({ runmode: 'string', name: 'string' })),
    sValidator(
      'query',
      type({
        'jcr:content/cq:distribute?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/cq:distribute@TypeHint?': 'string',
        'jcr:content/cq:name?': 'string',
        'jcr:content/cq:template?': 'string',
        'jcr:content/enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/jcr:description?': 'string',
        'jcr:content/jcr:lastModified?': 'string',
        'jcr:content/jcr:lastModifiedBy?': 'string',
        'jcr:content/jcr:mixinTypes?': 'string',
        'jcr:content/jcr:title?': 'string',
        'jcr:content/logLevel?': 'string',
        'jcr:content/noStatusUpdate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/noVersioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolConnectTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/protocolHTTPConnectionClosed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolHTTPExpired?': 'string',
        'jcr:content/protocolHTTPHeaders?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'jcr:content/protocolHTTPHeaders@TypeHint?': 'string',
        'jcr:content/protocolHTTPMethod?': 'string',
        'jcr:content/protocolHTTPSRelaxed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolInterface?': 'string',
        'jcr:content/protocolSocketTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/protocolVersion?': 'string',
        'jcr:content/proxyNTLMDomain?': 'string',
        'jcr:content/proxyNTLMHost?': 'string',
        'jcr:content/proxyHost?': 'string',
        'jcr:content/proxyPassword?': 'string',
        'jcr:content/proxyPort?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/proxyUser?': 'string',
        'jcr:content/queueBatchMaxSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/queueBatchMode?': 'string',
        'jcr:content/queueBatchWaitTime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/retryDelay?': 'string',
        'jcr:content/reverseReplication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/serializationType?': 'string',
        'jcr:content/sling:resourceType?': 'string',
        'jcr:content/ssl?': 'string',
        'jcr:content/transportNTLMDomain?': 'string',
        'jcr:content/transportNTLMHost?': 'string',
        'jcr:content/transportPassword?': 'string',
        'jcr:content/transportUri?': 'string',
        'jcr:content/transportUser?': 'string',
        'jcr:content/triggerDistribute?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerModified?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerOnOffTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerReceive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerSpecific?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/userId?': 'string',
        'jcr:primaryType?': 'string',
        ':operation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/etc/replication/agents.:runmode/:name',
    sValidator('param', type({ runmode: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/etc/truststore', sValidator('form', type({ 'truststore.p12?': 'File' })), (c) => { throw new Error('Not implemented') })
  .get('/etc/truststore/truststore.p12', (c) => { throw new Error('Not implemented') })
