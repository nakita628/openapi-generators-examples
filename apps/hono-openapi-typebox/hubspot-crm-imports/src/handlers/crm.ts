import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionResponseSchema,
  CollectionResponsePublicImportErrorForwardPagingSchema,
  CollectionResponsePublicImportResponseForwardPagingSchema,
  PublicImportResponseSchema,
  ErrorResponse,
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

export const crmHandler = new Hono()
  .get(
    '/crm/imports/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Imports',
      description:
        'Retrieve a list of imports in your HubSpot account. This endpoint allows you to view the imports that have been processed, providing details about each import. It supports pagination to navigate through large sets of import data.',
      operationId: 'get-/crm/imports/2026-09_/crm/imports/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponsePublicImportResponseForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/imports/2026-09',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create Import',
      description:
        'Create a new import in your HubSpot account by uploading files and specifying import settings. This endpoint allows you to initiate the import process by providing the necessary files and configuration details.',
      operationId: 'post-/crm/imports/2026-09_/crm/imports/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicImportResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.import'] }],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            files: Type.Optional(Type.String({ examples: [null] })),
            importRequest: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/imports/2026-09/:importId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get the information on any import',
      description: 'A complete summary of an import record, including any updates.',
      operationId: 'get-/crm/imports/2026-09/{importId}_/crm/imports/v3/{importId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicImportResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          importId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/imports/2026-09/:importId/cancel',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Cancel an active import',
      description: 'This allows a developer to cancel an active import.',
      operationId: 'post-/crm/imports/2026-09/{importId}/cancel_/crm/imports/v3/{importId}/cancel',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActionResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.import'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          importId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/imports/2026-09/:importId/errors',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve errors for a specific import',
      description:
        'Retrieves detailed error records for a specific import operation, enabling you to identify and troubleshoot records that failed during processing.',
      operationId: 'get-/crm/imports/2026-09/{importId}/errors_/crm/imports/v3/{importId}/errors',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponsePublicImportErrorForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          importId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          includeErrorMessage: Type.Optional(
            Codec(
              Type.String({
                examples: [null],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeRowData: Type.Optional(
            Codec(
              Type.String({
                examples: [null],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
