import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FileUpdateInputSchema,
  FolderInputSchema,
  FolderUpdateInputSchema,
  ImportFromUrlInputSchema,
} from '../components'

export const filesHandler = new Hono()
  .post(
    '/files/2026-09/files',
    tbValidator(
      'form',
      Type.Object(
        {
          charsetHunch: Type.Optional(Type.String({ examples: [null] })),
          file: Type.Optional(Type.String({ examples: [null] })),
          fileName: Type.Optional(Type.String({ examples: [null] })),
          folderId: Type.Optional(Type.String({ examples: [null] })),
          folderPath: Type.Optional(Type.String({ examples: [null] })),
          options: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/2026-09/files/import-from-url/async',
    tbValidator('json', ImportFromUrlInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/import-from-url/async/tasks/:taskId/status',
    tbValidator('param', Type.Object({ taskId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/search',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        allowsAnonymousAccess: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        before: Type.Optional(Type.String({ examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        encoding: Type.Optional(Type.String({ examples: [null] })),
        expiresAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        expiresAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        expiresAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        extension: Type.Optional(Type.String({ examples: [null] })),
        fileMd5: Type.Optional(Type.String({ examples: [null] })),
        height: Type.Optional(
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
        heightGte: Type.Optional(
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
        heightLte: Type.Optional(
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
        idGte: Type.Optional(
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
        idLte: Type.Optional(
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
        ids: Type.Optional(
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
            { examples: [null] },
          ),
        ),
        isUsableInContent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        name: Type.Optional(Type.String({ examples: [null] })),
        parentFolderIds: Type.Optional(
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
            { examples: [null] },
          ),
        ),
        path: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        size: Type.Optional(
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
        sizeGte: Type.Optional(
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
        sizeLte: Type.Optional(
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
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        type: Type.Optional(Type.String({ examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        url: Type.Optional(Type.String({ examples: [null] })),
        width: Type.Optional(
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
        widthGte: Type.Optional(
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
        widthLte: Type.Optional(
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
    '/files/2026-09/files/stat/:path',
    tbValidator('param', Type.Object({ path: Type.String({ pattern: '.+', examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/2026-09/files/:fileId',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          charsetHunch: Type.Optional(Type.String({ examples: [null] })),
          file: Type.Optional(Type.String({ examples: [null] })),
          options: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/files/:fileId',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator('json', FileUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/download',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId/gdpr-delete',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/signed-url',
    tbValidator(
      'param',
      Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expirationSeconds: Type.Optional(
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
        size: Type.Optional(
          Type.Union(
            [
              Type.Literal('icon'),
              Type.Literal('medium'),
              Type.Literal('preview'),
              Type.Literal('thumb'),
            ],
            { examples: [null] },
          ),
        ),
        upscale: Type.Optional(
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
  .post('/files/2026-09/folders', tbValidator('json', FolderInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/2026-09/folders/search',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        before: Type.Optional(Type.String({ examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        idGte: Type.Optional(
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
        idLte: Type.Optional(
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
        ids: Type.Optional(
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
            { examples: [null] },
          ),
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
        name: Type.Optional(Type.String({ examples: [null] })),
        parentFolderIds: Type.Optional(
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
            { examples: [null] },
          ),
        ),
        path: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
    ),
    tbValidator('json', FolderUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderPath',
    tbValidator(
      'param',
      Type.Object({ folderPath: Type.String({ pattern: '.+', examples: [null] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderPath',
    tbValidator(
      'param',
      Type.Object({ folderPath: Type.String({ pattern: '.+', examples: [null] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
