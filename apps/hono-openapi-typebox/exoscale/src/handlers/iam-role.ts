import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LabelsSchema,
  OperationSchema,
  IamPolicySchema,
  IamAssumeRolePolicySchema,
  IamRoleSchema,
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

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    key: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    'org-id': Type.Optional(Type.String()),
                    'role-id': Type.Optional(Type.String()),
                    secret: Type.Optional(Type.String()),
                    'expires-at': Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
      description:
        '[BETA] Request generation of key/secret that allow caller to assume target role',
      summary: '[BETA] Request generation of key/secret that allow caller to assume target role',
      operationId: 'assume-iam-role',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ttl: Type.Integer({
            exclusiveMinimum: 0,
            description:
              'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iam-role/:id',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IamRoleSchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve IAM Role',
      operationId: 'get-iam-role',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update IAM Role',
      operationId: 'update-iam-role',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
          ),
          permissions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('bypass-governance-retention'),
                Type.Literal('reset-iam-organization-policy'),
              ]),
              { uniqueItems: true, description: 'IAM Role permissions' },
            ),
          ),
          labels: Type.Optional(LabelsSchema),
          'max-session-ttl': Type.Optional(
            Type.Integer({
              exclusiveMinimum: 0,
              description: 'Maximum TTL requester is allowed to ask for when assuming a role',
            }),
          ),
          'assume-role-policy': Type.Optional(IamAssumeRolePolicySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iam-role/:id',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete IAM Role',
      operationId: 'delete-iam-role',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id:policy',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update IAM Role Policy',
      operationId: 'update-iam-role-policy',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(IamPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iam-role',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'iam-roles': Type.Optional(Type.Array(IamRoleSchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List IAM Roles',
      operationId: 'list-iam-roles',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/iam-role',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create IAM Role',
      operationId: 'create-iam-role',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 191, description: 'IAM Role name' }),
          description: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
          ),
          permissions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('bypass-governance-retention'),
                Type.Literal('reset-iam-organization-policy'),
              ]),
              { uniqueItems: true, description: 'IAM Role permissions' },
            ),
          ),
          editable: Type.Optional(
            Type.Boolean({
              description:
                'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
            }),
          ),
          labels: Type.Optional(LabelsSchema),
          policy: Type.Optional(IamPolicySchema),
          'assume-role-policy': Type.Optional(IamAssumeRolePolicySchema),
          'max-session-ttl': Type.Optional(
            Type.Integer({
              exclusiveMinimum: 0,
              description: 'Maximum TTL requester is allowed to ask for when assuming a role',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
