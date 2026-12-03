import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
        filter: Type.Optional(Type.Object({})),
        filter_gt: Type.Optional(Type.Object({})),
        filter_gteq: Type.Optional(Type.Object({})),
        filter_like: Type.Optional(Type.Object({})),
        filter_lt: Type.Optional(Type.Object({})),
        filter_lteq: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'User-supplied description of API key.',
            examples: ['example'],
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'API Key expiration date',
            examples: ['2000-01-01T01:00:00Z'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          }),
        ),
        path: Type.Optional(
          Type.String({
            description: 'Folder path restriction for this api key.',
            examples: ['shared/docs'],
          }),
        ),
        permission_set: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('full'),
              Type.Literal('desktop_app'),
              Type.Literal('sync_app'),
              Type.Literal('office_integration'),
              Type.Literal('mobile_app'),
            ],
            {
              description:
                'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
              examples: ['full'],
              default: 'full',
            },
          ),
        ),
        user_id: Type.Optional(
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
    '/api_keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .delete(
    '/api_keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .patch(
    '/api_keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'User-supplied description of API key.',
            examples: ['example'],
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'API Key expiration date',
            examples: ['2000-01-01T01:00:00Z'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          }),
        ),
        permission_set: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('full'),
              Type.Literal('desktop_app'),
              Type.Literal('sync_app'),
              Type.Literal('office_integration'),
              Type.Literal('mobile_app'),
            ],
            {
              description:
                'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
              examples: ['full'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
