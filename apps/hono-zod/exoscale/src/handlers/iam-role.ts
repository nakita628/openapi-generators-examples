import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelsSchema, IamPolicySchema, IamAssumeRolePolicySchema } from '../components'

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .get('/iam-role/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/iam-role/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .delete('/iam-role/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/iam-role/:id:policy',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', IamPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/iam-role', (c) => { throw new Error('Not implemented') })
  .post(
    '/iam-role',
    sValidator(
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
