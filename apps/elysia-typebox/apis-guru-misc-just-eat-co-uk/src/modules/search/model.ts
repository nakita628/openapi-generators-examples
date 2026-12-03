import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchAutocompleteByTenantParams: t.Object({ tenant: t.String() }),
  getSearchAutocompleteByTenantQuery: t.Object({
    searchTerm: t.String(),
    latlong: t.Array(t.Number({ format: 'decimal' }), { minItems: 2, maxItems: 2 }),
    limit: t.Optional(t.Number({ format: 'integer' })),
  }),
  getSearchAutocompleteByTenantResponse400: t.Object(
    {
      fault: t.Optional(
        t.Object({
          errors: t.Optional(
            t.Array(
              t.Object({
                description: t.Optional(
                  t.String({
                    description:
                      'Specific details about the error that may assist the you in resolving the issue',
                  }),
                ),
                errorCode: t.Optional(
                  t.String({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                  }),
                ),
                fields: t.Optional(
                  t.Array(t.String(), { description: 'An array of invalid query fields' }),
                ),
              }),
            ),
          ),
          faultId: t.String({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
          traceId: t.Optional(
            t.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
            }),
          ),
        }),
      ),
    },
    { description: 'A HTTP 4xx error response' },
  ),
  getSearchAutocompleteByTenantResponse503: t.Object(
    {
      fault: t.Optional(
        t.Object({
          faultId: t.String({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
          traceId: t.Optional(
            t.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
            }),
          ),
        }),
      ),
    },
    { description: 'Service Unavailable' },
  ),
  getSearchRestaurantsByTenantParams: t.Object({ tenant: t.String() }),
  getSearchRestaurantsByTenantQuery: t.Object({
    searchTerm: t.String(),
    latlong: t.Array(t.Number({ format: 'decimal' }), { minItems: 2, maxItems: 2 }),
    limit: t.Optional(t.Number({ format: 'integer' })),
  }),
  getSearchRestaurantsByTenantResponse503: t.Object(
    {
      fault: t.Optional(
        t.Object({
          faultId: t.String({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
          traceId: t.Optional(
            t.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
            }),
          ),
        }),
      ),
    },
    { description: 'Service Unavailable' },
  ),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
