import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, AntiAffinityGroupSchema } from '../components'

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

export const antiAffinityGroupHandler = new Hono()
  .get(
    '/anti-affinity-group',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    'anti-affinity-groups': Type.Optional(Type.Array(AntiAffinityGroupSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Anti-affinity Groups',
      operationId: 'list-anti-affinity-groups',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anti-affinity-group',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an Anti-affinity Group',
      operationId: 'create-anti-affinity-group',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'Anti-affinity Group name',
          }),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Anti-affinity Group description' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anti-affinity-group/:id',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AntiAffinityGroupSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Anti-affinity Group details',
      operationId: 'get-anti-affinity-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anti-affinity-group/:id',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an Anti-affinity Group',
      operationId: 'delete-anti-affinity-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
