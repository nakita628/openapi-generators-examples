import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    key: v.string(),
                    name: v.string(),
                    'org-id': v.string(),
                    'role-id': v.string(),
                    secret: v.string(),
                    'expires-at': v.string(),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        ttl: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description(
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('IAM Role description'),
          ),
          permissions: v.pipe(
            v.pipe(
              v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('IAM Role permissions'),
          ),
          labels: v.pipe(LabelsSchema, v.description('IAM Role labels')),
          'max-session-ttl': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.gtValue(0n),
            ),
            v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
          ),
          'assume-role-policy': v.pipe(
            IamAssumeRolePolicySchema,
            v.description('IAM Assume role policy'),
          ),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete IAM Role',
      operationId: 'delete-iam-role',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(v.partial(v.object({ 'iam-roles': v.array(IamRoleSchema) }))),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
          v.description('IAM Role name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('IAM Role description'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('IAM Role permissions'),
          ),
        ),
        editable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
            ),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('IAM Role labels'))),
        policy: v.optional(v.pipe(IamPolicySchema, v.description('IAM Role policy'))),
        'assume-role-policy': v.optional(
          v.pipe(IamAssumeRolePolicySchema, v.description('IAM Assume role policy')),
        ),
        'max-session-ttl': v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.gtValue(0n),
            ),
            v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
