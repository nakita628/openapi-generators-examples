import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApplicationIDSchema } from '../components'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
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
      applicationIDs: Type.Array(ApplicationIDSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Application IDs list.',
      }),
      waveID: Type.String({
        pattern: '^wave-[0-9a-zA-Z]{17}$',
        minLength: 22,
        maxLength: 22,
        description: 'Wave ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
