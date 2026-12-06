import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  tbValidator(
    'query',
    Type.Object({
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      pageSize: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['100'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
