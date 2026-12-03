import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  SubaccountNotFoundResponse,
  ValidationErrorResponse,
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

export const subaccountsHandler = new Hono()
  .post(
    '/subaccounts/list',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'List subaccounts',
      description:
        'Get the list of subaccounts defined for the account, optionally filtered by a prefix. Returns up to a maximum of 1,000 subaccounts.',
      operationId: 'subaccounts/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/add',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Add a new subaccount',
      description:
        'Create a new subaccount with the specified configuration. The subaccount can be used to organize and track sending for different customers or purposes.',
      operationId: 'subaccounts/add',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsSubaccountSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/info',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Get subaccount information',
      description:
        'Retrieve detailed information about a specific subaccount including sending statistics and configuration.',
      operationId: 'subaccounts/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsInfoResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/update',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Update an existing subaccount',
      description:
        'Update the configuration of an existing subaccount including name, notes, and custom quota settings.',
      operationId: 'subaccounts/update',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsSubaccountSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/delete',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Delete a subaccount',
      description:
        'Delete an existing subaccount. Any email related to the subaccount will be saved, but stats will be removed and any future sending calls to this subaccount will fail.',
      operationId: 'subaccounts/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsSubaccountSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/pause',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Pause a subaccount',
      description:
        "Pause a subaccount's sending. Any future emails delivered to this subaccount will be queued for a maximum of 3 days until the subaccount is resumed.",
      operationId: 'subaccounts/pause',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsSubaccountSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsPauseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/resume',
    describeRoute({
      tags: ['Subaccounts'],
      summary: 'Resume a paused subaccount',
      description:
        "Resume a paused subaccount's sending. The subaccount will return to active status and queued emails will be processed.",
      operationId: 'subaccounts/resume',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsSubaccountSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubaccountsResumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
