import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CommitteeMeetingSchema, CommitteeMeetingDetailSchema } from '../components'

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

export const committeeMeetingHandler = new Hono()
  .get(
    '/committee-meeting',
    describeRoute({
      operationId: 'getCommitteeMeetings',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings.',
      description: 'Returns a list of committee meetings.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          fromDateTime: Type.Optional(Type.String()),
          toDateTime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress',
    describeRoute({
      operationId: 'getCommitteeMeetingsByCongress',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings filtered by the specified congress.',
      description: 'Returns a list of committee meetings filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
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
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          fromDateTime: Type.Optional(Type.String()),
          toDateTime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress/:chamber',
    describeRoute({
      operationId: 'getCommitteeMeetingsByCongressAndChamber',
      tags: ['committee-meeting'],
      summary:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CommitteeMeetingSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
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
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          chamber: Type.Union([
            Type.Literal('house'),
            Type.Literal('senate'),
            Type.Literal('joint'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          fromDateTime: Type.Optional(Type.String()),
          toDateTime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress/:chamber/:eventId',
    describeRoute({
      operationId: 'getCommitteeMeetingByCongressChamberAndEventId',
      tags: ['committee-meeting'],
      summary: 'Returns detailed information for a specified committee meeting.',
      description: 'Returns detailed information for a specified committee meeting.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommitteeMeetingDetailSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(CommitteeMeetingDetailSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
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
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          chamber: Type.Union([
            Type.Literal('house'),
            Type.Literal('senate'),
            Type.Literal('joint'),
          ]),
          eventId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
