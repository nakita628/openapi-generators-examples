import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { HolidaySchema, ProvinceSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _links: Schema.optionalKey(
            Schema.Struct({
              holidays: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Domain to get all holidays',
                      jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/holidays'],
                    }),
                  ),
                }),
              ),
              provinces: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Domain to get all provinces',
                      jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/provinces'],
                    }),
                  ),
                }),
              ),
              self: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Root domain',
                      jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/'],
                    }),
                  ),
                }),
              ),
              spec: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/spec'],
                    }),
                  ),
                }),
              ),
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A welcome message',
              jsonSchemaExamples: ['Hello / Bonjour!'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Holidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2016),
            Schema.isLessThanOrEqualTo(2029),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2023))),
          federal: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ holidays: Schema.optionalKey(Schema.Array(HolidaySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HolidaysHolidayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          holidayId: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(32),
          ).annotate({ jsonSchemaExamples: [2] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2016),
            Schema.isLessThanOrEqualTo(2029),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ holiday: Schema.optionalKey(HolidaySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Provinces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2016),
            Schema.isLessThanOrEqualTo(2029),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ provinces: Schema.optionalKey(Schema.Array(ProvinceSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProvincesProvinceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provinceId: Schema.Literals([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NS',
            'NT',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]).annotate({ jsonSchemaExamples: ['MB'] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2016),
            Schema.isLessThanOrEqualTo(2029),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ province: Schema.optionalKey(ProvinceSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
