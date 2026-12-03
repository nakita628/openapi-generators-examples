import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreRequestsConversionPatchBodySchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodyBatchSchema,
} from '../components'

export const conversionsHandler = new Hono()
  .get(
    '/conversions',
    tbValidator(
      'query',
      Type.Object({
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
        status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
        textSearch: Type.Optional(Type.String()),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions',
    tbValidator('json', ApiCoreDtoConversionsConversionSchema),
    tbValidator(
      'form',
      Type.Object({
        code: Type.Optional(Type.String()),
        creationDate: Type.Optional(
          Type.String({
            description: ' (A date in "YmdHis" format)',
            examples: ['20120203120530'],
          }),
        ),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        description: Type.Optional(Type.String()),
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
        name: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.Union([Type.Literal('Http'), Type.Literal('Https')])),
        value: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/aggregated/list',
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
        groupBy: Type.Optional(Type.Union([Type.Literal('week'), Type.Literal('month')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/count',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
        textSearch: Type.Optional(Type.String()),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions/:conversionId',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ApiCoreDtoConversionsConversionSchema),
    tbValidator(
      'form',
      Type.Object({
        code: Type.Optional(Type.String()),
        creationDate: Type.Optional(
          Type.String({
            description: ' (A date in "YmdHis" format)',
            examples: ['20120203120530'],
          }),
        ),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        description: Type.Optional(Type.String()),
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
        name: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.Union([Type.Literal('Http'), Type.Literal('Https')])),
        value: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversions/:conversionId',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated/list',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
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
    '/conversions/:conversionId/datapoints',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        type: Type.Optional(Type.Union([Type.Literal('tp'), Type.Literal('tl')])),
        status: Type.Optional(
          Type.Union([
            Type.Literal('deleted'),
            Type.Literal('active'),
            Type.Literal('paused'),
            Type.Literal('spam'),
          ]),
        ),
        tags: Type.Optional(Type.String()),
        textSearch: Type.Optional(Type.String()),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/batch/patch',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ApiCoreRequestsPatchBodyBatchSchema),
    tbValidator(
      'form',
      Type.Object({
        PatchRequests: Type.Optional(
          Type.Array(
            Type.Object({
              Action: Type.Optional(Type.String()),
              Id: Type.Optional(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/datapoints/count',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        textSearch: Type.Optional(Type.String()),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/patch',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ApiCoreRequestsConversionPatchBodySchema),
    tbValidator(
      'form',
      Type.Object({
        Action: Type.Optional(Type.String()),
        Id: Type.Optional(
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
        ReplaceId: Type.Optional(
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
  .get(
    '/conversions/:conversionId/hits',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeframe: Type.Union([
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('custom'),
        ]),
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
        offset: Type.Optional(Type.String()),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('spiders'),
            Type.Literal('uniques'),
            Type.Literal('nonuniques'),
            Type.Literal('conversions'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/notes',
    tbValidator(
      'param',
      Type.Object({
        conversionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ApiCoreRequestsGenericTextPatchSchema),
    tbValidator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
