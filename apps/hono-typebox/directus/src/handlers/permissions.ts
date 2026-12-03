import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupBy: Type.Optional(Type.Array(Type.String())),
        export: Type.Optional(
          Type.Union([
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('yaml'),
          ]),
        ),
        backlink: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    tbValidator(
      'json',
      Type.Object({
        collection: Type.Optional(
          Type.String({
            description: 'What collection this permission applies to.',
            examples: ['customers'],
          }),
        ),
        comment: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('create'),
              Type.Literal('update'),
              Type.Literal('full'),
            ],
            { description: 'If the user can post comments.' },
          ),
        ),
        create: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('full')], {
            description: 'If the user can create items.',
          }),
        ),
        delete: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can update items.' },
          ),
        ),
        explain: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('create'),
              Type.Literal('update'),
              Type.Literal('always'),
            ],
            {
              description:
                'If the user is required to leave a comment explaining what was changed.',
            },
          ),
        ),
        read: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can read items.' },
          ),
        ),
        role: Type.Optional(
          Type.Integer({
            description: 'Unique identifier of the role this permission applies to.',
            examples: [3],
          }),
        ),
        read_field_blacklist: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Explicitly denies read access for specific fields.',
            examples: [['featured_image']],
          }),
        ),
        status: Type.Optional(
          Type.String({ description: 'What status this permission applies to.' }),
        ),
        status_blacklist: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Explicitly denies specific statuses to be used.',
          }),
        ),
        update: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can update items.' },
          ),
        ),
        write_field_blacklist: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Explicitly denies write access for specific fields.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/permissions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/permissions',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        keys: Type.Optional(Type.Array(Type.String())),
        data: Type.Optional(
          Type.Object({
            collection: Type.Optional(
              Type.String({
                description: 'What collection this permission applies to.',
                examples: ['customers'],
              }),
            ),
            comment: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('create'),
                  Type.Literal('update'),
                  Type.Literal('full'),
                ],
                { description: 'If the user can post comments.' },
              ),
            ),
            create: Type.Optional(
              Type.Union([Type.Literal('none'), Type.Literal('full')], {
                description: 'If the user can create items.',
              }),
            ),
            delete: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('mine'),
                  Type.Literal('role'),
                  Type.Literal('full'),
                ],
                { description: 'If the user can update items.' },
              ),
            ),
            explain: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('create'),
                  Type.Literal('update'),
                  Type.Literal('always'),
                ],
                {
                  description:
                    'If the user is required to leave a comment explaining what was changed.',
                },
              ),
            ),
            read: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('mine'),
                  Type.Literal('role'),
                  Type.Literal('full'),
                ],
                { description: 'If the user can read items.' },
              ),
            ),
            role: Type.Optional(
              Type.Integer({
                description: 'Unique identifier of the role this permission applies to.',
                examples: [3],
              }),
            ),
            read_field_blacklist: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Explicitly denies read access for specific fields.',
                examples: [['featured_image']],
              }),
            ),
            status: Type.Optional(
              Type.String({ description: 'What status this permission applies to.' }),
            ),
            status_blacklist: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Explicitly denies specific statuses to be used.',
              }),
            ),
            update: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('mine'),
                  Type.Literal('role'),
                  Type.Literal('full'),
                ],
                { description: 'If the user can update items.' },
              ),
            ),
            write_field_blacklist: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Explicitly denies write access for specific fields.',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/permissions/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/permissions/:id',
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
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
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
    '/permissions/:id',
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
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        collection: Type.Optional(
          Type.Object({}, { description: 'What collection this permission applies to.' }),
        ),
        comment: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('create'), Type.Literal('update')], {
            description: 'If the user can post comments. `full`.',
          }),
        ),
        create: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('full')], {
            description: 'If the user can create items.',
          }),
        ),
        delete: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can update items.' },
          ),
        ),
        explain: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('create'),
              Type.Literal('update'),
              Type.Literal('always'),
            ],
            {
              description:
                'If the user is required to leave a comment explaining what was changed.',
            },
          ),
        ),
        read: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can read items.' },
          ),
        ),
        read_field_blacklist: Type.Optional(
          Type.Object({}, { description: 'Explicitly denies read access for specific fields.' }),
        ),
        role: Type.Optional(
          Type.Object(
            {},
            { description: 'Unique identifier of the role this permission applies to.' },
          ),
        ),
        status: Type.Optional(
          Type.Object({}, { description: 'What status this permission applies to.' }),
        ),
        status_blacklist: Type.Optional(
          Type.Object({}, { description: 'Explicitly denies specific statuses to be used.' }),
        ),
        update: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('mine'),
              Type.Literal('role'),
              Type.Literal('full'),
            ],
            { description: 'If the user can update items.' },
          ),
        ),
        write_field_blacklist: Type.Optional(
          Type.Object({}, { description: 'Explicitly denies write access for specific fields.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
