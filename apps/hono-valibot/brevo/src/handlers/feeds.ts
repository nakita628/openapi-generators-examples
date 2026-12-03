import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    sValidator(
      'query',
      v.object({
        search: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        authType: v.optional(v.picklist(['basic', 'token', 'noAuth'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the feed'),
          v.metadata({ examples: ['Product Catalog Feed'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the external data source'),
          v.metadata({ examples: ['https://api.example.com/products'] }),
        ),
        authType: v.pipe(
          v.optional(v.picklist(['basic', 'token', 'noAuth']), 'noAuth'),
          v.description('Authentication type for accessing the feed'),
          v.metadata({ examples: ['token'] }),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description("Username for basic authentication (required if authType is 'basic')"),
            v.metadata({ examples: ['api_user'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description("Password for basic authentication (required if authType is 'basic')"),
            v.metadata({ examples: ['secure_pass123'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description("Token for token-based authentication (required if authType is 'token')"),
            v.metadata({ examples: ['token_abc123'] }),
          ),
        ),
        maxRetries: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 5),
          v.description('Maximum number of retry attempts for failed requests'),
          v.metadata({ examples: [3] }),
        ),
        cache: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to cache the feed response'),
          v.metadata({ examples: [true] }),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Header name'),
                  v.metadata({ examples: ['Authorization'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Header value'),
                  v.metadata({ examples: ['Bearer xyz789'] }),
                ),
              }),
            ),
            v.description('Custom HTTP headers for the feed request'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/:uuid',
    sValidator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feeds/:uuid',
    sValidator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the feed'),
            v.metadata({ examples: ['Updated Product Catalog'] }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the external data source'),
            v.metadata({ examples: ['https://api.newstore.com/products/v2'] }),
          ),
          authType: v.pipe(
            v.picklist(['basic', 'token', 'noAuth']),
            v.description('Authentication type for accessing the feed'),
            v.metadata({ examples: ['token'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('Username for basic authentication'),
            v.metadata({ examples: ['apiuser'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('Password for basic authentication'),
            v.metadata({ examples: ['newsecurepass456'] }),
          ),
          token: v.pipe(
            v.string(),
            v.description('Token for token-based authentication'),
            v.metadata({ examples: ['newabc123token789'] }),
          ),
          headers: v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Header name'),
                  v.metadata({ examples: ['X-API-Version'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Header value'),
                  v.metadata({ examples: ['v2'] }),
                ),
              }),
            ),
            v.description('Custom HTTP headers for the feed request'),
          ),
          maxRetries: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description('Maximum number of retry attempts for failed requests'),
            v.metadata({ examples: [3] }),
          ),
          cache: v.pipe(
            v.boolean(),
            v.description('Whether to cache the feed response'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feeds/:uuid',
    sValidator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
