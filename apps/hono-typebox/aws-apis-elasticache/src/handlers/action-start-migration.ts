import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema } from '../components'

export const actionStartMigrationHandler = new Hono()
  .get(
    '/#Action=StartMigration',
    tbValidator(
      'query',
      Type.Object({
        ReplicationGroupId: Type.String(),
        CustomerNodeEndpointList: Type.Array(
          Type.Object(
            {
              Address: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The address of the node endpoint' }),
                ]),
              ),
              Port: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The port of the node endpoint' }),
                ]),
              ),
            },
            { description: 'The endpoint from which data should be migrated.' },
          ),
        ),
        Action: Type.Literal('StartMigration'),
        Version: Type.Literal('2015-02-02'),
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
    '/#Action=StartMigration',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('StartMigration'), Version: Type.Literal('2015-02-02') }),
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
