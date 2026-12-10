import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PublicSequenceEnrollmentRequestSchema, PublicSequenceRequestSchema } from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String({ examples: [null] }),
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    tbValidator('query', Type.Object({ userId: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    tbValidator('param', Type.Object({ contactId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    tbValidator('json', PublicSequenceEnrollmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    tbValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    tbValidator('param', Type.Object({ sequenceId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    tbValidator('param', Type.Object({ sequenceId: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicSequenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    tbValidator('param', Type.Object({ sequenceId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        overrideActiveEnrollment: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    tbValidator('param', Type.Object({ sequenceId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        timelineInterval: Type.Optional(Type.String({ examples: [null], default: 'WEEK' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    tbValidator('param', Type.Object({ sequenceId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ userId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
