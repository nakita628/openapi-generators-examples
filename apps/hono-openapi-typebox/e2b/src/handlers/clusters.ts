import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RigSchema,
  RigCapacityChangeSchema,
  RigInstanceSchema,
  RigErrorSchema,
  _400Response,
  _401Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
  _501Response,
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

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    describeRoute({
      summary: 'List rigs of a cluster',
      description:
        'List the orchestrator node pools ("rigs") of a cluster with a snapshot of their scaling groups. Forwarded to the cluster\'s edge service; a cluster with no rig management configured returns an empty list, and the local cluster answers 501.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the rigs of the cluster',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RigSchema))) },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    describeRoute({
      summary: 'Set the capacity of a rig',
      description:
        "Set the desired instance count on the rig's scaling group. The value is passed to the cloud provider unchanged; violations of the group's bounds or conflicting concurrent operations surface as errors.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '202': { description: 'Capacity change accepted' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(RigCapacityChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    describeRoute({
      summary: 'Terminate an instance of a rig',
      description:
        "Terminate an instance in whichever rig's scaling group it belongs to. The caller chooses whether the rig shrinks or the instance is replaced.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '202': { description: 'Instance termination accepted' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ clusterID: Type.String({ format: 'uuid' }), instanceID: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          decrementDesired: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    describeRoute({
      summary: 'List the instances attached to a rig',
      description:
        "List the instances attached to the rig's scaling group with their creation time and transition state, sorted by instance ID.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the instances of the rig',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RigInstanceSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    describeRoute({
      summary: 'List recent scaling errors of a rig',
      description:
        "List recent scaling errors on the rig's scaling group (e.g. failed instance creations due to resource exhaustion), newest first.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the scaling errors of the rig',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RigErrorSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
