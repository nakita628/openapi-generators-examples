import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'policy_name?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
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
      type({
        policy_name: type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('The name of the policy.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A description for the policy.'),
        'filter_started_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
          ),
        'filter_ended_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
          ),
        'is_ongoing?': type('boolean').describe(
          'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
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
    validator('param', type({ legal_hold_policy_id: 'string' })),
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
    validator('param', type({ legal_hold_policy_id: 'string' })),
    validator(
      'json',
      type({
        'policy_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('The name of the policy.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A description for the policy.'),
        'release_notes?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Notes around why the policy was released.'),
      }),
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
    validator('param', type({ legal_hold_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
