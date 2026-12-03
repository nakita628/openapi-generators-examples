import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  AttachDocumentResponseSchema,
  AttachmentTypeSchema,
  CancelledInfoSchema,
  CancelledInfoUpdateSchema,
  CancellingEntitySchema,
  CertificationGuaranteedReservationSchema,
  DefaultErrorResponseEntitySchema,
  DisputeAttachmentSchema,
  DisputeDueToSchema,
  DisputeRequestSchema,
  DisputeResponseSchema,
  DisputeStatusSchema,
  DisputeTypeSchema,
  DuplicateInfoSchema,
  FraudInfoSchema,
  InvalidFieldSchema,
  MerchantRefuseAdviseSchema,
  NotAsDescribedInfoSchema,
  NotAsDescribedInfoUpdateSchema,
  NotAsDescribedMerchantRefuseAdviseSchema,
  NotDeliveredInfoSchema,
  OtherInfoSchema,
  PatchableDisputeRequestSchema,
  PatchableDuplicateInfoSchema,
  PatchableFraudInfoSchema,
  PatchableNotDeliveredInfoSchema,
  PatchableOtherInfoSchema,
  ProductTypeSchema,
  ReturnMethodSchema,
  ServiceTypeSchema,
  SubTypeSchema,
} from '../../components/schemas'
import { DisputesModel } from './model'

export const disputes = new Elysia()
  .model({
    Amount: AmountSchema,
    AttachDocumentResponse: AttachDocumentResponseSchema,
    AttachmentType: AttachmentTypeSchema,
    CancelledInfo: CancelledInfoSchema,
    CancelledInfoUpdate: CancelledInfoUpdateSchema,
    CancellingEntity: CancellingEntitySchema,
    CertificationGuaranteedReservation: CertificationGuaranteedReservationSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    DisputeAttachment: DisputeAttachmentSchema,
    DisputeDueTo: DisputeDueToSchema,
    DisputeRequest: DisputeRequestSchema,
    DisputeResponse: DisputeResponseSchema,
    DisputeStatus: DisputeStatusSchema,
    DisputeType: DisputeTypeSchema,
    DuplicateInfo: DuplicateInfoSchema,
    FraudInfo: FraudInfoSchema,
    InvalidField: InvalidFieldSchema,
    MerchantRefuseAdvise: MerchantRefuseAdviseSchema,
    NotAsDescribedInfo: NotAsDescribedInfoSchema,
    NotAsDescribedInfoUpdate: NotAsDescribedInfoUpdateSchema,
    NotAsDescribedMerchantRefuseAdvise: NotAsDescribedMerchantRefuseAdviseSchema,
    NotDeliveredInfo: NotDeliveredInfoSchema,
    OtherInfo: OtherInfoSchema,
    PatchableDisputeRequest: PatchableDisputeRequestSchema,
    PatchableDuplicateInfo: PatchableDuplicateInfoSchema,
    PatchableFraudInfo: PatchableFraudInfoSchema,
    PatchableNotDeliveredInfo: PatchableNotDeliveredInfoSchema,
    PatchableOtherInfo: PatchableOtherInfoSchema,
    ProductType: ProductTypeSchema,
    ReturnMethod: ReturnMethodSchema,
    ServiceType: ServiceTypeSchema,
    SubType: SubTypeSchema,
  })
  .get('/disputes', ({ query }) => { throw new Error('Not implemented') }, {
    query: DisputesModel.getDisputesQuery,
    response: {
      200: DisputesModel.getDisputesResponse200,
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Raise Disputes'],
      summary: 'Get a list of raised disputes',
      description:
        'Returns a list of raised disputes that match the query parameters.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next page when applicable. You can use the links to page through the results. The response also returns links to the previous page when applicable.',
      operationId: 'get-disputes',
    },
  })
  .post('/disputes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisputeRequest',
    response: {
      200: 'DisputeResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Raise Disputes'],
      summary: 'Raise a dispute',
      description:
        'Raise a dispute for an underlying transaction, providing a dispute type and the amount you want to dispute.\n\nRaising a dispute returns a dispute ID, which you can use to update details about the dispute, provide supporting documentation, close the dispute, or submit the dispute for a chargeback. You can also use the dispute ID to view the status of the dispute.',
      operationId: 'post-disputes',
    },
  })
  .get('/disputes/:disputeId/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.getDisputesDisputeIdAttachmentsParams,
    response: {
      200: DisputesModel.getDisputesDisputeIdAttachmentsResponse200,
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Dispute Attachments'],
      summary: 'Get all attachments linked to a raised dispute',
      description: 'Get a list of attachments associated with a dispute ID.',
      operationId: 'get-disputes-disputeId-attachments',
    },
  })
  .post('/disputes/:disputeId/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.postDisputesDisputeIdAttachmentsParams,
    body: 'DisputeAttachment',
    response: {
      200: 'AttachDocumentResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Dispute Attachments'],
      summary: 'Add an attachment to a dispute',
      description:
        'Add supporting information as an attachment for the raised dispute. Upload receipts, communication, or any other documentation to support the dispute.',
      operationId: 'post-disputes-disputeId-attachments',
    },
  })
  .get('/disputes/:disputeId/attachments/:attachmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.getDisputesDisputeIdAttachmentsAttachmentIdParams,
    response: {
      200: 'DisputeAttachment',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Dispute Attachments'],
      summary: 'Get an attachment',
      description:
        'Search for a single attachment, providing the specific dispute ID and attachment ID.',
      operationId: 'get-disputes-disputeId-attachments-attachmentId',
    },
  })
  .delete('/disputes/:disputeId/attachments/:attachmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.deleteDisputesDisputeIdAttachmentsAttachmentIdParams,
    response: {
      204: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Dispute Attachments'],
      summary: 'Delete attachment from a dispute',
      description:
        'Removes the attachment from the raised dispute. Adyen may keep this file for compliance purposes.',
      operationId: 'delete-disputes-disputeId-attachments-attachmentId',
    },
  })
  .get('/disputes/:disputeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.getDisputesIdParams,
    response: {
      200: 'DisputeResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Raise Disputes'],
      summary: 'Get dispute by ID',
      description: 'Get a raised dispute by ID.',
      operationId: 'get-disputes-id',
    },
  })
  .patch('/disputes/:disputeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.patchDisputesIdParams,
    body: 'PatchableDisputeRequest',
    response: {
      200: 'DisputeResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Raise Disputes'],
      summary: 'Update a raised dispute',
      description:
        "Update information related to a raised dispute, or change a dispute's status from **draft** to **submitted** or **closed**.\n\n**Note:** Changing the status of a dispute to **submitted** or **closed** is a final action. You cannot make updates to a **submitted** or **closed** dispute. Make sure to upload all supporting attachments using the `POST /disputes/{id}/attachments` endpoint before you submit a dispute. When you update a dispute to **submitted**, Adyen sends the raised dispute to the card scheme for review and acquirer defense. When you update a raised dispute to **closed**, Adyen closes the dispute, and the dispute is no longer eligible for review by the card scheme.",
      operationId: 'patch-disputes-id',
    },
  })
