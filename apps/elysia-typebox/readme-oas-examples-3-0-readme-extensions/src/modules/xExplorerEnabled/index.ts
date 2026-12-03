import { Elysia, t } from 'elysia'
import { PetSchema, TagSchema } from '../../components/schemas'
import { XExplorerEnabledModel } from './model'

export const xExplorerEnabled = new Elysia()
  .model({ Pet: PetSchema, Tag: TagSchema })
  .post('/x-explorer-enabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling interactivity'],
      summary: 'Disable interactivity with the "x-readme.explorer-enabled" extension',
      description:
        'When `x-readme.explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
      operationId: 'x-readme_explorer-enabled',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .patch('/x-explorer-enabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling interactivity'],
      summary: 'Disable interactivity with the "x-explorer-enabled" extension',
      description:
        'When `x-explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nIn this case we have statically defined an `x-api-key` header with the value of `static-value`.\n\n> If this is present alongside `x-readme.explorer-enabled` then the `x-readme.explorer-enabled` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
      operationId: 'x-explorer-enabled',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
