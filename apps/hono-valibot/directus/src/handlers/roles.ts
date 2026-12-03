import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rolesHandler = new Hono()
  .get(
    '/roles',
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
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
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
        page: v.optional(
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
    '/roles',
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
          description: v.pipe(v.string(), v.description('Description of the role.')),
          enforce_tfa: v.pipe(
            v.boolean(),
            v.description('Whether or not this role enforces the use of 2FA.'),
          ),
          external_id: v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
          ip_access: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
          module_listing: v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the role.'),
            v.metadata({ examples: ['Interns'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles', (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles',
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
              description: v.pipe(v.string(), v.description('Description of the role.')),
              enforce_tfa: v.pipe(
                v.boolean(),
                v.description('Whether or not this role enforces the use of 2FA.'),
              ),
              external_id: v.pipe(
                v.string(),
                v.description('ID used with external services in SCIM.'),
              ),
              ip_access: v.pipe(
                v.array(v.string()),
                v.description(
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
                ),
              ),
              module_listing: v.pipe(
                v.string(),
                v.description('Custom override for the admin app module bar navigation.'),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the role.'),
                v.metadata({ examples: ['Interns'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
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
    '/roles/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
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
          description: v.pipe(v.string(), v.description('Description of the role.')),
          enforce_tfa: v.pipe(
            v.boolean(),
            v.description('Whether or not this role enforces the use of 2FA.'),
          ),
          external_id: v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
          ip_access: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
          module_listing: v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
          name: v.pipe(v.string(), v.description('Name of the role.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
