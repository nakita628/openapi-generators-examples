import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const earlyDayMotionsHandler = new Hono().get(
  '/EarlyDayMotions/list',
  tbValidator(
    'query',
    Type.Object({
      'parameters.edmIds': Type.Optional(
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
      'parameters.uINWithAmendmentSuffix': Type.Optional(Type.String()),
      'parameters.searchTerm': Type.Optional(Type.String()),
      'parameters.currentStatusDateStart': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.currentStatusDateEnd': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.isPrayer': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'parameters.memberId': Type.Optional(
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
      'parameters.includeSponsoredByMember': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'parameters.tabledStartDate': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.tabledEndDate': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.statuses': Type.Optional(
        Type.Array(Type.Union([Type.Literal('Published'), Type.Literal('Withdrawn')])),
      ),
      'parameters.orderBy': Type.Optional(
        Type.Union([
          Type.Literal('DateTabledAsc'),
          Type.Literal('DateTabledDesc'),
          Type.Literal('TitleAsc'),
          Type.Literal('TitleDesc'),
          Type.Literal('SignatureCountAsc'),
          Type.Literal('SignatureCountDesc'),
        ]),
      ),
      'parameters.skip': Type.Optional(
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
      'parameters.take': Type.Optional(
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
