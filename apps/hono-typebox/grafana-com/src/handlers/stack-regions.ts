import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    tbValidator(
      'query',
      Type.Object({
        countryCode: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        idIn: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('createdAt'),
            Type.Literal('updatedAt'),
            Type.Literal('sortOrder'),
          ]),
        ),
        orgId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        provider: Type.Optional(
          Type.Union([
            Type.Literal('aws'),
            Type.Literal('gcp'),
            Type.Literal('azure'),
            Type.Literal('fedramp-palantir'),
            Type.Literal('metal'),
          ]),
        ),
        providerRegion: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        slugIn: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    tbValidator(
      'query',
      Type.Object({
        orgId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        provider: Type.Optional(
          Type.Union([
            Type.Literal('aws'),
            Type.Literal('gcp'),
            Type.Literal('azure'),
            Type.Literal('fedramp-palantir'),
            Type.Literal('metal'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
