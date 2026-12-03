import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LabelsSchema, IamPolicySchema, IamAssumeRolePolicySchema } from '../components'

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        ttl: Type.Integer({
          exclusiveMinimum: 0,
          description:
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iam-role/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iam-role/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id:policy',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', IamPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/iam-role', (c) => { throw new Error('Not implemented') })
  .post(
    '/iam-role',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
