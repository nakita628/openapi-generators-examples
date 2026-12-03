import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountGlossaryUploadRequestSchema,
  ErrorSchema,
  OperationStatusSchema,
} from '../components'

export const glossaryHandler = new Hono()
  .get(
    '/glossary',
    describeRoute({
      description:
        "Download your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalGlossary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Glossary file streamed.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'GlossaryNotFound',
        },
      },
      summary: 'Download account glossary.',
      tags: ['Glossary'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/glossary',
    describeRoute({
      description:
        "Update your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalGlossary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'FileTooLarge FileTooSmall NoFileUploaded',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnsupportedGlossaryFormat',
        },
      },
      summary: 'Create or update the account glossary',
      tags: ['Glossary'],
    }),
    validator('json', AccountGlossaryUploadRequestSchema),
    validator('form', AccountGlossaryUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
