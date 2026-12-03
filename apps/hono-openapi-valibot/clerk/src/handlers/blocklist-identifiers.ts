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
  BlocklistIdentifierListResponse,
  BlocklistIdentifierResponse,
} from '../components'

export const blocklistIdentifiersHandler = new Hono()
  .get(
    '/blocklist_identifiers',
    describeRoute({
      operationId: 'ListBlocklistIdentifiers',
      summary: 'List all identifiers on the block-list',
      description: 'Get a list of all identifiers which are not allowed to access an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': BlocklistIdentifierListResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blocklist_identifiers',
    describeRoute({
      operationId: 'CreateBlocklistIdentifier',
      summary: 'Add identifier to the block-list',
      description: 'Create an identifier that is blocked from accessing an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': BlocklistIdentifierResponse,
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
            'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    describeRoute({
      operationId: 'DeleteBlocklistIdentifier',
      summary: 'Delete identifier from block-list',
      description: 'Delete an identifier from the instance block-list',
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
