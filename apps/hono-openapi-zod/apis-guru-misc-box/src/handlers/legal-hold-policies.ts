import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

export const legalHoldPoliciesHandler = new Hono()
  .get(
    '/legal_hold_policies',
    describeRoute({
      description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
      operationId: 'get_legal_hold_policies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalHoldPoliciesSchema) } },
          description: 'Returns a list of legal hold policies.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all legal hold policies',
      tags: ['Legal hold policies'],
    }),
    validator(
      'query',
      z.object({
        policy_name: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policies',
    describeRoute({
      description: 'Create a new legal hold policy.',
      operationId: 'post_legal_hold_policies',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
          description: 'Returns a new legal hold policy object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if required parameters are missing,\nor neither `is_ongoing` or filter dates are specified.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if a policy with this name already exists.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create legal hold policy',
      tags: ['Legal hold policies'],
    }),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .max(500)
          .meta({
            description: 'A description for the policy.',
            examples: ['A custom policy for the sales team'],
          })
          .exactOptional(),
        filter_ended_at: z.iso
          .datetime({ offset: true })
          .max(500)
          .meta({
            description:
              'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            examples: ['2012-12-18T10:53:43-08:00'],
          })
          .exactOptional(),
        filter_started_at: z.iso
          .datetime({ offset: true })
          .max(500)
          .meta({
            description:
              'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        is_ongoing: z
          .boolean()
          .meta({
            description:
              'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
            examples: [true],
          })
          .exactOptional(),
        policy_name: z
          .string()
          .max(254)
          .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      description: 'Retrieve a legal hold policy.',
      operationId: 'get_legal_hold_policies_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
          description: 'Returns a legal hold policy object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get legal hold policy',
      tags: ['Legal hold policies'],
    }),
    validator('param', z.object({ legal_hold_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      description: 'Update legal hold policy.',
      operationId: 'put_legal_hold_policies_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
          description: 'Returns a new legal hold policy object.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if a policy with this name already exists.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update legal hold policy',
      tags: ['Legal hold policies'],
    }),
    validator('param', z.object({ legal_hold_policy_id: z.string() })),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .max(500)
          .meta({
            description: 'A description for the policy.',
            examples: ['A custom policy for the sales team'],
          })
          .exactOptional(),
        policy_name: z
          .string()
          .max(254)
          .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] })
          .exactOptional(),
        release_notes: z
          .string()
          .max(500)
          .meta({
            description: 'Notes around why the policy was released.',
            examples: ['Required for GDPR'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      description:
        'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
      operationId: 'delete_legal_hold_policies_id',
      responses: {
        '202': {
          description: 'A blank response is returned if the policy was\nsuccessfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove legal hold policy',
      tags: ['Legal hold policies'],
    }),
    validator('param', z.object({ legal_hold_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
