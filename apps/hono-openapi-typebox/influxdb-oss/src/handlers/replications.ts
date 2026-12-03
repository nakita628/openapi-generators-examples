import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReplicationSchema,
  ReplicationsSchema,
  ReplicationCreationRequestSchema,
  ReplicationUpdateRequestSchema,
  GeneralServerErrorResponse,
} from '../components'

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

export const replicationsHandler = new Hono()
  .get(
    '/replications',
    describeRoute({
      operationId: 'GetReplications',
      tags: ['Replications'],
      summary: 'List all replications',
      responses: {
        '200': {
          description: 'List of replications',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReplicationsSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String(),
          name: Type.Optional(Type.String()),
          remoteID: Type.Optional(Type.String()),
          localBucketID: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications',
    describeRoute({
      operationId: 'PostReplication',
      tags: ['Replications'],
      summary: 'Register a new replication',
      responses: {
        '201': {
          description: 'Replication saved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '204': { description: 'Replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReplicationCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'GetReplicationByID',
      tags: ['Replications'],
      summary: 'Retrieve a replication',
      responses: {
        '200': {
          description: 'Replication',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replicationID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'DeleteReplicationByID',
      tags: ['Replications'],
      summary: 'Delete a replication',
      responses: {
        '204': { description: 'Replication deleted.' },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replicationID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'PatchReplicationByID',
      tags: ['Replications'],
      summary: 'Update a replication',
      responses: {
        '200': {
          description: 'Updated information saved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '204': { description: 'Updated replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replicationID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReplicationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications/:replicationID/validate',
    describeRoute({
      operationId: 'PostValidateReplicationByID',
      tags: ['Replications'],
      summary: 'Validate a replication',
      responses: {
        '204': { description: 'Replication is valid' },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replicationID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
