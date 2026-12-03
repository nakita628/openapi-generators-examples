import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OrgClassificationSchema, PersonIncludeSchema } from '../components'

export const peopleHandler = new Hono().get(
  '/people',
  tbValidator(
    'query',
    Type.Object({
      jurisdiction: Type.Optional(
        Type.String({ description: 'Filter by jurisdiction name or id.' }),
      ),
      name: Type.Optional(Type.String({ description: 'Filter by name, case-insensitive match.' })),
      id: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Filter by id, can be specified multiple times for multiple people.',
          default: [],
        }),
      ),
      org_classification: Type.Optional(OrgClassificationSchema),
      district: Type.Optional(Type.String({ description: 'Filter by district name.' })),
      include: Type.Optional(
        Type.Array(PersonIncludeSchema, {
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
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
