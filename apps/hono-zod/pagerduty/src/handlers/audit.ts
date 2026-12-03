import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const auditHandler = new Hono().get(
  '/audit/records',
  sValidator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      'root_resource_types[]': z
        .enum(['users', 'teams', 'schedules', 'escalation_policies', 'services', 'ip_allow_lists'])
        .meta({ examples: ['users'] })
        .exactOptional(),
      actor_type: z
        .enum(['user_reference', 'api_key_reference', 'app_reference'])
        .meta({ examples: ['user_reference'] })
        .exactOptional(),
      actor_id: z
        .string()
        .meta({ examples: ['P123456'] })
        .exactOptional(),
      method_type: z
        .enum(['browser', 'oauth', 'api_token', 'identity_provider', 'other'])
        .meta({
          description:
            'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
        })
        .exactOptional(),
      method_truncated_token: z
        .string()
        .meta({ examples: ['3xyz'] })
        .exactOptional(),
      'actions[]': z
        .enum(['create', 'update', 'delete'])
        .meta({ description: 'The action executed on the aggregate\n' })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      accept: z.string().default('application/vnd.pagerduty+json;version=2'),
      'content-type': z.literal('application/json').default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
