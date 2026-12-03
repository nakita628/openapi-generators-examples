import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FaxSendRequestSchema,
  ErrorResponseSchema,
  FaxGetResponseSchema,
  FaxListResponseSchema,
} from '../components'

export const faxHandler = new Hono()
  .get(
    '/fax/:fax_id',
    describeRoute({
      tags: ['Fax'],
      summary: 'Get Fax',
      description: 'Returns information about a Fax',
      operationId: 'faxGet',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(FaxGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/FaxGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('param', z.object({ fax_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax/:fax_id',
    describeRoute({
      tags: ['Fax'],
      summary: 'Delete Fax',
      description: 'Deletes the specified Fax from the system',
      operationId: 'faxDelete',
      responses: {
        '204': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('param', z.object({ fax_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/files/:fax_id',
    describeRoute({
      tags: ['Fax'],
      summary: 'Download Fax Files',
      description: 'Downloads files associated with a Fax',
      operationId: 'faxFiles',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: { 'application/pdf': { schema: resolver(z.file()) } },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('param', z.object({ fax_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/list',
    describeRoute({
      tags: ['Fax'],
      summary: 'Lists Faxes',
      description: 'Returns properties of multiple Faxes',
      operationId: 'faxList',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(FaxListResponseSchema),
              examples: { example: { $ref: '#/components/examples/FaxListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    describeRoute({
      tags: ['Fax'],
      summary: 'Send Fax',
      description: 'Creates and sends a new Fax with the submitted file(s)',
      operationId: 'faxSend',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(FaxGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/FaxGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', FaxSendRequestSchema),
    validator(
      'form',
      z.object({
        recipient: z
          .string()
          .meta({
            description:
              'Recipient of the fax \nCan be a phone number in E.164 format or email address',
            examples: ['recipient@example.com'],
          }),
        sender: z
          .string()
          .meta({
            description: 'Fax Send From Sender (used only with fax number)',
            examples: ['sender@example.com'],
          })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({ description: 'API Test Mode Setting' })
          .exactOptional(),
        cover_page_to: z
          .string()
          .meta({
            description: 'Fax cover page recipient information',
            examples: ['Recipient Name'],
          })
          .exactOptional(),
        cover_page_from: z
          .string()
          .meta({ description: 'Fax cover page sender information', examples: ['Sender Name'] })
          .exactOptional(),
        cover_page_message: z
          .string()
          .meta({
            description: 'Fax Cover Page Message',
            examples: ['Please find the attached documents.'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Fax Title', examples: ['Fax Title'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
