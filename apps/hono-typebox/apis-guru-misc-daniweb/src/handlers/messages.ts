import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const messagesHandler = new Hono()
  .post(
    '/messages/metadata/filters',
    tbValidator(
      'form',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_0_key: Type.Optional(Type.String()),
        'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_1_key: Type.Optional(Type.String()),
        'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_2_key: Type.Optional(Type.String()),
        'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/messages/:ID',
    tbValidator(
      'param',
      Type.Object({
        ID: Type.Array(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { maxItems: 100 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  .post(
    '/messages/:ID/metadata',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        metadata_0_key: Type.Optional(Type.String()),
        metadata_0_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_1_key: Type.Optional(Type.String()),
        metadata_1_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_2_key: Type.Optional(Type.String()),
        metadata_2_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata/collections',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
