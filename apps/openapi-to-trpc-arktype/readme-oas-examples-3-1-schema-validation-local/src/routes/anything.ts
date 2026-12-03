import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingNumbers: t.procedure
    .input(
      type({
        'id-required': 'number >= 10 & number <= 20 & number % 2',
        'id-optional?': 'number >= 10 & number <= 20 & number % 2',
        'id-exclusive-required': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v4': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v5': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v6': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v7': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v2019': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v2020': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-optional?': 'number > 10 & number < 20 & number % 2',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingStrings: t.procedure
    .input(
      type({
        'name-length-required': type('string')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'name-length-optional?': type('string')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'name-pattern-required': type('string').and(/a\w+b/),
        'name-pattern-optional?': type('string').and(/a\w+b/),
        'complex-pattern-required': type('string').and(
          /^(?:\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingJsonschemaFormats: t.procedure
    .input(
      type({
        'date-time': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time?': type(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
        'duration?': type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
        'email?': 'string.email',
        'idn-email?': 'string',
        'hostname?': type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
        'idn-hostname?': 'string',
        'ipv4?': 'string.ip.v4',
        'ipv6?': 'string.ip.v6',
        'uri?': 'string.url',
        'uri-reference?': 'string',
        'iri?': 'string',
        'iri-reference?': 'string',
        'uuid?': 'string.uuid',
        'uri-template?': 'string',
        'json-pointer?': 'string',
        'relative-json-pointer?': 'string',
        'regex?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingOasFormats: t.procedure
    .input(
      type({
        int32: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'int64?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'float?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'double?': 'number',
        'byte?': 'string',
        'binary?': 'File',
        'password?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingBooleans: t.procedure
    .input(type({ 'tf-required': 'boolean', 'tf-optional?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
