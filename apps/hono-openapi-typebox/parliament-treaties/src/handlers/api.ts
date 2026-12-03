import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceSchema,
  TreatyResourceCollectionSchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    describeRoute({
      operationId: 'GetBusinessItemById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BusinessItemResourceSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BusinessItemResourceSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BusinessItemResourceSchema)) },
          },
          description: 'The requested business item',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the item doesn't exist" },
      },
      summary: 'Returns business item by ID.',
      tags: ['BusinessItem'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Type.String({ description: 'Business item with the ID specified' }),
            Type.Null(),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/GovernmentOrganisation',
    describeRoute({
      operationId: 'GetOrganisations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all government organisations.',
      tags: ['GovernmentOrganisation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SeriesMembership',
    describeRoute({
      operationId: 'GetSeriesMemberships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all series memberships.',
      tags: ['SeriesMembership'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty',
    describeRoute({
      operationId: 'GetTreaties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TreatyResourceCollectionSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(TreatyResourceCollectionSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TreatyResourceCollectionSchema)) },
          },
          description: 'A list of treaties',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of treaties.',
      tags: ['Treaty'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchText: Type.Optional(
            Type.Union([
              Type.String({ description: 'Treaties which contains the search text specified' }),
              Type.Null(),
            ]),
          ),
          GovernmentOrganisationId: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          Series: Type.Optional(SeriesMembershipTypeSchema),
          ParliamentaryProcess: Type.Optional(ParliamentaryProcessSchema),
          DebateScheduled: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          MotionToNotRatify: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          RecommendedNotRatify: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          House: Type.Optional(HouseSchema),
          Skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Take: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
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
  .get(
    '/api/Treaty/:id',
    describeRoute({
      operationId: 'GetTreatyById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TreatyResourceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TreatyResourceSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TreatyResourceSchema)) },
          },
          description: 'Details of the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the treaty can't be found" },
      },
      summary: 'Returns a treaty by ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String({ description: 'Treaty with ID specified' }), Type.Null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByTreatyId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
          },
          description: 'The business items for the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'If the treaty cannot be found' },
      },
      summary: 'Returns business items belonging to the treaty with ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Type.String({
              description: 'Business items belonging to treaty with the ID specified',
            }),
            Type.Null(),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
