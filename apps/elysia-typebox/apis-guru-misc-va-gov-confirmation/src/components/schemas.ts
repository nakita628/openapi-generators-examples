import { t } from 'elysia'

export const APIErrorSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ example: '103' })),
          detail: t.Optional(t.String({ example: 'Detailed error message' })),
          status: t.Optional(t.String({ example: '400' })),
          title: t.Optional(t.String({ example: 'Error title' })),
        }),
      ),
    ),
  },
  { description: 'API invocation or processing error' },
)

export const AuthorizationErrorSchema = t.Object(
  { message: t.Optional(t.String({ example: 'No API key found in request' })) },
  { description: 'API Platform authorization (API token) error' },
)

export const VeteranStatusConfirmationSchema = t.Object(
  {
    veteran_status: t.Optional(
      t.UnionEnum(['confirmed', 'not confirmed'], {
        description:
          'Whether the system could confirm the Veteran status of an individual based on traits\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Veteran status confirmation for an individual' },
)

export const VeteranStatusRequestSchema = t.Object(
  {
    birth_date: t.String({
      example: '1965-01-01',
      description: 'Birth date for the person of interest in any valid ISO8601 format',
    }),
    first_name: t.String({ example: 'John', description: 'First name for the person of interest' }),
    gender: t.Optional(
      t.UnionEnum(['M', 'F'], {
        example: 'M',
        description: 'Optional gender of M or F for the person of interest',
        default: undefined,
      }),
    ),
    last_name: t.String({ example: 'Doe', description: 'Last name for the person of interest' }),
    middle_name: t.Optional(
      t.String({
        example: 'Theodore',
        description: 'Optional middle name for the person of interest',
      }),
    ),
    ssn: t.String({
      example: '555-55-5555',
      description: 'Social Security Number for the person of interest with or without dashes',
    }),
  },
  { description: "Attributes required to retrieve a Veteran's status" },
)
