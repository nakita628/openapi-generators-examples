import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetApiKeyResponseSchema)),
          },
        },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        operation: ApiKeyOperationSchema,
        apiKey: Schema.StructWithRest(
          Schema.Struct({
            acl: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AclSchema)),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
              .annotate({
                description:
                  "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
                jsonSchemaExamples: [['search', 'addObject']],
              }),
            description: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('')),
            ).annotate({
              description: 'Description of an API key to help you identify this API key.',
              jsonSchemaExamples: ['Used for indexing by the CLI'],
            }),
            indexes: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
              .annotate({
                description:
                  'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
                jsonSchemaExamples: [['dev_*', 'prod_en_products']],
              }),
            maxHitsPerQuery: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
              }),
            maxQueriesPerIPPerHour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
              }),
            queryParameters: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('')),
            ).annotate({
              description:
                'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
              jsonSchemaExamples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
            }),
            referers: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
              .annotate({
                description:
                  'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
                jsonSchemaExamples: [['*algolia.com*']],
              }),
            validity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
                jsonSchemaExamples: [86400],
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'acl',
                  'description',
                  'indexes',
                  'maxHitsPerQuery',
                  'maxQueriesPerIPPerHour',
                  'queryParameters',
                  'referers',
                  'validity',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'API key object.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
