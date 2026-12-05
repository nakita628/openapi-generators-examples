import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FileExtractRequestSchema } from '../components'

export const cmsHandler = new Hono()
  .post(
    '/cms/source-code/2026-09/extract/async',
    tbValidator('json', FileExtractRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status',
    tbValidator(
      'param',
      Type.Object({
        taskId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Optional(Type.String({ examples: [null] })) }, { examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Optional(Type.String({ examples: [null] })) }, { examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ properties: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({ examples: [null] }),
        path: Type.String({ pattern: '.+', examples: [null] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Optional(Type.String({ examples: [null] })) }, { examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
