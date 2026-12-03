import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccessRequestCreateRequestSchema } from '../components'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    tbValidator(
      'query',
      Type.Object({
        target: Type.String(),
        user: Type.Optional(Type.String()),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('approval_status'),
              Type.Literal('message'),
              Type.Literal('requester'),
              Type.Literal('requester.name'),
              Type.Literal('target'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests',
    tbValidator('json', Type.Object({ data: Type.Optional(AccessRequestCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    tbValidator('param', Type.Object({ access_request_gid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    tbValidator('param', Type.Object({ access_request_gid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
