import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  describeRoute({
    description: 'Description of Importer-Exporter Code (IEC) Verification API.',
    operationId: 'Importer-Exporter Code Verification API',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                addressLine1: z
                  .string()
                  .min(1)
                  .meta({ examples: ['Noida'] }),
                addressLine2: z.string().meta({ examples: [''] }),
                branch: z
                  .array(
                    z.object({
                      badd1: z
                        .string()
                        .min(1)
                        .meta({ examples: ['Bokaro'] }),
                      badd2: z.string().meta({ examples: [''] }),
                      branchCode: z
                        .string()
                        .min(1)
                        .meta({ examples: [1] }),
                      city: z
                        .string()
                        .min(1)
                        .meta({ examples: ['Bokaro'] }),
                      pin: z
                        .string()
                        .min(1)
                        .meta({ examples: [827012] }),
                      state: z
                        .string()
                        .min(1)
                        .meta({ examples: ['JHARKHAND'] }),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
                city: z
                  .string()
                  .min(1)
                  .meta({ examples: ['Bokaro'] }),
                dataAsOn: z.iso.datetime({ offset: true }),
                directors: z
                  .array(
                    z.object({
                      name: z
                        .string()
                        .min(1)
                        .meta({ examples: ["Mukund's IEC"] }),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
                entityName: z
                  .string()
                  .min(1)
                  .meta({ examples: ["Mukund's IEC"] }),
                exporterType: z
                  .string()
                  .min(1)
                  .meta({ examples: [1] }),
                iec: z
                  .string()
                  .min(1)
                  .meta({ examples: ['CGRPK3746C'] }),
                iecIssueDate: z
                  .string()
                  .min(1)
                  .meta({ examples: [8062020] }),
                iecModificationDate: z.string().meta({ examples: [''] }),
                iecStatus: z
                  .string()
                  .min(0)
                  .meta({ examples: [0] }),
                natureOfConcern: z
                  .string()
                  .min(1)
                  .meta({ examples: [1] }),
                pan: z
                  .string()
                  .min(1)
                  .meta({ examples: ['CGRPK3746CFT001'] }),
                pin: z
                  .string()
                  .min(1)
                  .meta({ examples: [827012] }),
                state: z
                  .string()
                  .min(1)
                  .meta({ examples: ['JHARKHAND'] }),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.enum(['invalid parameter', 'missing parameter']).exactOptional(),
                errorDescription: z
                  .enum(['Bad request', 'Please provide all mandatory parameters.'])
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.enum(['invalid_authentication', 'invalid_authorization']).exactOptional(),
                errorDescription: z
                  .enum(['Authentication failed', 'You are not authorized to use this API'])
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Authentication failed',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.enum(['record_not_found', 'Url not found']).exactOptional(),
                errorDescription: z
                  .enum(['No record found', 'Your API url or path is incorrect.'])
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.literal('internal_server_error').exactOptional(),
                errorDescription: z.literal('Internal server error').exactOptional(),
              }),
            ),
          },
        },
        description: 'Internal Server Error',
      },
      '502': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.literal('bad gateway').exactOptional(),
                errorDescription: z
                  .literal('Publisher service returned an invalid response.')
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Bad Gateway',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.literal('service_unavailable').exactOptional(),
                errorDescription: z
                  .literal('Publisher service is temporarily unavailable')
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Service Unavailable',
      },
      '504': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z.literal('gateway_timeout').exactOptional(),
                errorDescription: z
                  .literal('Publisher service did not respond in time')
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Gateway Timeout',
      },
    },
    security: [{ api_key: [] }, { clientId: [] }],
    summary: 'Importer-Exporter Code (IEC) Verification API.',
    tags: ['APIs'],
  }),
  validator('param', z.object({ iec: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
