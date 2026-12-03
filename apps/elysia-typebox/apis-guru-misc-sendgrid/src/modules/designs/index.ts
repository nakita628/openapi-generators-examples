import { Elysia } from 'elysia'
import {
  MetadataSchema,
  ApiErrorSchema,
  ApiErrorsSchema,
  DesignCommonFieldsSchema,
  DesignDuplicateInputSchema,
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
} from '../../components/schemas'
import { DesignsModel } from './model'

export const designs = new Elysia()
  .model({
    Metadata: MetadataSchema,
    ApiError: ApiErrorSchema,
    ApiErrors: ApiErrorsSchema,
    DesignCommonFields: DesignCommonFieldsSchema,
    DesignDuplicateInput: DesignDuplicateInputSchema,
    DesignInput: DesignInputSchema,
    DesignOutput: DesignOutputSchema,
    DesignOutputSummary: DesignOutputSummarySchema,
  })
  .get('/designs', ({ query }) => { throw new Error('Not implemented') }, {
    query: DesignsModel.LISTDesignsQuery,
    response: { 200: DesignsModel.LISTDesignsResponse200 },
    detail: {
      tags: ['Designs API'],
      summary: 'List Designs',
      description:
        '**This endpoint allows you to retrieve a list of designs already stored in your Design Library**.\n\nA GET request to `/designs` will return a list of your existing designs. This endpoint will not return the pre-built Twilio SendGrid designs. Pre-built designs can be retrieved using the `/designs/pre-builts` endpoint, which is detailed below.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.',
      operationId: 'LIST-designs',
      security: [{ Authorization: [] }],
    },
  })
  .post('/designs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DesignInput',
    response: { 201: 'DesignOutput', 400: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Create Design',
      description:
        '**This endpoint allows you to create a new design**.\n\nYou can add a new design by passing data, including a string of HTML email content, to `/designs`. When creating designs from scratch, be aware of the styling constraints inherent to many email clients. For a list of best practices, see our guide to [Cross-Platform Email Design](https://sendgrid.com/docs/ui/sending-email/cross-platform-html-design/).\n\nThe Design Library can also convert your design’s HTML elements into drag and drop modules that are editable in the Designs Library user interface. For more, visit the [Design and Code Editor documentation](https://sendgrid.com/docs/ui/sending-email/editor/#drag--drop-markup).\n\nBecause the `/designs` endpoint makes it easy to add designs, you can create a design with your preferred tooling or migrate designs you already own without relying on the Design Library UI.',
      operationId: 'postDesigns',
      security: [{ Authorization: [] }],
    },
  })
  .get('/designs/pre-builts', ({ query }) => { throw new Error('Not implemented') }, {
    query: DesignsModel.LISTSendgridPreBuiltDesignsQuery,
    response: { 200: DesignsModel.LISTSendgridPreBuiltDesignsResponse200 },
    detail: {
      tags: ['Designs API'],
      summary: 'List SendGrid Pre-built Designs',
      description:
        '**This endpoint allows you to retrieve a list of pre-built designs provided by Twilio SendGrid**.\n\nUnlike the `/designs` endpoint where *your* designs are stored, a GET request made to `designs/pre-builts` will retrieve a list of the pre-built Twilio SendGrid designs. This endpoint will not return the designs stored in your Design Library.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.\n\nThis endpoint is useful for retrieving the IDs of Twilio SendGrid designs that you want to duplicate and modify.',
      operationId: 'LIST-Sendgrid-Pre-built-designs',
      security: [{ Authorization: [] }],
    },
  })
  .get('/designs/pre-builts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.GETSendgridPreBuiltDesignParams,
    response: { 200: 'DesignOutput', 400: 'ApiErrors', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Get SendGrid Pre-built Design',
      description:
        '**This endpoint allows you to retrieve a single pre-built design**.\n\nA GET request to `/designs/pre-builts/{id}` will retrieve details about a specific pre-built design.\n\nThis endpoint is valuable when retrieving details about a pre-built design that you wish to duplicate and modify.',
      operationId: 'GET-sendgrid-pre-built-design',
      security: [{ Authorization: [] }],
    },
  })
  .post('/designs/pre-builts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.POSTSendgridPreBuiltDesignParams,
    body: 'DesignDuplicateInput',
    response: { 200: 'DesignOutput', 400: 'ApiErrors', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Duplicate SendGrid Pre-built Design',
      description:
        '**This endpoint allows you to duplicate one of the pre-built Twilio SendGrid designs**.\n\nLike duplicating one of your existing designs, you are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate design will be assigned a unique ID that differentiates it from your other designs. You can retrieve the IDs for Twilio SendGrid pre-built designs using the "List SendGrid Pre-built Designs" endpoint.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found above.',
      operationId: 'POST-sendgrid-pre-built-design',
      security: [{ Authorization: [] }],
    },
  })
  .get('/designs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.GETDesignParams,
    response: { 200: 'DesignOutput', 400: 'ApiErrors', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Get Design',
      description:
        '**This endpoint allows you to retrieve a single design**.\n\nA GET request to `/designs/{id}` will retrieve details about a specific design in your Design Library.\n\nThis endpoint is valuable when retrieving information stored in a field that you wish to update using a PATCH request.',
      operationId: 'GET-design',
      security: [{ Authorization: [] }],
    },
  })
  .post('/designs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.POSTDesignParams,
    body: 'DesignDuplicateInput',
    response: { 201: 'DesignOutput', 400: 'ApiError', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Duplicate Design',
      description:
        '**This endpoint allows you to duplicate one of your existing designs**.\n\nModifying an existing design is often the easiest way to create something new.\n\nYou are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate will be assigned a unique ID that differentiates it from your other designs.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found below.',
      operationId: 'POST-design',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/designs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.DELETEDesignParams,
    response: { 204: DesignsModel.DELETEDesignResponse204, 400: 'ApiErrors', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Delete Design',
      description:
        '**This endpoint allows you to delete a single design**.\n\nBe sure to check the ID of the design you intend to delete before making this request; deleting a design is a permanent action.',
      operationId: 'DELETE-design',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/designs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DesignsModel.PUTDesignParams,
    body: DesignsModel.PUTDesignBody,
    response: { 200: 'DesignOutput', 400: 'ApiErrors', 404: 'ApiErrors' },
    detail: {
      tags: ['Designs API'],
      summary: 'Update Design',
      description:
        '**This endpoint allows you to edit a design**.\n\nThe Design API supports PATCH requests, which allow you to make partial updates to a single design. Passing data to a specific field will update only the data stored in that field; all other fields will be unaltered.\n\nFor example, updating a design\'s name requires that you make a PATCH request to this endpoint with data specified for the `name` field only.\n\n```\n{\n    "name": "<Updated Name>"\n}\n```',
      operationId: 'PUT-design',
      security: [{ Authorization: [] }],
    },
  })
