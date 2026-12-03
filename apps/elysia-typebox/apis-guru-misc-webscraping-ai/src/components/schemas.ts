import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    remaining_api_calls: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Remaining API calls quota' }),
    ),
    remaining_concurrency: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Remaining concurrent requests' }),
    ),
    resets_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Next billing cycle start time (UNIX timestamp)',
      }),
    ),
  },
  { title: 'Account limits info' },
)

export const ErrorSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Error description' })) },
  { title: 'Generic error' },
)

export const PageErrorSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Response HTTP status code (403, 500, etc)',
      }),
    ),
    status_message: t.Optional(t.String({ description: 'Response HTTP status message' })),
  },
  { title: 'Non-2xx and non-404 HTTP status code on the target page' },
)

export const SelectedAreasSchema = t.Array(t.String(), {
  title: 'HTML for selected page areas',
  description: 'Array of elements matched by selectors',
})
