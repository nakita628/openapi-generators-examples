import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object(
          {
            identifier: Type.String({
              description:
                'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ identifier_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
