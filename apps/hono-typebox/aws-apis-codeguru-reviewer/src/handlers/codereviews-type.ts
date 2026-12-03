import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ProviderTypeSchema, JobStateSchema, NameSchema } from '../components'

export const codereviewsTypeHandler = new Hono().get(
  '/codereviews#Type',
  tbValidator(
    'query',
    Type.Object({
      ProviderTypes: Type.Optional(Type.Array(ProviderTypeSchema, { minItems: 1, maxItems: 3 })),
      States: Type.Optional(Type.Array(JobStateSchema, { minItems: 1, maxItems: 3 })),
      RepositoryNames: Type.Optional(Type.Array(NameSchema, { minItems: 1, maxItems: 100 })),
      Type: Type.Union([Type.Literal('PullRequest'), Type.Literal('RepositoryAnalysis')]),
      MaxResults: Type.Optional(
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
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      NextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
