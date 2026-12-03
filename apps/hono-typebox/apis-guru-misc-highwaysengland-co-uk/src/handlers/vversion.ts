import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const vversionHandler = new Hono()
  .get('/v:version/areas', tbValidator('param', Type.Object({ version: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/areas/:area_Ids',
    tbValidator('param', Type.Object({ area_Ids: Type.String(), version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    tbValidator('param', Type.Object({ version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ siteId: Type.String(), start_date: Type.String(), end_date: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/overall',
    tbValidator('param', Type.Object({ version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sites: Type.String(), start_date: Type.String(), end_date: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:report_type',
    tbValidator('param', Type.Object({ report_type: Type.String(), version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sites: Type.String(),
        start_date: Type.String(),
        end_date: Type.String(),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        page_size: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportSubTypeId: Type.Optional(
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
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    tbValidator(
      'param',
      Type.Object({
        report_type: Type.String(),
        start_date: Type.String(),
        end_date: Type.String(),
        version: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sites: Type.String(),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        page_size: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportSubTypeId: Type.Optional(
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
  .get('/v:version/sites', tbValidator('param', Type.Object({ version: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sites/:site_Ids',
    tbValidator('param', Type.Object({ site_Ids: Type.String(), version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes',
    tbValidator('param', Type.Object({ version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    tbValidator(
      'param',
      Type.Object({
        siteType_Id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        version: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
