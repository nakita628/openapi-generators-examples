import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ReplicationSchema,
  ReplicationsSchema,
  ReplicationCreationRequestSchema,
  ReplicationUpdateRequestSchema,
  GeneralServerErrorResponse,
} from '../components'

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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReplicationsSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          remoteID: Schema.optionalKey(Schema.String),
          localBucketID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '204': { description: 'Replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplicationCreationRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReplicationSchema)) },
          },
        },
        '204': { description: 'Updated replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplicationUpdateRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
