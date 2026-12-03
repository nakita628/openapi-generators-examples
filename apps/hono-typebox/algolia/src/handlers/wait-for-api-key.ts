import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AclSchema, ApiKeyOperationSchema } from '../components'

export const waitForApiKeyHandler = new Hono().get(
  '/waitForApiKey',
  tbValidator(
    'query',
    Type.Object({
      key: Type.String(),
      operation: ApiKeyOperationSchema,
      apiKey: Type.Optional(
        Type.Object(
          {
            acl: Type.Optional(
              Type.Array(AclSchema, {
                description:
                  "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
                examples: [['search', 'addObject']],
                default: [],
              }),
            ),
            description: Type.Optional(
              Type.String({
                description: 'Description of an API key to help you identify this API key.',
                examples: ['Used for indexing by the CLI'],
                default: '',
              }),
            ),
            indexes: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
                examples: [['dev_*', 'prod_en_products']],
                default: [],
              }),
            ),
            maxHitsPerQuery: Type.Optional(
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
            maxQueriesPerIPPerHour: Type.Optional(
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
            queryParameters: Type.Optional(
              Type.String({
                description:
                  'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
                examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
                default: '',
              }),
            ),
            referers: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
                examples: [['*algolia.com*']],
                default: [],
              }),
            ),
            validity: Type.Optional(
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
          },
          { additionalProperties: false, description: 'API key object.' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
