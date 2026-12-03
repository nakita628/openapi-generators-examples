import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { JurisdictionClassificationSchema, JurisdictionIncludeSchema } from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    tbValidator(
      'query',
      Type.Object({
        classification: Type.Optional(JurisdictionClassificationSchema),
        include: Type.Optional(
          Type.Array(JurisdictionIncludeSchema, {
            description: 'Additional information to include in response.',
            default: [],
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '52' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jurisdictions/:jurisdiction_id',
    tbValidator('param', Type.Object({ jurisdiction_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(
          Type.Array(JurisdictionIncludeSchema, {
            description: 'Additional includes for the Jurisdiction response.',
            default: [],
          }),
        ),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
