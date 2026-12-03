import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorResponseSchema,
  PolicyBundleSchema,
  PolicyBundleListSchema,
  PolicyBundleRecordSchema,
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

export const policiesHandler = new Hono()
  .get(
    '/policies',
    describeRoute({
      description: 'List all saved policy bundles',
      operationId: 'list_policies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleListSchema)) },
          },
          description: 'Policy listing',
        },
      },
      summary: 'List policies',
      tags: ['Policies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    describeRoute({
      description: 'Adds a new policy bundle to the system',
      operationId: 'add_policy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleRecordSchema)) },
          },
          description: 'Saved bundle',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new policy',
      tags: ['Policies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PolicyBundleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    describeRoute({
      description: 'Get the policy bundle content',
      operationId: 'get_policy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleListSchema)) },
          },
          description: 'A list with a single fetched policy bundle record',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get specific policy',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    describeRoute({
      description: 'Update/replace and existing policy',
      operationId: 'update_policy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleListSchema)) },
          },
          description: 'A list with a single updated policy bundle record',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Update policy',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PolicyBundleRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    describeRoute({
      description: 'Delete the specified policy',
      operationId: 'delete_policy',
      responses: {
        '200': { description: 'Delete success' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Policy not found to delete',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete policy',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
