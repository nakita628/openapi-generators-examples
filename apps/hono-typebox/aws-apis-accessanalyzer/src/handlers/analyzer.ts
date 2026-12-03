import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InlineArchiveRuleSchema, StringSchema, CriterionSchema } from '../components'

export const analyzerHandler = new Hono()
  .get(
    '/analyzer',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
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
        type: Type.Optional(Type.Union([Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATION')])),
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
  .put(
    '/analyzer',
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
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the analyzer to create.',
        }),
        type: Type.Union([Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATION')], {
          description:
            'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
        }),
        archiveRules: Type.Optional(
          Type.Array(InlineArchiveRuleSchema, {
            description:
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The tags to apply to the analyzer.',
          }),
        ),
        clientToken: Type.Optional(Type.String({ description: 'A client token.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyzer/:analyzerName/archive-rule',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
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
  .put(
    '/analyzer/:analyzerName/archive-rule',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
    tbValidator(
      'json',
      Type.Object({
        ruleName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the rule to create.',
        }),
        filter: Type.Record(Type.String(), CriterionSchema, {
          description: 'The criteria for the rule.',
        }),
        clientToken: Type.Optional(Type.String({ description: 'A client token.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyzer/:analyzerName',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
  .delete(
    '/analyzer/:analyzerName',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator('query', Type.Object({ clientToken: Type.Optional(Type.String()) })),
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
  .get(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
        ruleName: Type.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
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
  .put(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
        ruleName: Type.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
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
    tbValidator(
      'json',
      Type.Object({
        filter: Type.Record(Type.String(), CriterionSchema, {
          description:
            'A filter to match for the rules to update. Only rules that match the filter are updated.',
        }),
        clientToken: Type.Optional(Type.String({ description: 'A client token.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        analyzerName: Type.String({
          pattern: '[A-Za-z][A-Za-z0-9_.-]*',
          minLength: 1,
          maxLength: 255,
        }),
        ruleName: Type.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('query', Type.Object({ clientToken: Type.Optional(Type.String()) })),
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
