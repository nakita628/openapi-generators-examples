import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  tbValidator(
    'query',
    Type.Object({
      order_by: Type.Optional(Type.String({ default: '-created_at' })),
      status: Type.Optional(
        Type.Union([
          Type.Literal('pending'),
          Type.Literal('accepted'),
          Type.Literal('revoked'),
          Type.Literal('expired'),
        ]),
      ),
      query: Type.Optional(Type.String()),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
