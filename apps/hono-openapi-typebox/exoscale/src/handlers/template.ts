import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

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

export const templateHandler = new Hono()
  .get(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve Template details',
      operationId: 'get-template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update template attributes',
      operationId: 'update-template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Template Description' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Copy a Template from a zone to another',
      operationId: 'copy-template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ 'target-zone': ZoneSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Template',
      operationId: 'delete-template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ templates: Type.Optional(Type.Array(TemplateSchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Templates',
      operationId: 'list-templates',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
          family: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Register a Template',
      operationId: 'register-template',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'application-consistent-snapshot-enabled': Type.Optional(
            Type.Boolean({
              description: 'Template with support for Application Consistent Snapshots',
            }),
          ),
          maintainer: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template maintainer' }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Template description' }),
          ),
          'ssh-key-enabled': Type.Boolean({ description: 'Enable SSH key-based login' }),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
          'default-user': Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
          ),
          size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, description: 'Template size' })),
          'password-enabled': Type.Boolean({ description: 'Enable password-based login' }),
          build: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template build' }),
          ),
          checksum: Type.String({ minLength: 1, description: 'Template MD5 checksum' }),
          'boot-mode': Type.Optional(
            Type.Union([Type.Literal('legacy'), Type.Literal('uefi')], {
              description: 'Boot mode (default: legacy)',
            }),
          ),
          url: Type.String({ minLength: 1, description: 'Template source URL' }),
          version: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template version' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
