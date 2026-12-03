import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountStyleGuideUploadRequestSchema,
  ErrorSchema,
  OperationStatusSchema,
} from '../components'

export const styleguideHandler = new Hono()
  .get(
    '/styleguide',
    describeRoute({
      description:
        "Download your account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalStyleGuide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Style guide file streamed.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'StyleGuideNotFound',
        },
      },
      summary: 'Download account style guide',
      tags: ['Style Guide'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/styleguide',
    describeRoute({
      description:
        "Update your corporate account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalStyleGuide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'FileTooLarge FileTooSmall NoFileUploaded MissingCorporateAccount',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnsupportedStyleGuideFormat',
        },
      },
      summary: 'Create or update the account style guide',
      tags: ['Style Guide'],
    }),
    validator('json', AccountStyleGuideUploadRequestSchema),
    validator('form', AccountStyleGuideUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
