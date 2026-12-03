import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
  tbValidator(
    'json',
    Type.Object({
      InsightId: Type.String({
        pattern: '^[\\w-]*$',
        minLength: 1,
        maxLength: 100,
        description: ' The ID of the requested insight. ',
      }),
      NextToken: Type.Optional(
        Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ),
      Locale: Type.Optional(
        Type.Union(
          [
            Type.Literal('DE_DE'),
            Type.Literal('EN_US'),
            Type.Literal('EN_GB'),
            Type.Literal('ES_ES'),
            Type.Literal('FR_FR'),
            Type.Literal('IT_IT'),
            Type.Literal('JA_JP'),
            Type.Literal('KO_KR'),
            Type.Literal('PT_BR'),
            Type.Literal('ZH_CN'),
            Type.Literal('ZH_TW'),
          ],
          { description: 'A locale that specifies the language to use for recommendations.' },
        ),
      ),
      AccountId: Type.Optional(
        Type.String({
          pattern: '^\\d{12}$',
          minLength: 12,
          maxLength: 12,
          description: 'The ID of the Amazon Web Services account. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
