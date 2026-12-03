import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

export const legalHoldPoliciesHandler = new Hono()
  .get(
    '/legal_hold_policies',
    describeRoute({
      operationId: 'get_legal_hold_policies',
      summary: 'List all legal hold policies',
      description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
      responses: {
        '200': {
          description: 'Returns a list of legal hold policies.',
          content: { 'application/json': { schema: resolver(LegalHoldPoliciesSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          policy_name: v.string(),
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policies',
    describeRoute({
      operationId: 'post_legal_hold_policies',
      summary: 'Create legal hold policy',
      description: 'Create a new legal hold policy.',
      responses: {
        '201': {
          description: 'Returns a new legal hold policy object.',
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
        },
        '400': {
          description:
            'Returns an error if required parameters are missing,\nor neither `is_ongoing` or filter dates are specified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description: 'Returns an error if a policy with this name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator(
      'json',
      v.object({
        policy_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(254)),
          v.description('The name of the policy.'),
          v.metadata({ examples: ['Sales Policy'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
        ),
        filter_started_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        filter_ended_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-18T10:53:43-08:00'] }),
          ),
        ),
        is_ongoing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'get_legal_hold_policies_id',
      summary: 'Get legal hold policy',
      description: 'Retrieve a legal hold policy.',
      responses: {
        '200': {
          description: 'Returns a legal hold policy object.',
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', v.object({ legal_hold_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'put_legal_hold_policies_id',
      summary: 'Update legal hold policy',
      description: 'Update legal hold policy.',
      responses: {
        '200': {
          description: 'Returns a new legal hold policy object.',
          content: { 'application/json': { schema: resolver(LegalHoldPolicySchema) } },
        },
        '409': {
          description: 'Returns an error if a policy with this name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', v.object({ legal_hold_policy_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          policy_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description('The name of the policy.'),
            v.metadata({ examples: ['Sales Policy'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
          release_notes: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Notes around why the policy was released.'),
            v.metadata({ examples: ['Required for GDPR'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'delete_legal_hold_policies_id',
      summary: 'Remove legal hold policy',
      description:
        'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
      responses: {
        '202': {
          description: 'A blank response is returned if the policy was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', v.object({ legal_hold_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
