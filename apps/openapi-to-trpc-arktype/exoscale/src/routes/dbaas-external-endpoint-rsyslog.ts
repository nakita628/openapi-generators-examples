import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasExternalEndpointRsyslogOutputSchema,
  EnumRsyslogFormatSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRsyslogRouter = t.router({
  postDbaasExternalEndpointRsyslogName: t.procedure
    .input(
      type({
        name: 'string',
        'settings?': type({
          format: EnumRsyslogFormatSchema.describe('Message format'),
          'key?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client key'),
          'logline?': type('string')
            .and(/^[ -~\t]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe('Custom syslog message format'),
          server: type('string')
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Rsyslog server IP address or hostname'),
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'cert?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client certificate'),
          tls: type('boolean').describe('Require TLS'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Rsyslog server port'),
          'sd?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Structured data block for log message'),
          'max-message-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('Rsyslog max message size'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(DbaasExternalEndpointRsyslogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(
      type({
        'endpoint-id': 'string.uuid',
        'settings?': type({
          'format?': EnumRsyslogFormatSchema.describe('Message format'),
          'key?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client key'),
          'logline?': type('string')
            .and(/^[ -~\t]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe('Custom syslog message format'),
          'server?': type('string')
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Rsyslog server IP address or hostname'),
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'cert?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client certificate'),
          'tls?': type('boolean').describe('Require TLS'),
          'port?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Rsyslog server port'),
          'sd?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Structured data block for log message'),
          'max-message-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('Rsyslog max message size'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
