import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.strictObject({
        identifier: z
          .string()
          .meta({
            description:
              'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
        notify: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          })
          .exactOptional(),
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
    validator('param', z.object({ identifier_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
