import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceErrorSchema,
  UpdateAccountHolderRequestSchema,
  UpdateAccountHolderResponseSchema,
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

export const updateAccountHolderHandler = new Hono().post(
  '/updateAccountHolder',
  describeRoute({
    tags: ['Account holders'],
    summary: 'Update an account holder',
    description:
      'Updates the `accountHolderDetails` and `processingTier` of an account holder, and adds bank accounts and shareholders.\n\nWhen updating `accountHolderDetails`, parameters that are not included in the request are left unchanged except for the following object:\n\n* `metadata`: Updating the metadata replaces the entire object. This means that to update an existing key-value pair, you must provide the changes, as well as other existing key-value pairs.\n\nWhen updating any field in the following objects, you must submit all the fields required for validation:\n\n * `address`\n\n* `fullPhoneNumber`\n\n* `bankAccountDetails.BankAccountDetail`\n\n* `businessDetails.shareholders.ShareholderContact`\n\n For example, to update the `address.postalCode`, you must also submit the `address.country`, `.city`, `.street`, `.postalCode`, and possibly `.stateOrProvince` so that the address can be validated.\n\nTo add a bank account or shareholder, provide the bank account or shareholder details without a `bankAccountUUID` or a `shareholderCode`.\n\n',
    operationId: 'post-updateAccountHolder',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              addShareholders: {
                $ref: '#/components/examples/post-updateAccountHolder-addShareholders-200',
              },
              bankAccountDetails: {
                $ref: '#/components/examples/post-updateAccountHolder-bankAccountDetails-200',
              },
              businessDetails: {
                $ref: '#/components/examples/post-updateAccountHolder-businessDetails-200',
              },
              general: { $ref: '#/components/examples/post-updateAccountHolder-general-200' },
            },
            schema: resolver(toStandardSchemaV1(UpdateAccountHolderResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateAccountHolderResponseSchema)),
          },
        },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(UpdateAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
