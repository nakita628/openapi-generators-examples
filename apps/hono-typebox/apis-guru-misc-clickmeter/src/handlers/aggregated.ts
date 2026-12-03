import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const aggregatedHandler = new Hono()
  .get(
    '/aggregated',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Union([
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('last12months'),
          Type.Literal('lastyear'),
          Type.Literal('currentyear'),
          Type.Literal('beginning'),
          Type.Literal('custom'),
        ]),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        hourly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        onlyFavorites: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/list',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Union([
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('last12months'),
          Type.Literal('lastyear'),
          Type.Literal('currentyear'),
          Type.Literal('beginning'),
          Type.Literal('custom'),
        ]),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        groupBy: Type.Optional(Type.Union([Type.Literal('week'), Type.Literal('month')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/conversions',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Union([
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('last12months'),
          Type.Literal('lastyear'),
          Type.Literal('currentyear'),
          Type.Literal('beginning'),
          Type.Literal('custom'),
        ]),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
        sortBy: Type.Optional(Type.String()),
        sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        textSearch: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/datapoints',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Union([
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('last12months'),
          Type.Literal('lastyear'),
          Type.Literal('currentyear'),
          Type.Literal('beginning'),
          Type.Literal('custom'),
        ]),
        type: Type.Union([Type.Literal('tp'), Type.Literal('tl')]),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('deleted'),
            Type.Literal('active'),
            Type.Literal('paused'),
            Type.Literal('spam'),
          ]),
        ),
        tag: Type.Optional(Type.String()),
        favourite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sortBy: Type.Optional(Type.String()),
        sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        groupId: Type.Optional(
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
        textSearch: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/groups',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Union([
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('last12months'),
          Type.Literal('lastyear'),
          Type.Literal('currentyear'),
          Type.Literal('beginning'),
          Type.Literal('custom'),
        ]),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
        tag: Type.Optional(Type.String()),
        favourite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sortBy: Type.Optional(Type.String()),
        sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        textSearch: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
