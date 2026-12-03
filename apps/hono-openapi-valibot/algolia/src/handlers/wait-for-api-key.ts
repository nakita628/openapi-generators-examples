import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AclSchema,
  GetApiKeyResponseSchema,
  ApiKeyOperationSchema,
  IndexNotFoundResponse,
} from '../components'

export const waitForApiKeyHandler = new Hono().get(
  '/waitForApiKey',
  describeRoute({
    tags: ['search'],
    operationId: 'waitForApiKey',
    summary: 'Wait for an API key operation',
    description: 'Waits for an API key to be added, updated, or deleted.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(GetApiKeyResponseSchema) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    v.object({
      key: v.string(),
      operation: ApiKeyOperationSchema,
      apiKey: v.optional(
        v.pipe(
          v.strictObject({
            acl: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AclSchema),
                ),
                [],
              ),
              v.description(
                "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
              ),
              v.metadata({ examples: [['search', 'addObject']] }),
            ),
            description: v.pipe(
              v.optional(v.string(), ''),
              v.description('Description of an API key to help you identify this API key.'),
              v.metadata({ examples: ['Used for indexing by the CLI'] }),
            ),
            indexes: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                [],
              ),
              v.description(
                'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
              ),
              v.metadata({ examples: [['dev_*', 'prod_en_products']] }),
            ),
            maxHitsPerQuery: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.description(
                'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
              ),
              v.metadata({ default: 0 }),
            ),
            maxQueriesPerIPPerHour: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.description(
                "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
              ),
              v.metadata({ default: 0 }),
            ),
            queryParameters: v.pipe(
              v.optional(v.string(), ''),
              v.description(
                'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
              ),
              v.metadata({ examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'] }),
            ),
            referers: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                [],
              ),
              v.description(
                'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
              ),
              v.metadata({ examples: [['*algolia.com*']] }),
            ),
            validity: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.description(
                "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
              ),
              v.metadata({ examples: [86400], default: 0 }),
            ),
          }),
          v.description('API key object.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
