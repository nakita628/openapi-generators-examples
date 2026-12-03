import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DBRPSchema, DBRPUpdateSchema, DBRPsSchema, ErrorSchema } from '../components'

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

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    describeRoute({
      operationId: 'GetDBRPs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DBRPsSchema)) } },
          description: 'A list of all database retention policy mappings',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'if any of the parameter passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all database retention policy mappings',
      tags: ['DBRPs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String(),
          id: Type.Optional(Type.String()),
          bucketID: Type.Optional(Type.String()),
          default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          db: Type.Optional(Type.String()),
          rp: Type.Optional(Type.String()),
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
    '/dbrps',
    describeRoute({
      operationId: 'PostDBRP',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DBRPSchema)) } },
          description: 'Database retention policy mapping created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'if any of the IDs in the mapping is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DBRPSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'GetDBRPsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DBRPSchema)) } },
          description: 'The database retention policy requested',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'if any of the IDs passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'DeleteDBRPID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'if any of the IDs passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a database retention policy',
      tags: ['DBRPs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'PatchDBRPID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DBRPSchema)) } },
          description: 'An updated mapping',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'if any of the IDs passed is invalid',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The mapping was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DBRPUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
