import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BoardCreateSchema,
  BoardPrivacyFilterSchema,
  BoardSectionCreateSchema,
  BoardSectionUpdateWithRequiredBodySchema,
  BoardWithUpdatePrivacyUpdateSchema,
  CreativeTypeSchema,
} from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        privacy: Type.Optional(BoardPrivacyFilterSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', BoardCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', BoardWithUpdatePrivacyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/pins',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        creative_types: Type.Optional(Type.Array(CreativeTypeSchema)),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        pin_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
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
    '/boards/:board_id/sections',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:board_id/sections',
    tbValidator('param', Type.Object({ board_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', BoardSectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id/sections/:section_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.String({ pattern: '^\\d+$' }),
        section_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id/sections/:section_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.String({ pattern: '^\\d+$' }),
        section_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', BoardSectionUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections/:section_id/pins',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.String({ pattern: '^\\d+$' }),
        section_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
