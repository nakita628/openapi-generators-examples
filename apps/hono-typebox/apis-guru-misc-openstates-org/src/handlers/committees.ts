import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  OrgClassificationSchema,
} from '../components'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    tbValidator(
      'query',
      Type.Object({
        jurisdiction: Type.Optional(
          Type.String({ description: 'Filter by jurisdiction name or ID.' }),
        ),
        classification: Type.Optional(CommitteeClassificationSchema),
        parent: Type.Optional(
          Type.String({ description: 'ocd-organization ID of parent committee.' }),
        ),
        chamber: Type.Optional(OrgClassificationSchema),
        include: Type.Optional(
          Type.Array(CommitteeIncludeSchema, {
            description: 'Additional includes for the Committee response.',
            default: [],
          }),
        ),
        apikey: Type.Optional(Type.String()),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    tbValidator('param', Type.Object({ committee_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(
          Type.Array(CommitteeIncludeSchema, {
            description: 'Additional includes for the Committee response.',
            default: [],
          }),
        ),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
