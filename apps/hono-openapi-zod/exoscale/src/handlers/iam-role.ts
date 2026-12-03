import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  key: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  'org-id': z.string().exactOptional(),
                  'role-id': z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  'expires-at': z.string().exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({
            description:
              'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'IAM Role description' })
          .exactOptional(),
        permissions: z
          .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'IAM Role permissions' })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
        'max-session-ttl': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
          .exactOptional(),
        'assume-role-policy': IamAssumeRolePolicySchema.meta({
          description: 'IAM Assume role policy',
        }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
              schema: resolver(z.object({ 'iam-roles': z.array(IamRoleSchema).exactOptional() })),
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
      z.object({
        name: z.string().min(1).max(191).meta({ description: 'IAM Role name' }),
        description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'IAM Role description' })
          .exactOptional(),
        permissions: z
          .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'IAM Role permissions' })
          .exactOptional(),
        editable: z
          .boolean()
          .meta({
            description:
              'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
        policy: IamPolicySchema.meta({ description: 'IAM Role policy' }).exactOptional(),
        'assume-role-policy': IamAssumeRolePolicySchema.meta({
          description: 'IAM Assume role policy',
        }).exactOptional(),
        'max-session-ttl': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
