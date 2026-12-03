import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AnsweredSchema, HouseEnumSchema, QuestionStatusEnumSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dailyreports/dailyreports',
    tbValidator(
      'query',
      Type.Object({
        dateFrom: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        dateTo: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        house: Type.Optional(HouseEnumSchema),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenquestions/questions',
    tbValidator(
      'query',
      Type.Object({
        askingMemberId: Type.Optional(
          Type.Union([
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
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        answeringMemberId: Type.Optional(
          Type.Union([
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
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        tabledWhenFrom: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        tabledWhenTo: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        answered: Type.Optional(AnsweredSchema),
        answeredWhenFrom: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        answeredWhenTo: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        questionStatus: Type.Optional(QuestionStatusEnumSchema),
        includeWithdrawn: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expandMember: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        correctedWhenFrom: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        correctedWhenTo: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        searchTerm: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Written questions / statements containing the search term specified, searches item content',
            }),
            Type.Null(),
          ]),
        ),
        uIN: Type.Optional(
          Type.Union([
            Type.String({ description: 'Written questions / statements with the uin specified' }),
            Type.Null(),
          ]),
        ),
        answeringBodies: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              },
            ),
            Type.Null(),
          ]),
        ),
        members: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              },
            ),
            Type.Null(),
          ]),
        ),
        house: Type.Optional(HouseEnumSchema),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenquestions/questions/:date/:uin',
    tbValidator(
      'param',
      Type.Object({
        date: Type.String({
          format: 'date-time',
          description: 'Written question on date specified',
        }),
        uin: Type.Union([
          Type.String({ description: 'Written question with uid specified' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expandMember: Type.Optional(
          Codec(
            Type.String({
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
    '/api/writtenquestions/questions/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expandMember: Type.Optional(
          Codec(
            Type.String({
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
    '/api/writtenstatements/statements',
    tbValidator(
      'query',
      Type.Object({
        madeWhenFrom: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written statements made on or after the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        madeWhenTo: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Written statements made on or before the date specified. Date format yyyy-mm-dd',
            }),
            Type.Null(),
          ]),
        ),
        searchTerm: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Written questions / statements containing the search term specified, searches item content',
            }),
            Type.Null(),
          ]),
        ),
        uIN: Type.Optional(
          Type.Union([
            Type.String({ description: 'Written questions / statements with the uin specified' }),
            Type.Null(),
          ]),
        ),
        answeringBodies: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              },
            ),
            Type.Null(),
          ]),
        ),
        members: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              },
            ),
            Type.Null(),
          ]),
        ),
        house: Type.Optional(HouseEnumSchema),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        expandMember: Type.Optional(
          Codec(
            Type.String({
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
    '/api/writtenstatements/statements/:date/:uin',
    tbValidator(
      'param',
      Type.Object({
        date: Type.String({
          format: 'date-time',
          description: 'Written statement on date specified',
        }),
        uin: Type.Union([
          Type.String({ description: 'Written statement with uid specified' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expandMember: Type.Optional(
          Codec(
            Type.String({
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
    '/api/writtenstatements/statements/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expandMember: Type.Optional(
          Codec(
            Type.String({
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
