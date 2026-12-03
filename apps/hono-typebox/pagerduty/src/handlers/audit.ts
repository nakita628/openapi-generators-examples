import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const auditHandler = new Hono().get(
  '/audit/records',
  tbValidator(
    'query',
    Type.Object({
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      cursor: Type.Optional(Type.String()),
      since: Type.Optional(Type.String({ format: 'date-time' })),
      until: Type.Optional(Type.String({ format: 'date-time' })),
      'root_resource_types[]': Type.Optional(
        Type.Union(
          [
            Type.Literal('users'),
            Type.Literal('teams'),
            Type.Literal('schedules'),
            Type.Literal('escalation_policies'),
            Type.Literal('services'),
            Type.Literal('ip_allow_lists'),
          ],
          { examples: ['users'] },
        ),
      ),
      actor_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('user_reference'),
            Type.Literal('api_key_reference'),
            Type.Literal('app_reference'),
          ],
          { examples: ['user_reference'] },
        ),
      ),
      actor_id: Type.Optional(Type.String({ examples: ['P123456'] })),
      method_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('browser'),
            Type.Literal('oauth'),
            Type.Literal('api_token'),
            Type.Literal('identity_provider'),
            Type.Literal('other'),
          ],
          {
            description:
              'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
          },
        ),
      ),
      method_truncated_token: Type.Optional(Type.String({ examples: ['3xyz'] })),
      'actions[]': Type.Optional(
        Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')], {
          description: 'The action executed on the aggregate\n',
        }),
      ),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      'content-type': Type.Optional(
        Type.Literal('application/json', { default: 'application/json' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
