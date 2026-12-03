import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  AllowlistIdentifierListResponse,
  AllowlistIdentifierResponse,
} from '../components'

export const allowlistIdentifiersHandler = new Hono()
  .get(
    '/allowlist_identifiers',
    describeRoute({
      operationId: 'ListAllowlistIdentifiers',
      summary: 'List all identifiers on the allow-list',
      description: 'Get a list of all identifiers allowed to sign up to an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': AllowlistIdentifierListResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
      },
    }),
    validator(
      'query',
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlist_identifiers',
    describeRoute({
      operationId: 'CreateAllowlistIdentifier',
      summary: 'Add identifier to the allow-list',
      description: 'Create an identifier allowed to sign up to an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': AllowlistIdentifierResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
        notify: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allowlist_identifiers/:identifier_id',
    describeRoute({
      operationId: 'DeleteAllowlistIdentifier',
      summary: 'Delete identifier from allow-list',
      description: 'Delete an identifier from the instance allow-list',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': DeletedObjectResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ identifier_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
