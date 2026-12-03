import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddOnsPaginatedSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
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

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'List all add-ons',
      description: 'This endpoint is used to list all existing add-ons.',
      operationId: 'findAllAddOns',
      responses: {
        '200': {
          description: 'Add-ons',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddOnsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Create an add-on',
      description:
        'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
      operationId: 'createAddOn',
      responses: {
        '200': {
          description: 'Add-on created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddOnSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(AddOnCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Retrieve an add-on',
      description: 'This endpoint is used to retrieve a specific add-on.',
      operationId: 'findAddOn',
      responses: {
        '200': {
          description: 'Add-on',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddOnSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Update an add-on',
      description: 'This endpoint is used to update an existing add-on.',
      operationId: 'updateAddOn',
      responses: {
        '200': {
          description: 'Add-on updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddOnSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    ),
    validator('json', toStandardSchemaV1(AddOnUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Delete an add-on',
      description:
        'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
      operationId: 'destroyAddOn',
      responses: {
        '200': {
          description: 'Add-on deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddOnSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
