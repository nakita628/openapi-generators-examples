import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    sValidator(
      'json',
      v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.description('What collection this permission applies to.'),
            v.metadata({ examples: ['customers'] }),
          ),
          comment: v.pipe(
            v.picklist(['none', 'create', 'update', 'full']),
            v.description('If the user can post comments.'),
          ),
          create: v.pipe(
            v.picklist(['none', 'full']),
            v.description('If the user can create items.'),
          ),
          delete: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          explain: v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
          read: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
          role: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the role this permission applies to.'),
            v.metadata({ examples: [3] }),
          ),
          read_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies read access for specific fields.'),
            v.metadata({ examples: [['featured_image']] }),
          ),
          status: v.pipe(v.string(), v.description('What status this permission applies to.')),
          status_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies specific statuses to be used.'),
          ),
          update: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          write_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/permissions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/permissions',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          keys: v.array(v.string()),
          data: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.description('What collection this permission applies to.'),
                v.metadata({ examples: ['customers'] }),
              ),
              comment: v.pipe(
                v.picklist(['none', 'create', 'update', 'full']),
                v.description('If the user can post comments.'),
              ),
              create: v.pipe(
                v.picklist(['none', 'full']),
                v.description('If the user can create items.'),
              ),
              delete: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              explain: v.pipe(
                v.picklist(['none', 'create', 'update', 'always']),
                v.description(
                  'If the user is required to leave a comment explaining what was changed.',
                ),
              ),
              read: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can read items.'),
              ),
              role: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the role this permission applies to.'),
                v.metadata({ examples: [3] }),
              ),
              read_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies read access for specific fields.'),
                v.metadata({ examples: [['featured_image']] }),
              ),
              status: v.pipe(v.string(), v.description('What status this permission applies to.')),
              status_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies specific statuses to be used.'),
              ),
              update: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              write_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies write access for specific fields.'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/permissions/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/permissions/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          collection: v.pipe(
            v.object({}),
            v.description('What collection this permission applies to.'),
          ),
          comment: v.pipe(
            v.picklist(['none', 'create', 'update']),
            v.description('If the user can post comments. `full`.'),
          ),
          create: v.pipe(
            v.picklist(['none', 'full']),
            v.description('If the user can create items.'),
          ),
          delete: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          explain: v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
          read: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
          read_field_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies read access for specific fields.'),
          ),
          role: v.pipe(
            v.object({}),
            v.description('Unique identifier of the role this permission applies to.'),
          ),
          status: v.pipe(v.object({}), v.description('What status this permission applies to.')),
          status_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies specific statuses to be used.'),
          ),
          update: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          write_field_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
