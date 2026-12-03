import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ListOrderTypeSchema,
  UseAsDraftPayloadSchema,
  UseAsRegularPayloadSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    tbValidator(
      'query',
      Type.Object({
        recent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(Type.String()),
        type_filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('TEXT_DOCUMENTS'),
              Type.Literal('PRESENTATIONS'),
              Type.Literal('SPREADSHEETS'),
              Type.Literal('PDFS'),
              Type.Literal('IMAGES'),
              Type.Literal('SUBTITLES'),
              Type.Literal('DESIGNS'),
              Type.Literal('LOCALIZATION'),
              Type.Literal('WEB'),
              Type.Literal('STYLE_GUIDES'),
              Type.Literal('GLOSSARIES'),
            ],
            { default: 'ALL' },
          ),
        ),
        language_code: Type.Optional(Type.String()),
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
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('id'),
              Type.Literal('updated_at'),
              Type.Literal('created_at'),
              Type.Literal('name'),
            ],
            { default: 'updated_at' },
          ),
        ),
        order_type: Type.Optional(Type.Intersect([ListOrderTypeSchema], { default: 'desc' })),
        'with[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('editors')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/subjects', (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId',
    tbValidator('param', Type.Object({ documentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId/progress',
    tbValidator(
      'param',
      Type.Object({
        documentId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/regenerate_preview',
    tbValidator(
      'param',
      Type.Object({
        documentId: Codec(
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
    '/documents/:documentId/similars',
    tbValidator(
      'param',
      Type.Object({
        documentId: Codec(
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
        per_page: Type.Optional(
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
        'with[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('editors')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_draft',
    tbValidator(
      'param',
      Type.Object({
        documentId: Codec(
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
    tbValidator('json', UseAsDraftPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_regular',
    tbValidator(
      'param',
      Type.Object({
        documentId: Codec(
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
    tbValidator('json', UseAsRegularPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
