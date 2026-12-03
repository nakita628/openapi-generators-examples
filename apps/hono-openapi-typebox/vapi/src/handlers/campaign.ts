import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateCampaignDTOSchema,
  CampaignSchema,
  CampaignPaginatedResponseSchema,
  UpdateCampaignDTOSchema,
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

export const campaignHandler = new Hono()
  .get(
    '/campaign',
    describeRoute({
      operationId: 'CampaignController_findAll',
      summary: 'List Campaigns',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('scheduled'),
              Type.Literal('in-progress'),
              Type.Literal('ended'),
              Type.Literal('cancelled'),
              Type.Literal('archived'),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaign',
    describeRoute({
      operationId: 'CampaignController_create',
      summary: 'Create Campaign',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateCampaignDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_findOne',
      summary: 'Get Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_remove',
      summary: 'Delete Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_update',
      summary: 'Update Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateCampaignDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
