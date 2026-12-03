import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AbuseTicketCreateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('A_RECORD'),
            Type.Literal('CHILD_ABUSE'),
            Type.Literal('CONTENT'),
            Type.Literal('FRAUD_WIRE'),
            Type.Literal('IP_BLOCK'),
            Type.Literal('MALWARE'),
            Type.Literal('NETWORK_ABUSE'),
            Type.Literal('PHISHING'),
            Type.Literal('SPAM'),
          ]),
        ),
        closed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sourceDomainOrIp: Type.Optional(Type.String()),
        target: Type.Optional(Type.String()),
        createdStart: Type.Optional(Type.String()),
        createdEnd: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/abuse/tickets', tbValidator('json', AbuseTicketCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/abuse/tickets/:ticketId',
    tbValidator('param', Type.Object({ ticketId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
