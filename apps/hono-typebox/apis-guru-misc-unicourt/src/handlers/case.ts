import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const caseHandler = new Hono()
  .get(
    '/case/:caseId',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/attorneys',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        isVisible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        docketNumber: Type.Optional(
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
        sortBy: Type.Optional(
          Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/primaryDocuments',
    tbValidator(
      'param',
      Type.Object({
        caseId: Type.String({ minLength: 18, maxLength: 18, examples: ['CASEgued96d541f794'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        docketNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        inLibrary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        afterFirstFetchDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        libraryDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/secondaryDocuments',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        docketNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        inLibrary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        afterFirstFetchDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        libraryDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/documents',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        inLibrary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        afterFirstFetchDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        libraryDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        firstFetchDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/hearings',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(
          Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/judges',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        isVisible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/parties',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        isVisible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageNumber: Type.Optional(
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
        partyRoleId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
        partyRoleGroupId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
        attorneyRepresentationTypeId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
        partyClassificationType: Type.Optional(
          Type.Union([Type.Literal('INDIVIDUAL'), Type.Literal('COMPANY'), Type.Literal('OTHER')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/relatedCases',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
