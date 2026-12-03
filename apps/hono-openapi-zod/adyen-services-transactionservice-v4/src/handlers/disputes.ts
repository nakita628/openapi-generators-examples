import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttachDocumentResponseSchema,
  DefaultErrorResponseEntitySchema,
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  DisputeResponseSchema,
  PatchableDisputeRequestSchema,
} from '../components'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    describeRoute({
      tags: ['Raise Disputes'],
      summary: 'Get a list of raised disputes',
      description:
        'Returns a list of raised disputes that match the query parameters.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next page when applicable. You can use the links to page through the results. The response also returns links to the previous page when applicable.',
      operationId: 'get-disputes',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(z.array(z.array(DisputeResponseSchema))) },
          },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        paymentInstrument: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        createdUntil: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes',
    describeRoute({
      tags: ['Raise Disputes'],
      summary: 'Raise a dispute',
      description:
        'Raise a dispute for an underlying transaction, providing a dispute type and the amount you want to dispute.\n\nRaising a dispute returns a dispute ID, which you can use to update details about the dispute, provide supporting documentation, close the dispute, or submit the dispute for a chargeback. You can also use the dispute ID to view the status of the dispute.',
      operationId: 'post-disputes',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(DisputeResponseSchema) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('json', DisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments',
    describeRoute({
      tags: ['Dispute Attachments'],
      summary: 'Get all attachments linked to a raised dispute',
      description: 'Get a list of attachments associated with a dispute ID.',
      operationId: 'get-disputes-disputeId-attachments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(z.array(DisputeAttachmentSchema)) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ disputeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    describeRoute({
      tags: ['Dispute Attachments'],
      summary: 'Add an attachment to a dispute',
      description:
        'Add supporting information as an attachment for the raised dispute. Upload receipts, communication, or any other documentation to support the dispute.',
      operationId: 'post-disputes-disputeId-attachments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(AttachDocumentResponseSchema) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ disputeId: z.string() })),
    validator('json', DisputeAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    describeRoute({
      tags: ['Dispute Attachments'],
      summary: 'Get an attachment',
      description:
        'Search for a single attachment, providing the specific dispute ID and attachment ID.',
      operationId: 'get-disputes-disputeId-attachments-attachmentId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(DisputeAttachmentSchema) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ disputeId: z.string(), attachmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    describeRoute({
      tags: ['Dispute Attachments'],
      summary: 'Delete attachment from a dispute',
      description:
        'Removes the attachment from the raised dispute. Adyen may keep this file for compliance purposes.',
      operationId: 'delete-disputes-disputeId-attachments-attachmentId',
      responses: {
        '204': { description: 'The attachment was successfully removed' },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ disputeId: z.string(), attachmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:id',
    describeRoute({
      tags: ['Raise Disputes'],
      summary: 'Get dispute by ID',
      description: 'Get a raised dispute by ID.',
      operationId: 'get-disputes-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(DisputeResponseSchema) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/disputes/:id',
    describeRoute({
      tags: ['Raise Disputes'],
      summary: 'Update a raised dispute',
      description:
        "Update information related to a raised dispute, or change a dispute's status from **draft** to **submitted** or **closed**.\n\n**Note:** Changing the status of a dispute to **submitted** or **closed** is a final action. You cannot make updates to a **submitted** or **closed** dispute. Make sure to upload all supporting attachments using the `POST /disputes/{id}/attachments` endpoint before you submit a dispute. When you update a dispute to **submitted**, Adyen sends the raised dispute to the card scheme for review and acquirer defense. When you update a raised dispute to **closed**, Adyen closes the dispute, and the dispute is no longer eligible for review by the card scheme.",
      operationId: 'patch-disputes-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(DisputeResponseSchema) } },
        },
        '401': {
          description: 'Authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', PatchableDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
