import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  tbValidator(
    'query',
    Type.Object({
      organization_id: Type.Optional(Type.String()),
      verified: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      enrollment_mode: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('manual_invitation'),
            Type.Literal('automatic_invitation'),
            Type.Literal('automatic_suggestion'),
            Type.Literal('enterprise_sso'),
            Type.Literal('-manual_invitation'),
            Type.Literal('-automatic_invitation'),
            Type.Literal('-automatic_suggestion'),
            Type.Literal('-enterprise_sso'),
          ]),
        ),
      ),
      query: Type.Optional(Type.String()),
      domains: Type.Optional(Type.Array(Type.String())),
      order_by: Type.Optional(Type.String({ default: '-created_at' })),
      offset: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 500,
            () => 'must be <= 500',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
