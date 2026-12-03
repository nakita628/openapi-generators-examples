import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKeyNotFoundSchema,
  ErrorSecretIDNotFoundSchema,
  SecretInfoSchema,
  SecretMgmtLinksSchema,
} from '../../components/schemas'

export const AccountsModel = {
  retrieveAPISecretsParams: t.Object({ api_key: t.String() }),
  retrieveAPISecretsResponse200: t.Object({
    _embedded: t.Optional(
      t.Object(
        { secrets: t.Optional(t.Array(SecretInfoSchema, { description: 'Array of API secrets' })) },
        { description: 'The single `secrets` key returns an array of API secrets' },
      ),
    ),
    _links: t.Optional(SecretMgmtLinksSchema),
  }),
  retrieveAPISecretsResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'You did not provide correct credentials.',
        description: 'More detail regarding this error, including the expected value',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Unauthorized', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors#unauthorized',
        description: 'URL for further information',
      }),
    ),
  }),
  createAPISecretParams: t.Object({ api_key: t.String() }),
  createAPISecretResponse400: t.Object({
    detail: t.Optional(
      t.String({
        example: 'The request failed due to secret validation errors',
        description: 'More detail regarding this error, including the API key supplied',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    invalid_parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'secret', description: 'Field name' })),
          reason: t.Optional(
            t.String({
              example: 'Does not meet complexity requirements',
              description: 'Explanation of why parameter is considered invalid',
            }),
          ),
        }),
        {
          description:
            'Array of the parameters that are considered invalid, and explanations of why',
        },
      ),
    ),
    title: t.Optional(
      t.String({ example: 'Bad Request', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors/account/secret-management#validation',
        description: 'URL for further information',
      }),
    ),
  }),
  createAPISecretResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'You did not provide correct credentials.',
        description: 'More detail regarding this error, including the expected value',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Unauthorized', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors#unauthorized',
        description: 'URL for further information',
      }),
    ),
  }),
  retrieveAPISecretParams: t.Object({ api_key: t.String(), secret_id: t.String() }),
  retrieveAPISecretResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'You did not provide correct credentials.',
        description: 'More detail regarding this error, including the expected value',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Unauthorized', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors#unauthorized',
        description: 'URL for further information',
      }),
    ),
  }),
  retrieveAPISecretResponse404: t.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
  revokeAPISecretParams: t.Object({ api_key: t.String(), secret_id: t.String() }),
  revokeAPISecretResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'You did not provide correct credentials.',
        description: 'More detail regarding this error, including the expected value',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Unauthorized', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors#unauthorized',
        description: 'URL for further information',
      }),
    ),
  }),
  revokeAPISecretResponse403: t.Object({
    detail: t.Optional(
      t.String({
        example:
          'Can not delete the last secret. The account must always have at least 1 secret active at any time',
        description: 'More detail regarding this error',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Secret Deletion Forbidden', description: 'Description of the error' }),
    ),
    type: t.Optional(
      t.String({
        example:
          'https://developer.nexmo.com/api-errors/account/secret-management#delete-last-secret',
        description: 'URL for further information',
      }),
    ),
  }),
  revokeAPISecretResponse404: t.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
