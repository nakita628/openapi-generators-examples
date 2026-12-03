import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LegalHoldPolicyAssignmentFilterFieldSchema } from '../components'

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    sValidator(
      'query',
      z.object({
        policy_id: z.string(),
        assign_to_type: z
          .enum([
            'file',
            'file_version',
            'folder',
            'user',
            'ownership',
            'interactions',
            'metadata_template',
          ])
          .exactOptional(),
        assign_to_id: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policy_assignments',
    sValidator(
      'json',
      z.object({
        policy_id: z
          .string()
          .meta({ description: 'The ID of the policy to assign.', examples: ['123244'] }),
        assign_to: z
          .object({
            type: z
              .enum([
                'file',
                'file_version',
                'folder',
                'user',
                'ownership',
                'interactions',
                'metadata_template',
              ])
              .meta({
                description: 'The type of item to assign the policy to.',
                examples: ['folder'],
              }),
            id: z
              .string()
              .meta({
                description: 'The ID of item to assign the policy to.',
                examples: ['6564564'],
              }),
          })
          .meta({ description: 'The item to assign the policy to.' }),
        filter_fields: z
          .array(LegalHoldPolicyAssignmentFilterFieldSchema)
          .meta({
            description:
              'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    sValidator('param', z.object({ legal_hold_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    sValidator('param', z.object({ legal_hold_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    sValidator('param', z.object({ legal_hold_policy_assignment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    sValidator('param', z.object({ legal_hold_policy_assignment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
