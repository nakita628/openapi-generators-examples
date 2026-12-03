import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    describeRoute({
      operationId: 'getPackage',
      responses: {
        default: {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/packages/:group/:name-:version.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    describeRoute({
      operationId: 'getPackageFilter',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode.-1.json',
    describeRoute({
      operationId: 'getAgents',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/replication/agents.:runmode/:name',
    describeRoute({
      operationId: 'getAgent',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/replication/agents.:runmode/:name',
    describeRoute({
      operationId: 'postAgent',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'jcr:content/cq:distribute': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/cq:distribute@TypeHint': Schema.optionalKey(Schema.String),
          'jcr:content/cq:name': Schema.optionalKey(Schema.String),
          'jcr:content/cq:template': Schema.optionalKey(Schema.String),
          'jcr:content/enabled': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/jcr:description': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:lastModified': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:lastModifiedBy': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:mixinTypes': Schema.optionalKey(Schema.String),
          'jcr:content/jcr:title': Schema.optionalKey(Schema.String),
          'jcr:content/logLevel': Schema.optionalKey(Schema.String),
          'jcr:content/noStatusUpdate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/noVersioning': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/protocolConnectTimeout': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'jcr:content/protocolHTTPConnectionClosed': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/protocolHTTPExpired': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPHeaders': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'jcr:content/protocolHTTPHeaders@TypeHint': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPMethod': Schema.optionalKey(Schema.String),
          'jcr:content/protocolHTTPSRelaxed': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/protocolInterface': Schema.optionalKey(Schema.String),
          'jcr:content/protocolSocketTimeout': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'jcr:content/protocolVersion': Schema.optionalKey(Schema.String),
          'jcr:content/proxyNTLMDomain': Schema.optionalKey(Schema.String),
          'jcr:content/proxyNTLMHost': Schema.optionalKey(Schema.String),
          'jcr:content/proxyHost': Schema.optionalKey(Schema.String),
          'jcr:content/proxyPassword': Schema.optionalKey(Schema.String),
          'jcr:content/proxyPort': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'jcr:content/proxyUser': Schema.optionalKey(Schema.String),
          'jcr:content/queueBatchMaxSize': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'jcr:content/queueBatchMode': Schema.optionalKey(Schema.String),
          'jcr:content/queueBatchWaitTime': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'jcr:content/retryDelay': Schema.optionalKey(Schema.String),
          'jcr:content/reverseReplication': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/serializationType': Schema.optionalKey(Schema.String),
          'jcr:content/sling:resourceType': Schema.optionalKey(Schema.String),
          'jcr:content/ssl': Schema.optionalKey(Schema.String),
          'jcr:content/transportNTLMDomain': Schema.optionalKey(Schema.String),
          'jcr:content/transportNTLMHost': Schema.optionalKey(Schema.String),
          'jcr:content/transportPassword': Schema.optionalKey(Schema.String),
          'jcr:content/transportUri': Schema.optionalKey(Schema.String),
          'jcr:content/transportUser': Schema.optionalKey(Schema.String),
          'jcr:content/triggerDistribute': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/triggerModified': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/triggerOnOffTime': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/triggerReceive': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/triggerSpecific': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'jcr:content/userId': Schema.optionalKey(Schema.String),
          'jcr:primaryType': Schema.optionalKey(Schema.String),
          ':operation': Schema.optionalKey(Schema.String),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/truststore',
    describeRoute({
      operationId: 'postTruststorePKCS12',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'truststore.p12': Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etc/truststore/truststore.p12',
    describeRoute({
      operationId: 'getTruststore',
      responses: {
        default: {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
