import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DonationCampaignsRequestSchema,
  DonationCampaignsResponseSchema,
  ServiceErrorSchema,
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

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  describeRoute({
    tags: ['Donations'],
    summary: 'Get a list of donation campaigns.',
    description:
      'Queries the available donation campaigns for a donation based on the donation context (like merchant account, currency, and locale). The response contains active donation campaigns.',
    operationId: 'post-donationCampaigns',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DonationCampaignsResponseSchema)),
            examples: {
              'donation-campaigns': {
                $ref: '#/components/examples/post-donationCampaigns-donation-campaigns-200',
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(DonationCampaignsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
