import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PartitionInstanceTypeSchema } from '../components'

export const actionUpdateScalingParametersHandler = new Hono()
  .get(
    '/#Action=UpdateScalingParameters',
    tbValidator(
      'query',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        ScalingParameters: Type.Object(
          {
            DesiredInstanceType: Type.Optional(
              Type.Intersect([
                PartitionInstanceTypeSchema,
                Type.Any({
                  description:
                    'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
                }),
              ]),
            ),
            DesiredReplicationCount: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Any({
                  description:
                    'The number of replicas you want to preconfigure for each index partition.',
                }),
              ]),
            ),
            DesiredPartitionCount: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Any({
                  description:
                    'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
                }),
              ]),
            ),
          },
          {
            description:
              'The desired instance type and desired number of replicas of each index partition.',
          },
        ),
        Action: Type.Literal('UpdateScalingParameters'),
        Version: Type.Literal('2013-01-01'),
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
    '/#Action=UpdateScalingParameters',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateScalingParameters'),
        Version: Type.Literal('2013-01-01'),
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
