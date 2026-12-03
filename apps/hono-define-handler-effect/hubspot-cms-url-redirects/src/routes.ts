import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'The cursor value indicating where to begin fetching the next page of results in a paginated collection.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional URL for directly accessing the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const UrlMappingSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the URL mapping was initially created.',
    jsonSchemaExamples: [null],
  }),
  destination: Schema.String.annotate({
    description:
      'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of this URL redirect.',
    jsonSchemaExamples: [null],
  }),
  isMatchFullUrl: Schema.Boolean.annotate({
    description: 'Whether the `routePrefix` should match on the entire URL, including the domain.',
    jsonSchemaExamples: [null],
  }),
  isMatchQueryString: Schema.Boolean.annotate({
    description:
      'Whether the `routePrefix` should match on the entire URL path, including the query string.',
    jsonSchemaExamples: [null],
  }),
  isOnlyAfterNotFound: Schema.Boolean.annotate({
    description:
      "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
    jsonSchemaExamples: [null],
  }),
  isPattern: Schema.Boolean.annotate({
    description: 'Whether the `routePrefix` should match based on pattern.',
    jsonSchemaExamples: [null],
  }),
  isProtocolAgnostic: Schema.Boolean.annotate({
    description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
    jsonSchemaExamples: [null],
  }),
  isTrailingSlashOptional: Schema.Boolean.annotate({
    description: 'Whether a trailing slash will be ignored.',
    jsonSchemaExamples: [null],
  }),
  precedence: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
    jsonSchemaExamples: [null],
  }),
  redirectStyle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
    jsonSchemaExamples: [null],
  }),
  routePrefix: Schema.String.annotate({
    description: 'The target incoming URL, path, or pattern to match for redirection.',
    jsonSchemaExamples: [null],
  }),
  updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the URL mapping was last modified.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type UrlMapping = Schema.Schema.Type<typeof UrlMappingSchema>

export const CollectionResponseWithTotalUrlMappingForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(UrlMappingSchema).annotate({
    description: 'An array of UrlMapping objects, each representing a specific URL mapping.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of URL mappings available.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalUrlMappingForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseWithTotalUrlMappingForwardPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const UrlMappingCreateRequestBodySchema = Schema.Struct({
  destination: Schema.String.annotate({
    description:
      'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
    jsonSchemaExamples: [null],
  }),
  isMatchFullUrl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the `routePrefix` should match on the entire URL, including the domain.',
      jsonSchemaExamples: [null],
    }),
  ),
  isMatchQueryString: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the `routePrefix` should match on the entire URL path, including the query string.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOnlyAfterNotFound: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
      jsonSchemaExamples: [null],
    }),
  ),
  isPattern: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the `routePrefix` should match based on pattern.',
      jsonSchemaExamples: [null],
    }),
  ),
  isProtocolAgnostic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
      jsonSchemaExamples: [null],
    }),
  ),
  isTrailingSlashOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether a trailing slash will be ignored.',
      jsonSchemaExamples: [null],
    }),
  ),
  precedence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
      jsonSchemaExamples: [null],
    }),
  ),
  redirectStyle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
    jsonSchemaExamples: [null],
  }),
  routePrefix: Schema.String.annotate({
    description: 'The target incoming URL, path, or pattern to match for redirection.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type UrlMappingCreateRequestBody = Schema.Schema.Type<
  typeof UrlMappingCreateRequestBodySchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { content: '' },
    },
  },
  'x-hubspot-app-availability': { content: { portal: ['public', 'private'], developer: false } },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsUrlRedirects202609Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalUrlMappingForwardPagingSchema),
})

export const postCmsUrlRedirects202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(UrlMappingCreateRequestBodySchema),
  response: Schema.toStandardSchemaV1(UrlMappingSchema),
})

export const getCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const postCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const getCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const deleteCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(UrlMappingSchema),
})

export const deleteCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(UrlMappingSchema),
  response: Schema.toStandardSchemaV1(UrlMappingSchema),
})
