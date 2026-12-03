import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .post('/v1/add_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addPasswordV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Add a password to a PDF',
      description:
        'Protect a PDF document with a password. Encrypt the PDF document to prevent unauthorized access.',
      operationId: 'addPasswordV1',
    },
  })
  .post('/v1/add_restrictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addRestrictionsV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Add restrictions to a PDF',
      description: 'Add restrictions to prevent copying, printing, and modifying a PDF document.',
      operationId: 'addRestrictionsV1',
    },
  })
  .post('/v1/add_watermark/image', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addImageWatermarkV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Add an image watermark to a PDF',
      description: 'Add an image watermark to each page of a PDF document.',
      operationId: 'addImageWatermarkV1',
    },
  })
  .post('/v1/add_watermark/text', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addTextWatermarkV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Add a text watermark to a PDF',
      description:
        'Add a text watermark to each page of a PDF document. Choose from several watermark templates.',
      operationId: 'addTextWatermarkV1',
    },
  })
  .post('/v1/extract_pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.extractPagesV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Extract pages from a PDF',
      description: 'Extract one or more pages from a PDF document.',
      operationId: 'extractPagesV1',
    },
  })
  .post('/v1/merge_documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.mergeDocumentsV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Merge PDF documents',
      description: 'Combine multiple PDF documents into a single PDF document.',
      operationId: 'mergeDocumentsV1',
    },
  })
  .post('/v1/remove_pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.removePagesV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Remove pages from a PDF',
      description: 'Remove one or more pages from a PDF document.',
      operationId: 'removePagesV1',
    },
  })
  .post('/v1/remove_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.removePasswordV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Remove the password from a PDF',
      description:
        'Remove the password from an encrypted PDF document. The PDF document will no longer require a password to open.',
      operationId: 'removePasswordV1',
    },
  })
  .post('/v1/remove_restrictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.removeRestrictionsV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Remove the restrictions from a PDF',
      description: 'Remove all the restrictions from a PDF document.',
      operationId: 'removeRestrictionsV1',
    },
  })
  .post('/v1/remove_signatures', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.removeSignaturesV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Remove the signatures from a PDF',
      description: 'Remove the cryptographic signatures and timestamps from a PDF document.',
      operationId: 'removeSignaturesV1',
    },
  })
  .post('/v1/reverse_pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.reversePagesV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Reverse the pages of a PDF',
      description: 'Reverse the order of the pages of a PDF document.',
      operationId: 'reversePagesV1',
    },
  })
  .post('/v1/rotate_pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.rotatePagesV1Body,
    response: { 200: t.Void(), '4XX': t.Void() },
    detail: {
      tags: [],
      summary: 'Rotate pages in a PDF',
      description: 'Rotate one or more pages in a PDF document.',
      operationId: 'rotatePagesV1',
    },
  })
