import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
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
    '/combined_submissions',
    tbValidator(
      'json',
      Type.Object(
        {
          expires_in: Type.Optional(Type.Integer()),
          metadata: Type.Optional(Type.Object({})),
          password: Type.Optional(Type.String()),
          submission_ids: Type.Array(Type.String()),
          test: Type.Optional(Type.Boolean()),
        },
        {
          examples: [
            {
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              password: 'p@ssword',
              submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    tbValidator('param', Type.Object({ combined_submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    tbValidator('param', Type.Object({ combined_submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
