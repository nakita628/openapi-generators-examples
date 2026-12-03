import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    tbValidator(
      'query',
      Type.Object({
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
        behavior: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors',
    tbValidator(
      'form',
      Type.Object({
        attachment_file: Type.Optional(
          Type.String({
            description:
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
          }),
        ),
        behavior: Type.String({ description: 'Behavior type.', examples: ['webhook'] }),
        description: Type.Optional(
          Type.String({ description: 'Description for this behavior.', examples: ['example'] }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name for this behavior.', examples: ['example'] }),
        ),
        path: Type.String({ description: 'Folder behaviors path.' }),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            examples: ['{"method": "GET"}'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/folders/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        recursive: Type.Optional(Type.String()),
        behavior: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors/webhook/test',
    tbValidator(
      'form',
      Type.Object({
        action: Type.Optional(
          Type.String({ description: 'action for test body', examples: ['test'] }),
        ),
        body: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Additional body parameters.',
              examples: [{ 'test-param': 'testvalue' }],
            },
          ),
        ),
        encoding: Type.Optional(
          Type.String({
            description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
            examples: ['RAW'],
          }),
        ),
        headers: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Additional request headers.',
              examples: [{ 'x-test-header': 'testvalue' }],
            },
          ),
        ),
        method: Type.Optional(
          Type.String({ description: 'HTTP method(GET or POST).', examples: ['GET'] }),
        ),
        url: Type.String({
          description: 'URL for testing the webhook.',
          examples: ['https://www.site.com/...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/:id',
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
    '/behaviors/:id',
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
    '/behaviors/:id',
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
        attachment_delete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        attachment_file: Type.Optional(
          Type.String({
            description:
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
          }),
        ),
        behavior: Type.Optional(
          Type.String({ description: 'Behavior type.', examples: ['webhook'] }),
        ),
        description: Type.Optional(
          Type.String({ description: 'Description for this behavior.', examples: ['example'] }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name for this behavior.', examples: ['example'] }),
        ),
        path: Type.Optional(Type.String({ description: 'Folder behaviors path.' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            examples: ['{"method": "GET"}'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
