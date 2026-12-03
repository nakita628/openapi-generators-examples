import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LegalHoldPolicyAssignmentFilterFieldSchema } from '../components'

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    tbValidator(
      'query',
      Type.Object({
        policy_id: Type.String(),
        assign_to_type: Type.Optional(
          Type.Union([
            Type.Literal('file'),
            Type.Literal('file_version'),
            Type.Literal('folder'),
            Type.Literal('user'),
            Type.Literal('ownership'),
            Type.Literal('interactions'),
            Type.Literal('metadata_template'),
          ]),
        ),
        assign_to_id: Type.Optional(Type.String()),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policy_assignments',
    tbValidator(
      'json',
      Type.Object({
        policy_id: Type.String({
          description: 'The ID of the policy to assign.',
          examples: ['123244'],
        }),
        assign_to: Type.Object(
          {
            type: Type.Union(
              [
                Type.Literal('file'),
                Type.Literal('file_version'),
                Type.Literal('folder'),
                Type.Literal('user'),
                Type.Literal('ownership'),
                Type.Literal('interactions'),
                Type.Literal('metadata_template'),
              ],
              { description: 'The type of item to assign the policy to.', examples: ['folder'] },
            ),
            id: Type.String({
              description: 'The ID of item to assign the policy to.',
              examples: ['6564564'],
            }),
          },
          { description: 'The item to assign the policy to.' },
        ),
        filter_fields: Type.Optional(
          Type.Array(LegalHoldPolicyAssignmentFilterFieldSchema, {
            description:
              'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    tbValidator('param', Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    tbValidator('param', Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    tbValidator('param', Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    tbValidator('param', Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
