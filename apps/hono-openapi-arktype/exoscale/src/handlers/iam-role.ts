import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LabelsSchema,
  OperationSchema,
  IamPolicySchema,
  IamAssumeRolePolicySchema,
  IamRoleSchema,
} from '../components'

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
                type({
                  'key?': 'string',
                  'name?': 'string',
                  'org-id?': 'string',
                  'role-id?': 'string',
                  'secret?': 'string',
                  'expires-at?': 'string',
                }),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        ttl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe(
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          ),
      }),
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
          content: { 'application/json': { schema: resolver(IamRoleSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve IAM Role',
      operationId: 'get-iam-role',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update IAM Role',
      operationId: 'update-iam-role',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'labels?': LabelsSchema.describe('IAM Role labels'),
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
        'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete IAM Role',
      operationId: 'delete-iam-role',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id:policy',
    describeRoute({
      tags: ['role'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update IAM Role Policy',
      operationId: 'update-iam-role-policy',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', IamPolicySchema),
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
              schema: resolver(type({ 'iam-roles?': type(IamRoleSchema).array() })),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create IAM Role',
      operationId: 'create-iam-role',
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
          .describe('IAM Role name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'editable?': type('boolean').describe(
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        ),
        'labels?': LabelsSchema.describe('IAM Role labels'),
        'policy?': IamPolicySchema.describe('IAM Role policy'),
        'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
