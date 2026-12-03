import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  EeCreatePinRequestSchema,
  EeOffersRequestSchema,
  EeValidatePinRequestSchema,
  ItvAssignMsisdnRequestSchema,
} from '../components'

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvAssignMsisdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/offers',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EeOffersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ee/pin',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EeCreatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/pin',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EeValidatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/plans',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/plans/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/token/create', (c) => { throw new Error('Not implemented') })
