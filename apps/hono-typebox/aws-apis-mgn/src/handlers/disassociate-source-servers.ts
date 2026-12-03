import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SourceServerIDSchema } from '../components'

export const disassociateSourceServersHandler = new Hono().post(
  '/DisassociateSourceServers',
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
  tbValidator(
    'json',
    Type.Object({
      applicationID: Type.String({
        pattern: '^app-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description: 'Application ID.',
      }),
      sourceServerIDs: Type.Array(SourceServerIDSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Source server IDs list.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
