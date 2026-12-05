import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    tbValidator(
      'param',
      Type.Object({
        ObjectId: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['50'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['2'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('Name'),
              Type.Literal('Size'),
              Type.Literal('CreatedDateUtc'),
              Type.Literal('AssociationDateUtc'),
            ],
            {
              examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'],
              default: 'CreatedDateUtc',
            },
          ),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
            examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Associations/Count',
    tbValidator(
      'query',
      Type.Object({
        ObjectIds: Type.Array(
          Type.String({ format: 'uuid', examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
