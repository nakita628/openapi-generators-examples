import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionDescribeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DescribeEndpointAccess',
    tbValidator(
      'query',
      Type.Object({
        ClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        ResourceOwner: Type.Optional(Type.String({ maxLength: 2147483647 })),
        EndpointName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        VpcId: Type.Optional(Type.String({ maxLength: 2147483647 })),
        MaxRecords: Type.Optional(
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
        Marker: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Action: Type.Literal('DescribeEndpointAccess'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=DescribeEndpointAccess',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeEndpointAccess'),
        Version: Type.Literal('2012-12-01'),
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
