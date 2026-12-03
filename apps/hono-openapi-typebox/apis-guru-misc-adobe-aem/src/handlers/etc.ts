import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const etcHandler = new Hono()
  .get(
    '/etc/packages/:group/:name-:version.zip',
    describeRoute({
      operationId: 'getPackage',
      responses: {
        default: {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ group: Type.String(), name: Type.String(), version: Type.String() }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ group: Type.String(), name: Type.String(), version: Type.String() }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runmode: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ runmode: Type.String(), name: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ runmode: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'jcr:content/cq:distribute': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/cq:distribute@TypeHint': Type.Optional(Type.String()),
          'jcr:content/cq:name': Type.Optional(Type.String()),
          'jcr:content/cq:template': Type.Optional(Type.String()),
          'jcr:content/enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/jcr:description': Type.Optional(Type.String()),
          'jcr:content/jcr:lastModified': Type.Optional(Type.String()),
          'jcr:content/jcr:lastModifiedBy': Type.Optional(Type.String()),
          'jcr:content/jcr:mixinTypes': Type.Optional(Type.String()),
          'jcr:content/jcr:title': Type.Optional(Type.String()),
          'jcr:content/logLevel': Type.Optional(Type.String()),
          'jcr:content/noStatusUpdate': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/noVersioning': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/protocolConnectTimeout': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'jcr:content/protocolHTTPConnectionClosed': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/protocolHTTPExpired': Type.Optional(Type.String()),
          'jcr:content/protocolHTTPHeaders': Type.Optional(Type.Array(Type.String())),
          'jcr:content/protocolHTTPHeaders@TypeHint': Type.Optional(Type.String()),
          'jcr:content/protocolHTTPMethod': Type.Optional(Type.String()),
          'jcr:content/protocolHTTPSRelaxed': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/protocolInterface': Type.Optional(Type.String()),
          'jcr:content/protocolSocketTimeout': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'jcr:content/protocolVersion': Type.Optional(Type.String()),
          'jcr:content/proxyNTLMDomain': Type.Optional(Type.String()),
          'jcr:content/proxyNTLMHost': Type.Optional(Type.String()),
          'jcr:content/proxyHost': Type.Optional(Type.String()),
          'jcr:content/proxyPassword': Type.Optional(Type.String()),
          'jcr:content/proxyPort': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'jcr:content/proxyUser': Type.Optional(Type.String()),
          'jcr:content/queueBatchMaxSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'jcr:content/queueBatchMode': Type.Optional(Type.String()),
          'jcr:content/queueBatchWaitTime': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'jcr:content/retryDelay': Type.Optional(Type.String()),
          'jcr:content/reverseReplication': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/serializationType': Type.Optional(Type.String()),
          'jcr:content/sling:resourceType': Type.Optional(Type.String()),
          'jcr:content/ssl': Type.Optional(Type.String()),
          'jcr:content/transportNTLMDomain': Type.Optional(Type.String()),
          'jcr:content/transportNTLMHost': Type.Optional(Type.String()),
          'jcr:content/transportPassword': Type.Optional(Type.String()),
          'jcr:content/transportUri': Type.Optional(Type.String()),
          'jcr:content/transportUser': Type.Optional(Type.String()),
          'jcr:content/triggerDistribute': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/triggerModified': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/triggerOnOffTime': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/triggerReceive': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/triggerSpecific': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'jcr:content/userId': Type.Optional(Type.String()),
          'jcr:primaryType': Type.Optional(Type.String()),
          ':operation': Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ runmode: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/etc/truststore',
    describeRoute({
      operationId: 'postTruststorePKCS12',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ 'truststore.p12': Type.Optional(Type.String()) })),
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
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
