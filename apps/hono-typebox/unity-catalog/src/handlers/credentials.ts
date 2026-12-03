import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateCredentialRequestSchema,
  UpdateCredentialRequestSchema,
  CredentialPurposeSchema,
} from '../components'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        purpose: Type.Optional(CredentialPurposeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credentials', tbValidator('json', CreateCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/credentials/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/credentials/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credentials/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', UpdateCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
