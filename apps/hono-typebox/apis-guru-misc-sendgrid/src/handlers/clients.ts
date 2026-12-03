import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_type/stats',
    tbValidator(
      'param',
      Type.Object({
        client_type: Type.Union([
          Type.Literal('phone'),
          Type.Literal('tablet'),
          Type.Literal('webmail'),
          Type.Literal('desktop'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
