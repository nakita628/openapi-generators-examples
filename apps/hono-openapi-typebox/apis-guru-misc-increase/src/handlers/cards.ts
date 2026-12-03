import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CardSchema,
  CardDetailsSchema,
  CardListSchema,
  CreateACardParametersSchema,
  ErrorSchema,
  UpdateACardParametersSchema,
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

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      operationId: 'list_cards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardListSchema)) } },
          description: 'Card List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Cards',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          account_id: Type.Optional(
            Type.String({
              description: 'Filter Cards to ones belonging to the specified Account.',
            }),
          ),
          'created_at.after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards',
    describeRoute({
      operationId: 'create_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a Card',
    }),
    validator('json', toStandardSchemaV1(CreateACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id',
    describeRoute({
      operationId: 'retrieve_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Card',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ card_id: Type.String({ description: 'The identifier of the Card.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cards/:card_id',
    describeRoute({
      operationId: 'update_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Update a Card',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ card_id: Type.String({ description: 'The card identifier.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id/details',
    describeRoute({
      operationId: 'retrieve_sensitive_details_for_a_card',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CardDetailsSchema)) },
          },
          description: 'Card Details',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve sensitive details for a Card',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          card_id: Type.String({
            description: 'The identifier of the Card to retrieve details for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
