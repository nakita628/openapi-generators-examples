import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SslPolicyNameSchema } from '../components'

export const actionDescribeSslPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeSSLPolicies',
    tbValidator(
      'query',
      Type.Object({
        Names: Type.Optional(Type.Array(SslPolicyNameSchema)),
        Marker: Type.Optional(Type.String()),
        PageSize: Type.Optional(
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
              (value) => Number(value) <= 400,
              () => 'must be <= 400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        LoadBalancerType: Type.Optional(
          Type.Union([
            Type.Literal('application'),
            Type.Literal('network'),
            Type.Literal('gateway'),
          ]),
        ),
        Action: Type.Literal('DescribeSSLPolicies'),
        Version: Type.Literal('2015-12-01'),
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
  .post(
    '/#Action=DescribeSSLPolicies',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeSSLPolicies'),
        Version: Type.Literal('2015-12-01'),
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
