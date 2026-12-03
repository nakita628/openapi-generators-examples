import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const legalHoldPoliciesHandler = new Hono()
  .get(
    '/legal_hold_policies',
    tbValidator(
      'query',
      Type.Object({
        policy_name: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policies',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 500,
            description: 'A description for the policy.',
            examples: ['A custom policy for the sales team'],
          }),
        ),
        filter_ended_at: Type.Optional(
          Type.String({
            format: 'date-time',
            maxLength: 500,
            description:
              'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            examples: ['2012-12-18T10:53:43-08:00'],
          }),
        ),
        filter_started_at: Type.Optional(
          Type.String({
            format: 'date-time',
            maxLength: 500,
            description:
              'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        is_ongoing: Type.Optional(
          Type.Boolean({
            description:
              'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
            examples: [true],
          }),
        ),
        policy_name: Type.String({
          maxLength: 254,
          description: 'The name of the policy.',
          examples: ['Sales Policy'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policies/:legal_hold_policy_id',
    tbValidator('param', Type.Object({ legal_hold_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/legal_hold_policies/:legal_hold_policy_id',
    tbValidator('param', Type.Object({ legal_hold_policy_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 500,
            description: 'A description for the policy.',
            examples: ['A custom policy for the sales team'],
          }),
        ),
        policy_name: Type.Optional(
          Type.String({
            maxLength: 254,
            description: 'The name of the policy.',
            examples: ['Sales Policy'],
          }),
        ),
        release_notes: Type.Optional(
          Type.String({
            maxLength: 500,
            description: 'Notes around why the policy was released.',
            examples: ['Required for GDPR'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policies/:legal_hold_policy_id',
    tbValidator('param', Type.Object({ legal_hold_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
