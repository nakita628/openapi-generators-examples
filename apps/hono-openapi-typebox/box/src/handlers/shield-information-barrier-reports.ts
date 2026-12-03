import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
  ShieldInformationBarrierReportsSchema,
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

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    describeRoute({
      operationId: 'get_shield_information_barrier_reports',
      summary: 'List shield information barrier reports',
      description: 'Lists shield information barrier reports.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shield information barrier report objects.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierReportsSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the Shield Information Barrier could not be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier reports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          shield_information_barrier_id: Type.String(),
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
    '/shield_information_barrier_reports',
    describeRoute({
      operationId: 'post_shield_information_barrier_reports',
      summary: 'Create shield information barrier report',
      description: 'Creates a shield information barrier report for a given barrier.',
      responses: {
        '201': {
          description: 'Returns the shield information barrier report information object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierReportSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier report was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns a `conflict` error if a\nshield information barrier report is currently being created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier reports'],
    }),
    validator('json', toStandardSchemaV1(ShieldInformationBarrierReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_reports_id',
      summary: 'Get shield information barrier report by ID',
      description: 'Retrieves a shield information barrier report by its ID.',
      responses: {
        '200': {
          description: 'Returns the  shield information barrier report object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierReportSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier Report was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shield_information_barrier_report_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
