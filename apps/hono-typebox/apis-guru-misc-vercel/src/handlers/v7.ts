import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          ca: Type.String({ description: 'The certificate authority' }),
          cert: Type.String({ description: 'The certificate' }),
          key: Type.String({ description: 'The certificate key' }),
          skipValidation: Type.Optional(
            Type.Boolean({ description: 'Skip validation of the certificate' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        cns: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The common names the cert should be issued for',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The cert id' }) })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The cert id to remove' }) }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
