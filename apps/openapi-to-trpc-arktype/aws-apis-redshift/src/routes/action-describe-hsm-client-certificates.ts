import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHsmClientCertificatesRouter = t.router({
  getActionDescribeHsmClientCertificates: t.procedure
    .input(
      type({
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': 'number.integer',
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type(type(StringSchema).and('unknown')).array(),
        'TagValues?': type(type(StringSchema).and('unknown')).array(),
        Action: "'DescribeHsmClientCertificates'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHsmClientCertificates: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeHsmClientCertificates'",
        Version: "'2012-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
